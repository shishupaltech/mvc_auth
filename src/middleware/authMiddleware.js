import jwt from "jsonwebtoken";
const authMiddleware = async(req, res,next)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message:"access denied!.. token required"});
    }

    const token = authHeader.split(" ")[1];

    try {
        const user = jwt.verify(token, process.env.jwt_secret);
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({message:"invalid or expired token"});
    }
}

export default authMiddleware;