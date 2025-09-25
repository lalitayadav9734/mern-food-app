const mongoose = require('mongoose');

function connectDB(){
   mongoose.connect(process.env.MONGODB_URI).then(() => {
  console.log("connected successfully!");
}).catch((err) => {
  console.log("something went wrong!",err)
})

};

module.exports = connectDB;
