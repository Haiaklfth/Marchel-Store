const jwt = require("jsonwebtoken");

const TOKEN_EXPIRY = "1d";

function createTokenService({ jwtSecret, jwtClient = jwt }) {
  if (typeof jwtSecret !== "string" || jwtSecret.trim() === "") {
    throw new Error("JWT_SECRET wajib dikonfigurasi.");
  }

  return {
    issueAccessToken(user) {
      if (!Number.isInteger(user.tokenVersion) || user.tokenVersion < 0) {
        throw new Error("Versi token user tidak valid.");
      }

      return jwtClient.sign(
        { sub: user.id, role: user.role, ver: user.tokenVersion },
        jwtSecret,
        { expiresIn: TOKEN_EXPIRY },
      );
    },
    verify(token) {
      return jwtClient.verify(token, jwtSecret);
    },
  };
}

module.exports = { createTokenService };
