const bcrypt = require("bcryptjs");
const express = require("express");
const jwt = require("jsonwebtoken");
const { AUTH_COOKIE_NAME } = require("../middleware/authMiddleware");
const TOKEN_EXPIRY = "1d";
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

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateCredentials(body, includeName = false) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? normalizeEmail(body.email) : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (includeName && (name.length < 2 || name.length > 100)) {
    return { error: "Nama harus berisi 2-100 karakter." };
  }

  if (!isValidEmail(email) || email.length > 254) {
    return { error: "Format email tidak valid." };
  }

  if (password.length < 8 || password.length > 128) {
    return { error: "Password harus berisi 8-128 karakter." };
  }

  return { name, email, password };
}

function issueAuthToken(res, user, jwtSecret, nodeEnv) {
  if (!Number.isInteger(user.tokenVersion) || user.tokenVersion < 0) {
    throw new Error("Versi token user tidak valid.");
  }
  const token = jwt.sign(
    { sub: user.id, role: user.role, ver: user.tokenVersion },
    jwtSecret,
    { expiresIn: TOKEN_EXPIRY },
  );
  const secure = nodeEnv === "production";
  const sameSite = secure ? "None" : "Lax";
  const cookie = [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "HttpOnly",
    "Path=/",
    `SameSite=${sameSite}`,
    `Max-Age=${COOKIE_MAX_AGE / 1000}`,
    secure ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  res.setHeader("Set-Cookie", cookie);
  return token;
}

function createAuthRoutes({ prisma, auth, jwtSecret, nodeEnv }) {
  const router = express.Router();

  router.post("/register", async (req, res) => {
  const validation = validateCredentials(req.body || {}, true);

  if (validation.error) {
    return res.status(400).json({ status: "ERROR", message: validation.error });
  }

  try {
    const passwordHash = await bcrypt.hash(validation.password, 12);
    const user = await prisma.user.create({
      data: {
        name: validation.name,
        email: validation.email,
        password: passwordHash,
      },
    });

    const accessToken = issueAuthToken(res, user, jwtSecret, nodeEnv);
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
    return res.status(500).json({
      status: "ERROR",
      message: "Registrasi gagal.",
    });
  }
  });

  router.post("/login", async (req, res) => {
  const validation = validateCredentials(req.body || {});

  if (validation.error) {
    return res.status(400).json({ status: "ERROR", message: validation.error });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: validation.email },
    });

    if (!user || !(await bcrypt.compare(validation.password, user.password))) {
      return res.status(401).json({
        status: "ERROR",
        message: "Email atau password salah.",
      });
    }

    const accessToken = issueAuthToken(res, user, jwtSecret, nodeEnv);
    return res.json({
      status: "OK",
      data: { user: publicUser(user), accessToken },
    });
  } catch (error) {
    console.error("Gagal melakukan login:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Login gagal.",
    });
  }
  });

  router.get("/me", auth.requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.sub },
    });

    if (!user) {
      return res.status(401).json({
        status: "ERROR",
        message: "User tidak ditemukan.",
      });
    }

    return res.json({
      status: "OK",
      data: { user: publicUser(user) },
    });
  } catch (error) {
    console.error("Gagal mengambil user aktif:", error);
    return res.status(500).json({
      status: "ERROR",
      message: "Gagal mengambil data user.",
    });
  }
  });

  router.post("/logout", async (req, res) => {
  const secure = nodeEnv === "production";
  const sameSite = secure ? "None" : "Lax";
  const cookie = [
    `${AUTH_COOKIE_NAME}=`,
    "HttpOnly",
    "Path=/",
    `SameSite=${sameSite}`,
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
  });

  return router;
}

module.exports = createAuthRoutes;
