const bcrypt = require("bcryptjs");

function createAuthService({
  userRepository,
  tokenService,
  passwordHasher = bcrypt,
}) {
  if (!userRepository || !tokenService) {
    throw new Error("Auth service dependencies wajib dikonfigurasi.");
  }

  return {
    async register({ name, email, password }) {
      const passwordHash = await passwordHasher.hash(password, 12);
      const user = await userRepository.create({
        name,
        email,
        password: passwordHash,
      });

      return {
        user,
        accessToken: tokenService.issueAccessToken(user),
      };
    },
    async login({ email, password }) {
      const user = await userRepository.findByEmail(email);
      if (!user || !(await passwordHasher.compare(password, user.password))) {
        return null;
      }

      return {
        user,
        accessToken: tokenService.issueAccessToken(user),
      };
    },
    findById(id) {
      return userRepository.findById(id);
    },
  };
}

module.exports = { createAuthService };
