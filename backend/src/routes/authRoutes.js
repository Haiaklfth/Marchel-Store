const express = require("express");

function createAuthRoutes({ auth, controller }) {
  if (!auth || !controller) {
    throw new Error("Auth route dependencies wajib dikonfigurasi.");
  }

  const router = express.Router();
  router.post("/register", controller.register);
  router.post("/login", controller.login);
  router.get("/me", auth.requireAuth, controller.me);
  router.post("/logout", controller.logout);
  return router;
}

module.exports = createAuthRoutes;
