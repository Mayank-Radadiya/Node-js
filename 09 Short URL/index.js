import express from 'express';
import { DBconnection } from './DB/url.db.js';
import { route } from './router/url.router.js';
import path from "path"


const app = express();
const PORT = 3000

DBconnection()


app.set('view engine', "ejs")
app.set("views" , path.resolve("./views"))

app.use(express.json())
app.get("/" , (req ,res) => {
    res.render("home")
})//http://localhost:3000


app.use("/url" , route)



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

