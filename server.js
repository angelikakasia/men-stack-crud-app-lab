require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");

const app = express();

// Middleware
app.use(express.urlencoded({ extended:true }));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");

// Database connect
mongoose.connect(process.env.MONGODB_URI)
  /* just the error pint msgs
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err)); */

console.log("MONGODB_URI:", process.env.MONGODB_URI);

app.get('/', (req, res) => {
  res.render("home");
});

// Test route
app.get("/test", (req, res) => {
  res.send("Server is working");
});

// MODEL
const Pig = require("./models/Pig"); 



// INDEX — list all pigs

app.get("/pigs", async (req, res) => {
  const pigs = await Pig.find();  
  res.render("pigs/index", { pigs });
});


// NEW — form to create

app.get("/pigs/new", (req, res) => {
  res.render("pigs/new");
});


// CREATE — post new pig

app.post("/pigs", async (req, res) => {
  await Pig.create(req.body);
  res.redirect("/pigs");
});


// SHOW — one pig

app.get("/pigs/:id", async (req, res) => {
  const pig = await Pig.findById(req.params.id);
  res.render("pigs/show", { pig });
});


// EDIT — form to edit

app.get("/pigs/:id/edit", async (req, res) => {
  const pig = await Pig.findById(req.params.id);
  res.render("pigs/edit", { pig });
});

// UPDATE — update pig

app.put("/pigs/:id", async (req, res) => {
  await Pig.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/pigs/${req.params.id}`);
});

// DELETE — destroy pig

app.delete("/pigs/:id", async (req, res) => {
  await Pig.findByIdAndDelete(req.params.id);
  res.redirect("/pigs");
});

// Server start
app.listen(3000, () => console.log("Server running on port 3000"));
