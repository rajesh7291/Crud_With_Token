require("dotenv").config();
const express = require("express");
const sequelize = require("./config/db");
const app = express();
app.use(express.json());

const authRoutes = require("./routes/authRoutes");


app.use("/api/auth", authRoutes);

sequelize
  .sync()
  .then(() => {
    console.log("database connected");
    app.listen(process.env.PORT, () => {
      console.log(`server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("database not connected");
  });
