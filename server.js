const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
const path = require("path");
const app = express();

app.use(cors());

app.get("/chess/*path", async (req, res) => {
  try {
const url = `https://api.chess.com/pub/${[].concat(req.params.path).join('/')}`;
    const data = await fetch(url, {
      headers: { "User-Agent": "ChessLens/1.0" }
    });
    const json = await data.json();
    res.json(json);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`✅ Proxy running on port ${PORT}`));

