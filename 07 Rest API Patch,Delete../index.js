const express = require("express");
const user = require("./MOCK_DATA.json");
const fs = require("fs");

const app = express();
const PORT = 3000;

// middleware or plugin for  get value from browser
app.use(express.urlencoded({ extended: false }));


// cerate New middlware for router
app.use((req, res , next ) => {
  console.log("Middleware 1 started ")
  fs.appendFile("logInfo.txt", ` Time: ${Date.now()}  Path : ${req.path}  Method: ${req.method} \n` , (err) => {})
  next()
})


//Route
app.get("/", (req, res) => {
  res.send(
    "Welcome to Home Page....\n If you want JSON Data Go to /User/api  if you went HTML data go to /user in URl"
  );
});

app.get("/user", (req, res) => {
  // Http Headers 
  // X- use when create custom headers. it's good practice.
  res.setHeader("X-my-server" , "LOCALHOST: 3000")

// How to check when  browser send headers
//  console.log(req.headers);
  
  const HTML = `<ul>
  ${user
    .map((user) => {
      return `<li>ID:${user.id} Name:  ${user.first_name}  Email:  ${user.email} </li>`;
    })
    .join("")}  </ul>`;
  res.send(HTML);
})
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
  // Create New Account / Add new user in database...
  const body = req.body;
  user.push({ ...body, id: user.length + 1 });
  fs.writeFile("MOCK_DATA.json", JSON.stringify(user), (err) => {
    if (err) {
      return res.json({ Status: "error", Message: err.message });
    }
    return res.json({ Status: "success", ID: user.length });
  });
});

app.listen(PORT, () => console.log(`Server Start on ${PORT} PORT`));
