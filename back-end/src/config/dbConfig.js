const mongoose= require("mongoose");
function connectDB(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("MOngodb connected");
    })
    .catch((err)=>{
        console.log("db connection failed");
    });
}
module.exports = connectDB;