import express from "express";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Host our root files as static resources
// Since we want raw static index.html, we can host this workspace root directory
const rootPath = path.resolve(".");

app.use(express.static(rootPath));

// Redirect all wildcard views to our index.html for smooth single page static flow
app.get("*", (req, res) => {
  res.sendFile(path.join(rootPath, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AutoFlow Pure Static Server running smoothly on http://localhost:${PORT}`);
});
