const { createUserRepository } = require("../repositories/userRepository");
const { createTokenService } = require("../services/tokenService");
const { AUTH_COOKIE_NAME } = require("../constants/auth");

function getTokenFromRequest(req) {
  const authorization = req.headers?.authorization;
  const bearerMatch =
    typeof authorization === "string"
      ? authorization.match(/^Bearer\s+(\S+)$/i)
      : null;
  if (bearerMatch) return bearerMatch[1];

  if (!req.headers?.cookie) return undefined;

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

function createAuthMiddleware({
  prisma,
  jwtSecret,
  userRepository = createUserRepository(prisma),
  tokenService = createTokenService({ jwtSecret }),
}) {

  async function requireAuth(req, res, next) {
    const token = getTokenFromRequest(req);

    if (!token) {
      return res.status(401).json({
        status: "ERROR",
        message: "Autentikasi diperlukan.",
      });
    }

    try {
      const payload = tokenService.verify(token);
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

      const currentUser = await userRepository.findAuthIdentity(payload.sub);

      if (
        !currentUser ||
        !Number.isInteger(payload.ver) ||
        payload.ver !== currentUser.tokenVersion
      ) {
        return res.status(401).json({
          status: "ERROR",
          message: "Sesi tidak valid atau sudah dicabut.",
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

  async function revokeCurrentToken(req) {
    const token = getTokenFromRequest(req);
    if (!token) return false;

    let payload;
    try {
      payload = tokenService.verify(token);
    } catch (error) {
      const errorName = error instanceof Error ? error.name : "UnknownError";
      if (errorName === "TokenExpiredError" || errorName === "JsonWebTokenError") {
        return false;
      }
      throw error;
    }

    if (
      !payload ||
      typeof payload !== "object" ||
      typeof payload.sub !== "string" ||
      payload.sub.length === 0 ||
      !Number.isInteger(payload.ver) ||
      payload.ver < 0
    ) {
      return false;
    }

    const result = await userRepository.incrementTokenVersion(
      payload.sub,
      payload.ver,
    );
    return result.count === 1;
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

  return { requireAuth, requireAdmin, revokeCurrentToken };
}

module.exports = {
  AUTH_COOKIE_NAME,
  createAuthMiddleware,
};
