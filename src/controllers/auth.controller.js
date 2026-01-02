const authService = require("../services/auth.service");


async function registerController(req, res, next) {
    try{
        console.log("CT:", req.headers["content-type"]);
        console.log("BODY:", req.body);
        const { email, password, username, userName } = req.body;

        const result = await authService.userRegister({
        email,
        password,
        username: username ?? userName, 
    });

        return res.status(201).json({ ok: true, data: result });
    }
    catch(err){
        const status = err.statusCode || 500;
        return res.status(status).json({ ok: false, error: err.message });
    }
}


async function userLoginController(req, res, next) {
    try{
        const { email, password } = req.body;

        const result = await authService.userLogin({
        email,
        password,
    });

        return res.status(200).json({ ok: true, data: result });
    }
    catch(err){
        const status = err.statusCode || 500;
        return res.status(status).json({ ok: false, error: err.message });
    }
}

module.exports = { registerController, userLoginController };