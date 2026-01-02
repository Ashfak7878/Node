// const url = require('url')

// const result = url.parse("https://www.mongodb.com/" ,true)
// console.log(result.hostname);
// console.log(result.pathname);
// console.log(result.protocol);
// console.log(result);

const myUrl = new URL("https://www.mongodb.com/")
console.log(myUrl.hostname);
console.log(myUrl.search);
console.log(myUrl.searchParams);




