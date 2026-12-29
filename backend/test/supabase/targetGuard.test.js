const assert = require("node:assert/strict");
const test = require("node:test");
const {
  APPROVED_TEST_HYPERDRIVE_ID,
  FORBIDDEN_PRODUCTION_HYPERDRIVE_ID,
  validateSupabaseBinding,
  validateWranglerConfig,
  withSupabaseTestPrisma,
} = require("./targetGuard.cjs");

const approvedHost = "db.phase6c6-test.supabase.co";
const localProxyHost = "950133554db142d7c7de6a361d5ea1ea.hyperdrive.local";
const connectionString =
  `postgresql://proxy-user:proxy-password@${localProxyHost}:5432/${APPROVED_TEST_HYPERDRIVE_ID}`;

function validConfig(overrides = {}) {
  return {
    name: "marchel-store-phase6c6-supabase-test",
    main: "test/supabase/readOnlyWorker.mjs",
    workers_dev: false,
    vars: {
      NODE_ENV: "test",
      SUPABASE_TEST_HYPERDRIVE_ID: APPROVED_TEST_HYPERDRIVE_ID,
    },
    hyperdrive: [
      {
        binding: "HYPERDRIVE",
        id: APPROVED_TEST_HYPERDRIVE_ID,
        remote: true,
      },
    ],
    ...overrides,
  };
}

function validTarget(overrides = {}) {
  return {
    bindingId: APPROVED_TEST_HYPERDRIVE_ID,
    metadata: {
      id: APPROVED_TEST_HYPERDRIVE_ID,
      origin: { host: approvedHost, database: "postgres", port: 5432 },
    },
    connectionString,
    ...overrides,
  };
}

