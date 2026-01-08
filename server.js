const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Setăm folderul 'public' ca static
app.use(express.static(path.join(__dirname, "public")));

// Toate cererile merg către index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Pornim serverul
app.listen(PORT, () => {
  console.log(`Server-ul rulează la http://localhost:${PORT}`);
});
