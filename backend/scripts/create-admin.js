const readline = require("readline");
const bcrypt = require("bcryptjs");
const prisma = require("../src/prisma");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;

function createInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function ask(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

function askHidden(question) {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;
    let value = "";

    stdout.write(question);

    if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
      reject(new Error("Input password tersembunyi membutuhkan terminal interaktif."));
      return;
    }

    const onData = (chunk) => {
      const input = chunk.toString("utf8");

      for (const character of input) {
        if (character === "\u0003") {
          cleanup();
          reject(new Error("Input dibatalkan."));
          return;
        }

        if (character === "\r" || character === "\n") {
          cleanup();
          stdout.write("\n");
          resolve(value);
          return;
        }

        if (character === "\b" || character === "\u007f") {
          if (value.length > 0) {
            value = value.slice(0, -1);
            stdout.write("\b \b");
          }
          continue;
        }

        if (character >= " " && character !== "\u007f") {
          value += character;
          stdout.write("*");
        }
      }
    };

    function cleanup() {
      stdin.removeListener("data", onData);
      stdin.setRawMode(false);
      stdin.pause();
    }

    stdin.setRawMode(true);
    stdin.resume();
    stdin.on("data", onData);
  });
}

function validateInput({ name, email, password, passwordConfirmation }) {
  const errors = [];

  if (name.length < 2 || name.length > 100) {
    errors.push("Nama harus berisi 2-100 karakter.");
  }

  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.push("Format email tidak valid.");
  }

  if (
    password.length < MIN_PASSWORD_LENGTH ||
    password.length > MAX_PASSWORD_LENGTH
  ) {
    errors.push(
      `Password harus berisi ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} karakter.`,
    );
  }

  if (password !== passwordConfirmation) {
    errors.push("Konfirmasi password tidak cocok.");
  }

  return errors;
}

async function main() {
  const rl = createInterface();

  try {
    const name = (await ask(rl, "Nama admin: ")).trim();
    const email = (await ask(rl, "Email admin: ")).trim().toLowerCase();
    rl.close();

    const password = await askHidden("Password admin: ");
    const passwordConfirmation = await askHidden("Konfirmasi password: ");

    const validationErrors = validateInput({
      name,
      email,
      password,
      passwordConfirmation,
    });

    if (validationErrors.length > 0) {
      console.error("\nInput tidak valid:");
      for (const error of validationErrors) {
        console.error(`- ${error}`);
      }
      return;
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      console.error(
        "Email sudah digunakan. Tidak ada akun, role, atau password yang diubah.",
      );
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await prisma.user.create({
      data: {
        name,
        email,
        password: passwordHash,
        role: "ADMIN",
      },
    });

    console.log("Akun ADMIN berhasil dibuat.");
    console.log(`Email: ${email}`);
    console.log("Role: ADMIN");
  } catch (error) {
    if (error.code === "P2002") {
      console.error(
        "Email sudah digunakan. Tidak ada akun, role, atau password yang diubah.",
      );
      return;
    }

    if (error.message === "Input password tersembunyi membutuhkan terminal interaktif.") {
      console.error(error.message);
      return;
    }

    if (error.message === "Input dibatalkan.") {
      console.error("Pembuatan akun dibatalkan.");
      return;
    }

    console.error("Gagal membuat akun ADMIN.");
    console.error("Periksa koneksi database dan konfigurasi backend.");
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
