const express = require("express");
const authRoutes = require("./routes/auth.routes");
const subscriptionRoutes = require("./routes/subscription");

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);

module.exports=app;
