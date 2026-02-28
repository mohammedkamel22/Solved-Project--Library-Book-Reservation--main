require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");
const port = process.env.PORT || 3000
const app = express();
app.use(express.json());
app.use(express.urlencoded());


//Refactor connectDB to use async/await.
const connectDB = async () => {
  try{
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected");
  }catch(error){
    console.log("db diconnected")
  }
};
connectDB();

app.use("/api", bookRoutes);
// missing brackets in app.listen
app.listen(port, () => {
  console.log("Library Server Running")
});
