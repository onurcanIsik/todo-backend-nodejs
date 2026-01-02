// swagger.js
const swaggerJSDoc = require("swagger-jsdoc");

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Todo API",
    version: "1.0.0",
    description: "Todo backend API documentation",
  },
  servers: [
    { url: "http://localhost:3001", description: "Local" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      Todo: {
        type: "object",
        properties: {
          _id: { type: "string", example: "66f1c2..." },
          userId: { type: "string", example: "u123" },
          title: { type: "string", example: "Buy milk" },
          status: { type: "string", example: "pending" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },

      User: {
        type: "object",
        properties: {
            id: { type: "string", example: "66f1c2..." },
            email: { type: "string", example: "user@example.com" },
            username: { type: "string", example: "johndoe" },
            createdAt: { type: "string", format: "date-time" },
            passwordHash: { type: "string", example: "$2b$10$..." },
        },
      },

      SuccessResponse: {
        type: "object",
        properties: {
          ok: { type: "boolean", example: true },
          data: { type: "object" },
        },
      },

      ErrorResponse: {
        type: "object",
        properties: {
          ok: { type: "boolean", example: false },
          error: { type: "string", example: "Something went wrong" },
        },
      },
    },
  },
  security: [{ bearerAuth: [] }], // default auth (istersen kaldır)
};

const options = {
  swaggerDefinition,
  apis: ["./routes/*.js", "./controllers/*.js"], // yorumları nereden okuyacak
};

module.exports = swaggerJSDoc(options);