const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://S-Sathik-Basha:Atbc8520@cluster0.2zws5eu.mongodb.net/?appName=Cluster0")
.then(()=>{
    console.log("Mongo DB is connected");
})
.catch((error)=>{
    console.log("mongo DB is not connected", error);
})

module.exports = mongoose.connection