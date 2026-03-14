require("dotenv").config();
const express = require ("express");
const mongoose = require ("mongoose");
const imageRoutes = require("./routes/imageRoutes");

const app = express();
app.use (express.json());

const port = process.env.PORT||5000;
//dbconnection
async function dbconnection(){
    try{
        await mongoose.connect(process.env.DB_URL);
           console.log("Database connected");
    } catch (error) {
        console.log (Error);
    }
}
    dbconnection();
    // routes
app.use("/images", imageRoutes);

    app.listen(port, () =>{
        console.log("server running");
    });

