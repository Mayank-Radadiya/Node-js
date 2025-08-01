const http = require("http");
const fs = require("fs");
var myurl = require("url"); 
// npm i url
// here req.url and myurl both are from different modules.req.url is part of createServer.


const httpReqHandle = (req, res) => {
  if (req.url === "/favicon.ico") return res.end();
  // Stop req from browser favicon...
  const log = `ew req. time: ${Date.now()}: Req.type: ${req.method}${req.url} n\n`;

  const urlvalue = myurl.parse(req.url,true)
  console.log(urlvalue);


  fs.appendFile("loginfo.txt", log, (err, data) => {
   

    switch (urlvalue.pathname) {
      case "/":
        res.end("Home Page");
        break;
      case "/about":
        const userName = urlvalue.query.user;
        res.end(` About : ${userName}`);
        break;
      case "/contact":
        res.end("Contact Page");
        break;
      case "/search":
        const searchQuery = urlvalue.query.s
        res.end(`Your search ${searchQuery}`);
        break;
      default:
        res.end("404 Page");
    }
  });
}
// Create an HTTP server
const server = http.createServer(httpReqHandle);

// Start the server on port 3000
server.listen(8000, () => {
  console.log("Server is running");
});
