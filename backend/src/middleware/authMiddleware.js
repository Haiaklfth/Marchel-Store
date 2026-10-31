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

function requireAuth(req, res, next) {
  const token = getTokenFromRequest(req);

  if (!token) {
    return res.status(401).json({
      status: "ERROR",
      message: "Autentikasi diperlukan.",
    });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    console.error("Token autentikasi tidak valid:", error.message);
    return res.status(401).json({
      status: "ERROR",
      message: "Sesi tidak valid atau sudah kedaluwarsa.",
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

module.exports = {
  AUTH_COOKIE_NAME,
  requireAuth,
  requireAdmin,
};
