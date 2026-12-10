import jwt from "jsonwebtoken";

function auth(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];
    console.log(token);

    if (!token) {
        return res.json({
            msg: "Token is Required"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.info = decoded;
        next();

    }
    catch (error) {
        console.log(error.message);
        
        res.json({
            msg: "Expired token"
        });
    }

}

export default auth;