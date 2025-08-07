console.log("Program started");

const helloPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve({ data: "Hello, friend!", error: null });
  }, 5000);
});

console.log("Promise pending:", helloPromise);
console.log("Program in progress...");

helloPromise
  .then((result) => {
    console.log("Promise resolved:", result);

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("First promise chain complete!");
      }, 2000); 
    });
  })
  .then((result2) => {
    console.log(result2);
  });
  helloPromise.then((result2)=>{
    console.log("Second promise chain complete!,",result2);
     return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("second chain complete")
        },10000);
     })
  }).then((result2)=>{
    console.log(result2);
  })
  
  


