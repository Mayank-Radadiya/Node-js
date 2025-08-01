const File = require("fs");

File.writeFileSync("newFile.txt", "Async File Created");//Blocking req..

File.writeFile("newFile3.txt", "Hi new File Created", (err) => {}); 
// non Bloking req. Best peactice to use Non Blockig function...



File.appendFileSync("newFile3.txt" , `\nAppendFile Called`);


File.appendFile("newFile2.txt" , `\nAppendFile Called`, (err) => {})


const value = File.readFileSync("./file.txt" , "utf8") // blocking function
console.log(value);


//Non Blocking function
File.readFile("./file.txt", "utf8", (err, data) => {
    if(err){
        console.log(err);
    }else{
        console.log(data);
    }
});