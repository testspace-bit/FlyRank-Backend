const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Hello, Backend!"
  });
});

app.get("/about", (req, res) => {
  res.json({
    name: "Devejya Pandey",
    course: "Backend Assignment"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});