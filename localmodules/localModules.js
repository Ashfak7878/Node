// function sayHello(){
//     console.log("hello Nodejs"); 
// }
// module.exports = sayHello


const fs = require("fs");

function sayHello() {
  fs.writeFile("hello.txt", "hello Nodejs", (err) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("File created & content written");
  });
}

module.exports = sayHello;


// const fs = require("fas");

// function sayHello() {
//   fs.appendFile("hello.txt", "\ashfak", (err) => {
//     if (err) {
//       console.error(err);
//       return;
//     }
//     console.log("Content appended");
//   });
// }

// module.exports = sayHello;

// const fs = require("f");

// function sayHello() {
//   fs.mkdir("logs", { recursive: true }, (err) => {
//     if (err) {
//       console.error(err);
//       return;
//     }

//     fs.writeFile("logs/hello.txt", "hello Nodejs", (err) => {
//       if (err) {
//         console.error(err);
//         return;
//       }
//       console.log("Folder & file created");
//     });
//   });
// }

// module.exports = sayHello;