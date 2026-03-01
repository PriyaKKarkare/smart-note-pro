require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');


connectDB = require('./config/db');
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));

app.listen(5000, () =>
	console.log("Server running"));