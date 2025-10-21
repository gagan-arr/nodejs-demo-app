const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
// Test commit for Jenkins pipeline
app.get("/", (req, res) => {
  res.send("Hello from Node.js CI/CD pipeline!");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
