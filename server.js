
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/submit", (req, res) => {
  const { name, email, message } = req.body;

  // Check empty fields
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).send(`
      <h1>Validation Error</h1>
      <p>All fields are required.</p>
      <a href="/">Back to Form</a>
    `);
  }

  // Check email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.trim())) {
    return res.status(400).send(`
      <h1>Invalid Email</h1>
      <p>Please enter a valid email address.</p>
      <a href="/">Back to Form</a>
    `);
  }

  // Display successful submission
  res.render("success", {
    name: name.trim(),
    email: email.trim(),
    message: message.trim()
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
