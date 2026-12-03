import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";
import { json } from "express";

config();
const PORT = process.env.API_PORT;
const app = express();
app.use(cors());
app.use(json());

const db = new Pool({
  //can find these data in the settings of Home PGSQL on SQLectron
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

//Initialization:
app.get("/", (req, res) => {
  res.json({ msg: "Hello dear visitor, please go to /eq_catalog" });
});

//Get first table:
app.get("/eq_catalog", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, event_time, magnitude, magnitude_type, location, latitude, longitude, depth_km FROM eq_catalog LIMIT 20",
  );
  res.json(rows);
});

//Get a target row of table:
app.get("/eq_catalog/:id", async (req, res) => {
  //here the id is actually a string
  const { rows } = await db.query(
    //structure of db.query: db.query(SQL_request, parameter_array);
    "SELECT id, event_time, magnitude, magnitude_type, location, latitude, longitude, depth_km FROM eq_catalog WHERE id=$1", // $1 refers to the first value in the parameter array which, here, is the EQ id extracted from the URL : req.params.id
    [Number(req.params.id)], //as the id from the url is a string, we convert it to number
  );
  res.json(rows[0]); //because if not [0], we have[ { id: 5, magnitude: "6.50", blabla ];
});

//Delete a target row of table:
app.delete("/eq_catalog/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM eq_catalog WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

//Get second table:
app.get("/feedbacks", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM feedbacks");
  res.json(rows);
});

//Create new row for second table:
app.post("/feedbacks", async (req, res) => {
  const { rows } = await db.query(
    `INSERT INTO feedbacks (username, message, eq_catalog_id) VALUES ($1, $2, $3)`,
    [req.body.username, req.body.message, req.body.eq_catalog_id],
  );

  res.json(rows);
});

//Modify row of second table, in order to update a table choose "path" or "put":
app.patch("/feedbacks", async (req, res) => {
  const { rows } = await db.query(
    `UPDATE feedbacks SET username=$1, message=$2 WHERE id=$3`,
    [req.body.username, req.body.message, Number(req.body.id)],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
