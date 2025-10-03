import express from "express";
import dotenv from "dotenv";
import axios from "axios";
import {
  hrConvertion,
  mntConversion,
  uvColor,
  calculateUvPosition,
  getOzoneStatus,
} from "./public/js/script.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const key = process.env.OPENUV_KEY;

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const { lat, lon } = req.query;
    const defaultLat = lat || "11.0586827";
    const defaultLon = lon || "76.3579401";

    const isoString = new Date(
      new Date().getTime() - new Date().getTimezoneOffset() * 60000
    )
      .toISOString()
      .split(".")[0];

    const result = await axios.get(
      `https://api.openuv.io/api/v1/uv?lat=${defaultLat}&lng=${defaultLon}&alt=100&dt=${isoString}`,
      {
        headers: { "x-access-token": `${key}` },
      }
    );

    res.render("index.ejs", {
      data: result.data.result,
      hrConvertion,
      mntConversion,
      uvColor,
      calculateUvPosition,
      getOzoneStatus,
    });
  } catch (error) {
    res.render("err.ejs");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
