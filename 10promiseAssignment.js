const { response } = require("express");

 async function fetchSequentially(urls){
   const result=[];
   for(const url of urls){
    try{
        const response= await fetch(url);
        if(!response.ok){
            throw new Error(`failed  to fetch  ${url} (status ${response.status})`)
        }
        const data= await response .json();
        result.push (data);
    }
    catch(error){
        throw new Error(`Error fetching ${url} (status: ${error.message})`)
    }
   }
   return result;
}


const urls = [
  'https://jsonplaceholder.typicode.com/posts/1',
  'https://jsonplaceholder.typicode.com/posts/2',
  'https://jsonplaceholder.typicode.com/posts/3'
];

fetchSequentially(urls)
  .then(results => {
    console.log("All results fetched sequentially:");
    console.log(results);
  })
  .catch(err => {
    console.error("Error:", err.message);
  });
