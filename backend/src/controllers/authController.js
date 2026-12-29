const { AUTH_COOKIE_NAME } = require("../constants/auth");

const COOKIE_MAX_AGE = 24 * 60 * 60 * 1000;

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function validateCredentials(body, includeName = false) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? normalizeEmail(body.email) : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (includeName && (name.length < 2 || name.length > 100)) {
    return { error: "Nama harus berisi 2-100 karakter." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return { error: "Format email tidak valid." };
  }

  if (password.length < 8 || password.length > 128) {
    return { error: "Password harus berisi 8-128 karakter." };
  }

  return { name, email, password };
}

function setAuthCookie(res, accessToken, nodeEnv) {
  const secure = nodeEnv === "production";
  const cookie = [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(accessToken)}`,
    "HttpOnly",
    "Path=/",
    `SameSite=${secure ? "None" : "Lax"}`,
    `Max-Age=${COOKIE_MAX_AGE / 1000}`,
    secure ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  res.setHeader("Set-Cookie", cookie);
}

function createAuthController({ authService, auth, nodeEnv }) {
  if (!authService || !auth) {
    throw new Error("Auth controller dependencies wajib dikonfigurasi.");
  }

  return {
    async register(req, res) {
      const validation = validateCredentials(req.body || {}, true);
      if (validation.error) {
        return res.status(400).json({ status: "ERROR", message: validation.error });
      }

      try {
        const { user, accessToken } = await authService.register(validation);
        setAuthCookie(res, accessToken, nodeEnv);
        return res.status(201).json({
          status: "OK",
          data: { user: publicUser(user), accessToken },
        });
      } catch (error) {
        if (error.code === "P2002") {
          return res.status(409).json({
            status: "ERROR",
            message: "Email sudah terdaftar.",
          });
        }

        console.error("Gagal mendaftarkan user:", error);
        return res.status(500).json({ status: "ERROR", message: "Registrasi gagal." });
      }
    },
    async login(req, res) {
      const validation = validateCredentials(req.body || {});
      if (validation.error) {
        return res.status(400).json({ status: "ERROR", message: validation.error });
      }

      try {
        const authenticated = await authService.login(validation);
        if (!authenticated) {
          return res.status(401).json({
            status: "ERROR",
            message: "Email atau password salah.",
          });
        }

        setAuthCookie(res, authenticated.accessToken, nodeEnv);
        return res.json({
          status: "OK",
          data: {
            user: publicUser(authenticated.user),
            accessToken: authenticated.accessToken,
          },
        });
      } catch (error) {
        console.error("Gagal melakukan login:", error);
        return res.status(500).json({ status: "ERROR", message: "Login gagal." });
      }
    },
    async me(req, res) {
      try {
        const user = await authService.findById(req.user.sub);
        if (!user) {
          return res.status(401).json({
            status: "ERROR",
            message: "User tidak ditemukan.",
          });
        }

        return res.json({ status: "OK", data: { user: publicUser(user) } });
      } catch (error) {
        console.error("Gagal mengambil user aktif:", error);
        return res.status(500).json({
          status: "ERROR",
          message: "Gagal mengambil data user.",
        });
      }
    },
    async logout(req, res) {
      const secure = nodeEnv === "production";
      const cookie = [
        `${AUTH_COOKIE_NAME}=`,
        "HttpOnly",
        "Path=/",
        `SameSite=${secure ? "None" : "Lax"}`,
        "Max-Age=0",
        secure ? "Secure" : "",
      ]
        .filter(Boolean)
        .join("; ");
      res.setHeader("Set-Cookie", cookie);

      try {
        await auth.revokeCurrentToken(req);
      } catch (error) {
        const errorName = error instanceof Error ? error.name : "UnknownError";
        console.error("Gagal mencabut sesi autentikasi:", errorName);
        return res.status(500).json({
          status: "ERROR",
          message: "Logout gagal diproses.",
        });
      }

      return res.json({ status: "OK", message: "Logout berhasil." });
    },
  };
}

module.exports = { createAuthController };
