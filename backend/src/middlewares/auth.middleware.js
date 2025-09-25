const foodPartnerModel = require('../models/foodpartner.model');
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken");

async function authFoodPartnerMiddleware(req,res,next) {

  const token = req.cookie.token;

  if(!token) {
   return  res.status(401).json({
      message:"Please login first"
    })
  }

  try{
   const decoded =  jwt.verify(token, process.env.jwt_SECRET)

   const foodPartner = await foodPartnerModel.findById(decoded.id);
   
   res.foodPartner =foodPartner

   next()

  }catch(err){
     return res.status(401).json({
      message : "Invalid token"
     })
  }
}

async function authUserMiddleware(req,res, next){
   
  const token = req.cookies.token;

  if(!token) {
    return res.status(401).res.json({
      message : "please login first"
    })
  }

  
  try{
   const decoded =  jwt.verify(token, process.env.jwt_SECRET)

   const foodPartner = await userModel.findById(decoded.id);
   
   res.foodPartner =foodPartner

   next()

  }catch(err){
     return res.status(401).json({
      message : "Invalid token"
     })
  }
}

module.exports = {
  authFoodPartnerMiddleware,
  authUserMiddleware
}