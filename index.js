import express from "express";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine","ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const API_URL = "https://api.jikan.moe/v4";

app.get("/", async (req, res) => {
  try {
    res.render("index.ejs");
  } catch (error) {
    res.render("index.ejs", { content: JSON.stringify(error.response.data) });
  }
});

app.get("/search", async (req, res) => {
  const query = req.query.anime;
  const response = await axios.get(`${API_URL}/anime?q=${query}&limit=10`);
  res.render("search.ejs", { results: response.data.data, query });
});

app.get("/anime/:id", async (req, res) => {
  const id = req.params.id;
  const response = await axios.get(`${API_URL}/anime/${id}`);
  res.render("detail.ejs", { anime: response.data.data });
});

app.get("/top", async (req, res) => {
  const response = await axios.get(`${API_URL}/top/anime?limit=25`);
  res.render("top.ejs", { topAnime: response.data.data });
});

app.get("/seasonal", async (req, res) => {
  const response = await axios.get(`${API_URL}/seasons/now?limit=25`);
  res.render("seasonal.ejs", { seasonalAnime: response.data.data });
});

app.get("/random", async (req, res) => {
  const response = await axios.get(`${API_URL}/random/anime`);
  res.render("random.ejs", { anime: response.data.data });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
