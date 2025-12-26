const express=require("express");
const app=express();
const mongoose= require("mongoose");
const bodyParser=require("body-parser");
const cors=require("cors");
const sendSMS = require('./services/smsService');

require("./utils/scheduler");
require('dotenv').config(); 
if(!process.env.MONGO_URI){
    console.error("MONGO_URI is not defined in .env file");
    process.getActiveResourcesInfo(1);
}

app.use(cors());
app.use(bodyParser.json());
mongoose.connect(process.env.MONGO_URI,{
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(()=> console.log("mongoDB connected"));
const reminderRoutes = require("./routes/reminderRoutes");
app.use("/api/reminders",reminderRoutes);
const PORT= process.env.PORT || 5000;
app.listen(PORT,() => console.log(`Server running at ${PORT}`));
