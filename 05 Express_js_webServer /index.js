//04 webserver Code using Express framework

const expreess = require("express");

const app = expreess();

app.get("/", (req, res) => {
  res.send("welcome to Home Page");
});

app.get("/about", (req, res) => {
  res.send("welcome to about Page "+ req.query.name);
});


app.listen(8000, () => console.log("Server Start"));

