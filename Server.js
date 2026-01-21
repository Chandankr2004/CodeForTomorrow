require("dotenv").config();
const app=require("./app");
const mongoose=require("mongoose");

mongoose.connect(process.env.MONGODB_URL,);
app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});