const assert = require("node:assert/strict");
const test = require("node:test");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const createAuthRoutes = require("../src/routes/authRoutes");
const { createAuthController } = require("../src/controllers/authController");
const { createUserRepository } = require("../src/repositories/userRepository");
const { createAuthService } = require("../src/services/authService");
const { createTokenService } = require("../src/services/tokenService");
const { createAuthMiddleware } = require("../src/middleware/authMiddleware");

const jwtSecret = "local-auth-revocation-test-secret";
const userId = "test-user-1";

function createHarness({ failUpdate = false, nodeEnv = "test" } = {}) {
  const user = { id: userId, role: "CUSTOMER", tokenVersion: 0 };
  const calls = { updates: 0 };
  const prisma = {
    user: {
      async findUnique() {
        return { ...user };
      },
      async updateMany({ where, data }) {
        calls.updates += 1;
        if (failUpdate) throw new Error("synthetic database failure");
        if (where.id !== user.id || where.tokenVersion !== user.tokenVersion) {
          return { count: 0 };
        }
        user.tokenVersion += data.tokenVersion.increment;
        return { count: 1 };
      },
    },
  };
  const userRepository = createUserRepository(prisma);
  const tokenService = createTokenService({ jwtSecret });
  const auth = createAuthMiddleware({ userRepository, tokenService });
  const authService = createAuthService({ userRepository, tokenService });
  const controller = createAuthController({ authService, auth, nodeEnv });
  const router = createAuthRoutes({ auth, controller });
  return { router, auth, prisma, user, calls };
}

function invokeLogout(router, cookie, authorization) {
  return new Promise((resolve, reject) => {
    const req = {
      method: "POST",
      url: "/logout",
      originalUrl: "/logout",
      headers: {
        ...(cookie ? { cookie } : {}),
        ...(authorization ? { authorization } : {}),
      },
      body: {},
      params: {},
    };
    const res = {
      statusCode: 200,
      headers: {},
      status(code) {
        this.statusCode = code;
        return this;
      },
      setHeader(name, value) {
        this.headers[name] = value;
      },
      json(body) {
        this.body = body;
        resolve(this);
        return this;
      },
    };

    router.handle(req, res, (error) => {
      reject(error || new Error("Logout route did not send a response."));
    });
  });
}

function invokeLogin(router, password) {
  return new Promise((resolve, reject) => {
    const req = {
      method: "POST",
      url: "/login",
      originalUrl: "/login",
      headers: {},
      body: { email: "customer@example.test", password },
      params: {},
    };
    const res = {
      statusCode: 200,
      headers: {},
      status(code) {
        this.statusCode = code;
        return this;
      },
      setHeader(name, value) {
        this.headers[name] = value;
      },
      json(body) {
        this.body = body;
        resolve(this);
        return this;
      },
    };

    router.handle(req, res, (error) => {
      reject(error || new Error("Login route did not send a response."));
    });
  });
}

function invokeMe(router, authorization) {
  return new Promise((resolve, reject) => {
    const req = {
      method: "GET",
      url: "/me",
      originalUrl: "/me",
      headers: { authorization },
      params: {},
    };
    const res = {
      statusCode: 200,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        this.body = body;
        resolve(this);
        return this;
      },
    };

    router.handle(req, res, (error) => {
      reject(error || new Error("Current-user route did not send a response."));
    });
  });
}

