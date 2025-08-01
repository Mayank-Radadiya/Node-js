const express = require("express");
const user = require("./MOCK_DATA.json");

const app = express();
const PORT = 3000;
//Route
app.get("/", (req, res) => {
  res.send(
    "Welcome to Home Page....\n If you want JSON Data Go to /User/api  if you went HTML data go to /user in URl"
  );
});

app.get("/user/api", (req, res) => {
  res.json(user);
});

app.get("/user", (req, res) => {
  const HTML = `<ul>
  ${user
    .map((user) => {
      return `<li>ID:${user.id} Name:  ${user.first_name}  Email:  ${user.email} </li>`;
    })
    .join("")}  </ul>`;
  res.send(HTML);
});

//render user based on id

app
  .route("/user/:id")
  .get((req, res) => {
    const id = Number(req.params.id); // Extract the user ID from the request parameters
    const iduser = user.find((user) => user.id === id); // Find the user with the matching ID
    if (!iduser) {
      // If no user is found, return a 404 status with a "User Not Found" message
      return res.status(404).send("User Not Found");
    } else {
      return res.json(iduser);
    }
  })
  .put((req, res) => {
    //user upload any file or other thing..
    res.json({ Status: "Pending" });
  })
  .patch((req, res) => {
    // Edit accout info
    res.json({ Status: "Pending" });
  })
  .delete((req, res) => {
    // Delete user from database..
    res.json({ Status: "Pending" });
  });


  
app.post("/user", (req, res) => {
  // Cearte New Account or  Add new user in databese...
});

app.listen(PORT, () => console.log(`Server Start on ${PORT} PORT`));
