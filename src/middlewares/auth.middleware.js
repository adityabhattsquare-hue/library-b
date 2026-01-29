const jwt = require('jsonwebtoken')
const userModel = require('../models/user.model')
const authUser = async(req,res,next)=>{
     const authHeader = req.headers.authorization;
     if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "No token provided",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if(!decoded){
         return res.status(401).json({
        success: false,
        message: "Not Authorised",
      });
    }
    req.user = decoded
    next()
}

module.exports = authUser