function responseRecorder() {
  return {
    statusCode: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("logout revokes all copied tokens for the user and clears the browser cookie", async () => {
  const { router, auth, user, calls } = createHarness();
  const firstToken = jwt.sign(
    { sub: userId, role: "CUSTOMER", ver: 0 },
    jwtSecret,
  );
  const secondToken = jwt.sign(
    { sub: userId, role: "CUSTOMER", ver: 0 },
    jwtSecret,
  );
  const firstCookie = `marchel_access_token=${encodeURIComponent(firstToken)}`;
  const beforeLogout = responseRecorder();
  let continuedBeforeLogout = false;
  await auth.requireAuth(
    { headers: { cookie: firstCookie } },
    beforeLogout,
    () => {
      continuedBeforeLogout = true;
    },
  );
  assert.equal(continuedBeforeLogout, true);
  assert.equal(beforeLogout.statusCode, null);

  const logout = await invokeLogout(router, firstCookie);

  assert.equal(logout.statusCode, 200);
  assert.equal(logout.body.status, "OK");
  assert.match(logout.headers["Set-Cookie"], /^marchel_access_token=;/);
  assert.match(logout.headers["Set-Cookie"], /Max-Age=0/);
  assert.equal(user.tokenVersion, 1);
  assert.equal(calls.updates, 1);

  for (const token of [firstToken, secondToken]) {
    const response = responseRecorder();
    let continued = false;
    await auth.requireAuth(
      { headers: { cookie: `marchel_access_token=${encodeURIComponent(token)}` } },
      response,
      () => {
        continued = true;
      },
    );
    assert.equal(response.statusCode, 401);
    assert.equal(continued, false);
  }
});

test("login issues a versioned token and a fresh login works after logout", async () => {
  const { router, auth, user } = createHarness();
  const password = "valid-test-password";
  user.password = await bcrypt.hash(password, 4);

  const firstLogin = await invokeLogin(router, password);
  assert.equal(firstLogin.statusCode, 200);
  assert.equal(firstLogin.body.status, "OK");

  const firstCookiePair = firstLogin.headers["Set-Cookie"].split(";")[0];
  const firstToken = decodeURIComponent(firstCookiePair.slice(firstCookiePair.indexOf("=") + 1));
  assert.equal(firstLogin.body.data.accessToken, firstToken);
  assert.equal(jwt.verify(firstToken, jwtSecret).ver, 0);

  const logout = await invokeLogout(
    router,
    `marchel_access_token=${encodeURIComponent(firstToken)}`,
  );
  assert.equal(logout.statusCode, 200);
  assert.equal(user.tokenVersion, 1);

  const secondLogin = await invokeLogin(router, password);
  assert.equal(secondLogin.statusCode, 200);
  const secondCookiePair = secondLogin.headers["Set-Cookie"].split(";")[0];
  const secondToken = decodeURIComponent(secondCookiePair.slice(secondCookiePair.indexOf("=") + 1));
  assert.equal(jwt.verify(secondToken, jwtSecret).ver, 1);

  let continuedAfterFreshLogin = false;
  await auth.requireAuth(
    {
      headers: {
        cookie: `marchel_access_token=${encodeURIComponent(secondToken)}`,
      },
    },
    responseRecorder(),
    () => {
      continuedAfterFreshLogin = true;
    },
  );
  assert.equal(continuedAfterFreshLogin, true);
});

test("production auth cookies allow cross-site credentials and stay secure", async () => {
  const { router, user } = createHarness({ nodeEnv: "production" });
  const password = "valid-test-password";
  user.password = await bcrypt.hash(password, 4);
  const login = await invokeLogin(router, password);

  assert.equal(login.statusCode, 200);
  assert.match(login.headers["Set-Cookie"], /SameSite=None/);
  assert.match(login.headers["Set-Cookie"], /Secure/);
});

test("authentication accepts a versioned Bearer token", async () => {
  const { auth } = createHarness();
  const token = jwt.sign(
    { sub: userId, role: "CUSTOMER", ver: 0 },
    jwtSecret,
  );
  const response = responseRecorder();
  let continued = false;

  await auth.requireAuth(
    { headers: { authorization: `Bearer ${token}` } },
    response,
    () => {
      continued = true;
    },
  );

  assert.equal(response.statusCode, null);
  assert.equal(continued, true);
});

test("GET /me restores the current user from a Bearer token", async () => {
  const { router } = createHarness();
  const token = jwt.sign(
    { sub: userId, role: "CUSTOMER", ver: 0 },
    jwtSecret,
  );

  const response = await invokeMe(router, `Bearer ${token}`);

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, "OK");
  assert.equal(response.body.data.user.id, userId);
});

test("logout revokes a Bearer token when cookies are unavailable", async () => {
  const { router, auth, user } = createHarness();
  const token = jwt.sign(
    { sub: userId, role: "CUSTOMER", ver: 0 },
    jwtSecret,
  );

  const logout = await invokeLogout(router, undefined, `Bearer ${token}`);
  assert.equal(logout.statusCode, 200);
  assert.equal(user.tokenVersion, 1);

  const response = responseRecorder();
  let continued = false;
  await auth.requireAuth(
    { headers: { authorization: `Bearer ${token}` } },
    response,
    () => {
      continued = true;
    },
  );
  assert.equal(response.statusCode, 401);
  assert.equal(continued, false);
});

test("authentication rejects legacy tokens without a token version", async () => {
  const { auth } = createHarness();
  const legacyToken = jwt.sign({ sub: userId, role: "CUSTOMER" }, jwtSecret);
  const response = responseRecorder();
  let continued = false;

  await auth.requireAuth(
    {
      headers: {
        cookie: `marchel_access_token=${encodeURIComponent(legacyToken)}`,
      },
    },
    response,
    () => {
      continued = true;
    },
  );

  assert.equal(response.statusCode, 401);
  assert.equal(continued, false);
});

test("logout without a valid cookie still clears it without a database update", async () => {
  const { router, calls } = createHarness();
  const response = await invokeLogout(router, undefined);

  assert.equal(response.statusCode, 200);
  assert.match(response.headers["Set-Cookie"], /^marchel_access_token=;/);
  assert.equal(calls.updates, 0);
});

test("logout reports a database revocation failure while still clearing the cookie", async () => {
  const { router } = createHarness({ failUpdate: true });
  const token = jwt.sign(
    { sub: userId, role: "CUSTOMER", ver: 0 },
    jwtSecret,
  );
  const previousConsoleError = console.error;
  console.error = () => {};

  try {
    const response = await invokeLogout(
      router,
      `marchel_access_token=${encodeURIComponent(token)}`,
    );
    assert.equal(response.statusCode, 500);
    assert.equal(response.body.status, "ERROR");
    assert.match(response.headers["Set-Cookie"], /^marchel_access_token=;/);
  } finally {
    console.error = previousConsoleError;
  }
});
