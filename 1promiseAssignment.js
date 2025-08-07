console.log("Program started");

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => reject("promise rejected"), 2000);
  setTimeout(() => resolve("promise resolved"), 3000); 
});

console.log("Program in progress");
console.log("Pending promise:", myPromise);

myPromise
  .then((result) => {
    console.log("Program complete");
  })
  .catch((err) => {
    console.log("Program failure");
  });


  