function assertSafeFailure(callback, expectedMessage) {
  assert.throws(callback, (error) => {
    assert.match(error.message, expectedMessage);
    assert.doesNotMatch(error.message, /test-password|postgresql:\/\//);
    return true;
  });
}

test("accepts only the approved Supabase TEST Hyperdrive config", () => {
  assert.deepEqual(validateWranglerConfig(validConfig()), {
    hyperdriveId: APPROVED_TEST_HYPERDRIVE_ID,
  });
});

test("rejects production Hyperdrive config", () => {
  const config = validConfig();
  config.hyperdrive[0].id = FORBIDDEN_PRODUCTION_HYPERDRIVE_ID;
  assertSafeFailure(
    () => validateWranglerConfig(config),
    /Production Hyperdrive is forbidden|approved isolated Hyperdrive/,
  );
});

test("rejects direct database URL variables in TEST config", () => {
  const config = validConfig();
  config.vars.DATABASE_URL = connectionString;
  assertSafeFailure(
    () => validateWranglerConfig(config),
    /Direct database URL variables are forbidden/,
  );
});

test("rejects missing Hyperdrive binding and missing target configuration", () => {
  assertSafeFailure(
    () => validateWranglerConfig(validConfig({ hyperdrive: [] })),
    /approved isolated Hyperdrive/,
  );
  assertSafeFailure(
    () => validateWranglerConfig(undefined),
    /TEST config is required/,
  );
  assertSafeFailure(
    () => validateSupabaseBinding({}),
    /approved TEST resource/,
  );
});

test("rejects missing origin metadata", () => {
  assertSafeFailure(
    () =>
      validateSupabaseBinding({
        bindingId: APPROVED_TEST_HYPERDRIVE_ID,
        connectionString,
      }),
    /origin metadata does not match the approved TEST resource/,
  );
});

test("rejects missing runtime binding and invalid connection strings", () => {
  for (const connectionString of [undefined, "", "not-a-postgres-url"]) {
    assertSafeFailure(
      () =>
        validateSupabaseBinding({
          ...validTarget(),
          connectionString,
        }),
      /Runtime Hyperdrive connection is invalid/,
    );
  }
});

test("rejects missing or unexpected metadata origin port", () => {
  for (const origin of [
    { host: approvedHost, database: "postgres" },
    { host: approvedHost, database: "postgres", port: 6543 },
  ]) {
    assertSafeFailure(
      () =>
        validateSupabaseBinding({
          ...validTarget(),
          metadata: { id: APPROVED_TEST_HYPERDRIVE_ID, origin },
        }),
      /origin metadata is incomplete/,
    );
  }
});

test("rejects the production binding ID", () => {
  assertSafeFailure(
    () =>
      validateSupabaseBinding({
        ...validTarget(),
        bindingId: FORBIDDEN_PRODUCTION_HYPERDRIVE_ID,
      }),
    /Production Hyperdrive is forbidden/,
  );
});

test("rejects Neon and unknown Hyperdrive origin hosts", () => {
  for (const host of [
    "ep-example.neon.tech",
    "database.example.invalid",
  ]) {
    assertSafeFailure(
      () =>
        validateSupabaseBinding({
          ...validTarget(),
          metadata: {
            id: APPROVED_TEST_HYPERDRIVE_ID,
            origin: { host, database: "postgres", port: 5432 },
          },
        }),
      /not an approved Supabase host/,
    );
  }
});

test("rejects non-Supabase origin and a non-postgres origin database", () => {
  for (const origin of [
    { host: "db.example.invalid", database: "postgres", port: 5432 },
    { host: "ep-example.neon.tech", database: "postgres", port: 5432 },
    { host: approvedHost, database: "application", port: 5432 },
  ]) {
    assertSafeFailure(
      () =>
        validateSupabaseBinding({
          ...validTarget(),
          metadata: { id: APPROVED_TEST_HYPERDRIVE_ID, origin },
        }),
      /not an approved Supabase host|not the expected Supabase database/,
    );
  }
});

test("rejects an unknown Hyperdrive ID and mismatched runtime origin", () => {
  assertSafeFailure(
    () =>
      validateSupabaseBinding({
        ...validTarget(),
        bindingId: "00000000000000000000000000000000",
      }),
    /not the approved TEST resource/,
  );
  assertSafeFailure(
    () =>
      validateSupabaseBinding({
        ...validTarget(),
        metadata: {
          id: "00000000000000000000000000000000",
          origin: { host: approvedHost, database: "postgres", port: 5432 },
        },
      }),
    /origin metadata does not match the approved TEST resource/,
  );
  assertSafeFailure(
    () =>
      validateSupabaseBinding({
        ...validTarget(),
        connectionString:
          `postgresql://proxy-user:proxy-password@wrong.supabase.co:5432/${APPROVED_TEST_HYPERDRIVE_ID}`,
      }),
    /not a valid Wrangler local proxy/,
  );
});

test("accepts verified Supabase origin with Wrangler's exact local mapping", () => {
  const target = validateSupabaseBinding({
    ...validTarget(),
    connectionString:
      `postgresql://proxy-user:proxy-password@${localProxyHost}:5432/${APPROVED_TEST_HYPERDRIVE_ID}`,
  });
  assert.deepEqual(target, {
    host: approvedHost,
    database: "postgres",
    port: "5432",
  });
});

test("rejects invalid Wrangler proxy hostname, binding path, and runtime port", () => {
  for (const url of [
    `postgresql://proxy-user:proxy-password@proxy.internal.example:5432/${APPROVED_TEST_HYPERDRIVE_ID}`,
    "postgresql://proxy-user:proxy-password@ep-example.neon.tech:5432/1523186efbfc4628ad403fe9b58695a3",
    `postgresql://proxy-user:proxy-password@${localProxyHost}:5432/not-the-approved-id`,
    `postgresql://proxy-user:proxy-password@${localProxyHost}:5433/${APPROVED_TEST_HYPERDRIVE_ID}`,
  ]) {
    assertSafeFailure(
      () =>
      validateSupabaseBinding({
        ...validTarget(),
        connectionString: url,
      }),
      /not a valid Wrangler local proxy|path does not match the approved TEST resource|port is invalid/,
    );
  }
});

test("rejects missing configuration without falling back to process URLs", () => {
  const previous = {
    DATABASE_URL: process.env.DATABASE_URL,
    NEON_DATABASE_URL: process.env.NEON_DATABASE_URL,
    SUPABASE_DATABASE_URL: process.env.SUPABASE_DATABASE_URL,
  };
  process.env.DATABASE_URL = connectionString;
  process.env.NEON_DATABASE_URL = connectionString;
  process.env.SUPABASE_DATABASE_URL = connectionString;
  let clientCreated = false;

  return withSupabaseTestPrisma(
    {},
    () => {
      clientCreated = true;
      throw new Error("Client must not be constructed.");
    },
    async () => {},
  )
    .then(() => assert.fail("Missing target should fail closed."))
    .catch((error) => {
      assert.match(error.message, /TEST resource/);
      assert.equal(clientCreated, false);
      assert.doesNotMatch(error.message, /test-password|postgresql:\/\//);
    })
    .finally(() => {
      for (const [name, value] of Object.entries(previous)) {
        if (value === undefined) delete process.env[name];
        else process.env[name] = value;
      }
    });
});

test("does not construct Prisma until target validation passes", async () => {
  for (const [target, expectedError] of [
    [
      validTarget({ bindingId: FORBIDDEN_PRODUCTION_HYPERDRIVE_ID }),
      /Production Hyperdrive is forbidden/,
    ],
    [
      validTarget({
        connectionString:
          `postgresql://proxy-user:proxy-password@${localProxyHost}:5432/not-the-approved-id`,
      }),
      /path does not match the approved TEST resource/,
    ],
  ]) {
    let clientCreated = false;
    await assert.rejects(
      withSupabaseTestPrisma(
        target,
        () => {
          clientCreated = true;
          throw new Error("Client must not be constructed.");
        },
        async () => {},
      ),
      expectedError,
    );
    assert.equal(clientCreated, false);
  }
});

test("disconnects Prisma after success and when the read-only test fails", async () => {
  for (const run of [
    async () => "ok",
    async () => {
      throw new Error("smoke failed");
    },
  ]) {
    let disconnected = false;
    const prisma = {
      async $disconnect() {
        disconnected = true;
      },
    };

    try {
      await withSupabaseTestPrisma(
        validTarget(),
        () => prisma,
        run,
      );
    } catch (error) {
      assert.equal(error.message, "smoke failed");
    }

    assert.equal(disconnected, true);
  }
});

test("does not expose credentials in a returned target", () => {
  const target = validateSupabaseBinding(validTarget());
  assert.deepEqual(target, { host: approvedHost, database: "postgres", port: "5432" });
  assert.equal(JSON.stringify(target).includes("proxy-password"), false);
});
