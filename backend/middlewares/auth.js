import jwt from "jsonwebtoken"

const authMiddleware = async (req,res,next) =>{
    const {token} = req.headers;
    if(!token){
        return res.json({success : true, message : "Not Authorized user"});
    }
    try{
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        // when we decode we get one user id 
        req.body.userId = token_decode.id;
        next();
    }
    catch(err){
        console.log(err);
        res.json({success:false,message : "Error"})
    }
}

export default authMiddleware;
