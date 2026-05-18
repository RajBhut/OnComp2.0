const express = require("express");
const cors = require("cors");
const { runCode, pollJobResult } = require("./controllers/runController");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/run", runCode);
app.get("/run/:jobId", pollJobResult);

module.exports = app;
