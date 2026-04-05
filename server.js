const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
const app = express();

app.use(cors());

app.get("/chess/*path", async (req, res) => {
  try {
    const url = `https://api.chess.com/pub/${req.params.path}`;
    const data = await fetch(url, {
      headers: { "User-Agent": "ChessLens/1.0" }
    });
    const json = await data.json();
    res.json(json);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3001, () => console.log("✅ Proxy running on http://localhost:3001"));const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
const app = express();

app.use(cors());

app.get("/chess/*", async (req, res) => {
  try {
    const url = `https://api.chess.com/pub/${req.params[0]}`;
    const data = await fetch(url, {
      headers: { "User-Agent": "ChessLens/1.0" }
    });
    const json = await data.json();
    res.json(json);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3001, () => console.log("✅ Proxy running on http://localhost:3001"));

