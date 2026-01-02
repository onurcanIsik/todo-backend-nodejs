

const {createTodo, deleteTodo,updateTodo, getTodosByUserId} = require("../services/todo.service");


async function createTodoController(req, res, next) {
    try{
        const todo = await createTodo(
            req.user.id,   // 🔐 auth middleware’den
            req.body      // 📦 client input
        );

        return res.status(201).json({ ok: true, data: todo });
    }catch(err){
         return res.status(err.statusCode || 500).json({ ok: false, error: err.message });
    }
}

async function deleteTodoController(req, res, next) {
    try{
        const todo = await deleteTodo(
            req.user.id,   // 🔐 auth middleware’den
            req.params.id      // 📦 client input
        );

        return res.status(200).json({ ok: true, data: todo });
    }catch(err){
     return res.status(err.statusCode || 500).json({ ok: false, error: err.message });   
    }
}

async function updateTodoController(req,res,next){
    try{
        const todo = await updateTodo(
            req.user.id,
            req.params.id,
            req.body
        );
        return res.status(200).json({ ok: true, data: todo });
    }catch(err){
        return res.status(err.statusCode || 500).json({ ok: false, error: err.message });
    }
}

async function getTodosController(req,res,next){
   try {
    const userId = req.userId;

    const result = await getTodosByUserId(userId, {
      page: req.query.page,
      limit: req.query.limit,
      sort: req.query.sort,
      status: req.query.status,
    });

    return res.json({ ok: true, data: result.items, meta: result.meta });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ ok: false, error: err.message });
  }
}


module.exports = { createTodoController, deleteTodoController, updateTodoController, getTodosController };