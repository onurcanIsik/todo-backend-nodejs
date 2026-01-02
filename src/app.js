const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const todoRoutes = require("./routes/todo.routes");
const app = express();
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const { globalLimiter } = require("./middlewares/rateLimit.middleware");

app.use(cors());
app.use(express.json());
app.use(globalLimiter);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/v1/", todoRoutes);

app.get("/health", (req, res) => {
  res.json({ ok: true, app: "toto-backend-ls-2" });
});


module.exports = app;