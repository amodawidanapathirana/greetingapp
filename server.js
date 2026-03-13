const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/form.html");
});

app.post("/submit", (req, res) => {
  const name = req.body.name; // store name
  res.redirect("/result?name=" + name); // redirect using GET
});

app.get("/result", (req, res) => {
  const name = req.query.name;
  res.send("Hello " + name);
});

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`Port ${PORT} is in use, trying another port...`);
    const fallbackServer = app.listen(0, () => {
      console.log(`Server is running on http://localhost:${fallbackServer.address().port}`);
    });
  } else {
    throw err;
  }
});
