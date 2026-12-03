const jwt = require("jsonwebtoken");

const AUTH_COOKIE_NAME = "marchel_access_token";

function getTokenFromRequest(req) {
  if (!req.headers.cookie) return undefined;

  const cookie = req.headers.cookie.split(";").find((part) => {
    return part.trim().startsWith(`${AUTH_COOKIE_NAME}=`);
  });

  if (!cookie) return undefined;

  const value = cookie.slice(cookie.indexOf("=") + 1).trim();

  try {
    return decodeURIComponent(value);
  } catch {
    return undefined;
  }
}

function createAuthMiddleware({ prisma, jwtSecret }) {
  if (!prisma) {
    throw new Error("Prisma Client wajib dikonfigurasi.");
  }

  if (typeof jwtSecret !== "string" || jwtSecret.trim() === "") {
    throw new Error("JWT_SECRET wajib dikonfigurasi.");
  }

  async function requireAuth(req, res, next) {
    const token = getTokenFromRequest(req);

    if (!token) {
      return res.status(401).json({
        status: "ERROR",
        message: "Autentikasi diperlukan.",
      });
    }

    try {
      const payload = jwt.verify(token, jwtSecret);
      if (
        !payload ||
        typeof payload !== "object" ||
        typeof payload.sub !== "string" ||
        payload.sub.length === 0
      ) {
        return res.status(401).json({
          status: "ERROR",
          message: "Sesi tidak valid atau sudah kedaluwarsa.",
        });
      }

      const currentUser = await prisma.user.findUnique({
        where: { id: payload.sub },
        select: { id: true, role: true },
      });

      if (!currentUser) {
        return res.status(401).json({
          status: "ERROR",
          message: "User tidak ditemukan.",
        });
      }

      req.user = {
        ...payload,
        role: currentUser.role,
      };
      return next();
    } catch (error) {
      const errorName = error instanceof Error ? error.name : "UnknownError";

      if (errorName === "TokenExpiredError" || errorName === "JsonWebTokenError") {
        console.error("Token autentikasi tidak valid:", errorName);
        return res.status(401).json({
          status: "ERROR",
          message: "Sesi tidak valid atau sudah kedaluwarsa.",
        });
      }

      console.error("Gagal memvalidasi user autentikasi:", errorName);
      return res.status(500).json({
        status: "ERROR",
        message: "Autentikasi gagal diproses.",
      });
    }
  }

  function requireAdmin(req, res, next) {
    if (req.user?.role !== "ADMIN") {
      return res.status(403).json({
        status: "ERROR",
        message: "Akses khusus admin diperlukan.",
      });
    }

    return next();
  }

  return { requireAuth, requireAdmin };
}

module.exports = {
  AUTH_COOKIE_NAME,
  createAuthMiddleware,
};
