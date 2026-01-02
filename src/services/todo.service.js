
const Todo = require("../models/Todos");


async function createTodo(userId,{ title, description}) {
    if(!title || !description) {
        const err = new Error("Missing parameters");
        err.statusCode = 400;
        throw err;
    }

    const todo = await Todo.create({
        userId,
        title,
        description: description ?? "",
    })

    return todo;
}

async function deleteTodo(userId, todoId) {
    const todo = await Todo.findOneAndDelete({ _id: todoId, userId });
    if (!todo) {
        const err = new Error("Todo not found");
        err.statusCode = 404;
        throw err;
    }
    return todo;
}

async function updateTodo(userId, todoId, { title, description }) {
    const todo = await Todo.findOne({ _id: todoId, userId });
    if (!todo) {
        const err = new Error("Todo not found");
        err.statusCode = 404;
        throw err;
    }

    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;

    await todo.save();
    return todo;
}

async function getTodosByUserId(userId, options = {}) {
  const page = Math.max(parseInt(options.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(options.limit || "20", 10), 1), 100);

  const sort = options.sort || "-createdAt"; // yeni->eski default
  const status = options.status;             // optional filter: "done" | "pending" vs

  const filter = { userId };
  if (status) filter.status = status;

  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Todo.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Todo.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(total / limit) || 1;

  return {
    items,
    meta: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
}

module.exports = { createTodo, deleteTodo, updateTodo, getTodosByUserId };