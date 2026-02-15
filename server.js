const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Embroidery AI Bot is Running 🚀");
});

app.listen(3000, () => {
  console.log("Server started");
});
