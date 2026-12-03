const express = require("express");

const categorySelect = {
  id: true,
  name: true,
  slug: true,
};

function getDiagnosticQuery(stage) {
  const baseQuery = {
    take: 1,
  };

  if (stage === "filter") {
    return {
      ...baseQuery,
      where: {
        categoryRef: {
          isActive: true,
        },
      },
    };
  }

  if (stage === "relation") {
    return {
      ...baseQuery,
      include: {
        categoryRef: {
          select: categorySelect,
        },
      },
    };
  }

  if (stage === "complete") {
    return {
      where: {
        categoryRef: {
          isActive: true,
        },
      },
      include: {
        categoryRef: {
          select: categorySelect,
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    };
  }

  return baseQuery;
}

function getDiagnosticError(error) {
  return error instanceof Error ? error.name : "UnknownError";
}

function createProductRoutes({
  prisma,
  nodeEnv,
  productQueryDiagnostics,
}) {
  const router = express.Router();
  const diagnosticStage =
    nodeEnv === "development" ? productQueryDiagnostics : undefined;

  router.get("/", async (req, res) => {
    const isDiagnosticRequest = [
      "basic",
      "filter",
      "relation",
      "complete",
    ].includes(diagnosticStage);
    const query = isDiagnosticRequest
      ? getDiagnosticQuery(diagnosticStage)
      : {
          where: {
            categoryRef: {
              isActive: true,
            },
          },
          include: {
            categoryRef: {
              select: categorySelect,
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        };
    const startedAt = Date.now();

    if (isDiagnosticRequest) {
      console.log(`[product-query:${diagnosticStage}] start`);
    }

    try {
      const products = await prisma.product.findMany(query);

      if (isDiagnosticRequest) {
        console.log(
          `[product-query:${diagnosticStage}] complete durationMs=${Date.now() - startedAt} status=success`,
        );
      }

      res.json({
        status: "OK",
        total: products.length,
        data: products,
      });
    } catch (error) {
      if (isDiagnosticRequest) {
        console.error(
          `[product-query:${diagnosticStage}] complete durationMs=${Date.now() - startedAt} status=error error=${getDiagnosticError(error)}`,
        );
      } else {
        console.error("Gagal mengambil produk:", error);
      }

      res.status(500).json({
        status: "ERROR",
        message: "Gagal mengambil data produk.",
      });
    }
  });

  // GET detail produk berdasarkan ID
  router.get("/:id", async (req, res) => {
    console.log("[product-detail] request-start");
    let queryStartedAt = null;

    try {
      const { id } = req.params;

      console.log("[product-detail] query-start");
      queryStartedAt = Date.now();

      const product = await prisma.product.findFirst({
        where: {
          id,
          categoryRef: {
            isActive: true,
          },
        },
        include: {
          categoryRef: {
            select: categorySelect,
          },
        },
      });

      console.log(
        `[product-detail] query-success durationMs=${Date.now() - queryStartedAt} found=${Boolean(product && product.categoryRef)}`,
      );

      if (!product || !product.categoryRef) {
        return res.status(404).json({
          status: "ERROR",
          message: "Produk tidak ditemukan.",
        });
      }

      res.json({
        status: "OK",
        data: product,
      });
    } catch (error) {
      const errorName = error instanceof Error ? error.name : "UnknownError";
      const durationMs =
        queryStartedAt === null ? 0 : Date.now() - queryStartedAt;

      console.error(
        `[product-detail] query-error durationMs=${durationMs} error=${errorName}`,
      );

      res.status(500).json({
        status: "ERROR",
        message: "Gagal mengambil detail produk.",
      });
    }
  });

  return router;
}

module.exports = createProductRoutes;
