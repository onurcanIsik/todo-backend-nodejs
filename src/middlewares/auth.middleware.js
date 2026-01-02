const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader) {
            const err = new Error("Authorization header missing");
            err.statusCode = 401;
            throw err;
        }

        const token = authHeader.split(" ")[1];
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        req.user = { id: payload.sub };
        next();
    }catch(err){
        const status = err.statusCode || 500;
        res.status(status).json({ ok: false, error: err.message });
    }
}

module.exports = { requireAuth };