

const express = require("express");
const {requireAuth} = require("../middlewares/auth.middleware");
const {createTodoController,deleteTodoController,updateTodoController,getTodosController} = require("../controllers/todo.controller");
const router = express.Router();


router.post("/todos",requireAuth,createTodoController);
router.get("/todos",requireAuth,getTodosController);
router.patch("/todos/:id",requireAuth,updateTodoController);
router.delete("/todos/:id",requireAuth,deleteTodoController);

module.exports = router;

/**
 * @openapi
 * /todos:
 *   get:
 *     summary: List todos for current user (paginated)
 *     tags:
 *       - Todos
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 20 }
 *       - in: query
 *         name: sort
 *         schema: { type: string, example: "-createdAt" }
 *       - in: query
 *         name: status
 *         schema: { type: string, example: "done" }
 *     responses:
 *       200:
 *         description: Todos list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean, example: true }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: "#/components/schemas/Todo"
 *                 meta:
 *                   type: object
 *                   properties:
 *                     page: { type: integer, example: 1 }
 *                     limit: { type: integer, example: 20 }
 *                     total: { type: integer, example: 42 }
 *                     totalPages: { type: integer, example: 3 }
 *                     hasNext: { type: boolean, example: true }
 *                     hasPrev: { type: boolean, example: false }
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
