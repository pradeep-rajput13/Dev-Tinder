const express = require("express");

const app = express();
const PORT = process.env.PORT || 7777;

app.use("/test", (req, res) => {
  console.log("test handler executed");
  res.send("Test route updated response");
});

app.use("/hello", (req, res) => {
  console.log("hello handler executed");
  res.send("Hello route updated response");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
