const mongoose = require("mongoose");

function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then((res)=>{
        console.log("connected to MONGO_DB");
    })
}

module.exports = connectToDB