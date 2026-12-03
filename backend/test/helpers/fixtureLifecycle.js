function requireFunction(value, name) {
  if (typeof value !== "function") {
    throw new Error(`${name} wajib berupa function.`);
  }
}

async function runWithFixtureLifecycle({
  prisma,
  fixtures,
  run,
  disconnect = async (client) => {
    if (client && typeof client.$disconnect === "function") {
      await client.$disconnect();
    }
  },
}) {
  if (!prisma || typeof prisma !== "object") {
    throw new Error("Fixture lifecycle membutuhkan Prisma client.");
  }

  if (!fixtures || typeof fixtures.cleanup !== "function") {
    throw new Error("Fixture lifecycle membutuhkan cleanup fixture.");
  }

  requireFunction(run, "run");
  requireFunction(disconnect, "disconnect");

  let result;
  let primaryError;
  let cleanupError;
  let disconnectError;

  try {
    result = await run({ prisma, fixtures });
  } catch (error) {
    primaryError = error;
  }

  try {
    await fixtures.cleanup();
  } catch (error) {
    cleanupError = error;
  }

  try {
    await disconnect(prisma);
  } catch (error) {
    disconnectError = error;
  }

  const lifecycleErrors = [cleanupError, disconnectError].filter(Boolean);

  if (primaryError && lifecycleErrors.length > 0) {
    throw new AggregateError(
      [primaryError, ...lifecycleErrors],
      "Integration test dan cleanup lifecycle mengalami error.",
    );
  }

  if (primaryError) {
    throw primaryError;
  }

  if (lifecycleErrors.length > 0) {
    throw new AggregateError(
      lifecycleErrors,
      "Cleanup lifecycle mengalami error.",
    );
  }

  return result;
}

module.exports = {
  runWithFixtureLifecycle,
};
