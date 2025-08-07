// console.log("Program Started");

// const firstPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Step 1 completed");
//   }, 2000);
// });

// console.log("Program in progress...");
// console.log("Pending promise:", firstPromise);

// firstPromise
//   .then((result1) => {
//     console.log(result1); 

//     return new Promise((resolve) => {
//       setTimeout(() => {
//         resolve("Step 2 completed");
//       }, 3000);
//     });
//   })
//   .then((result2) => {
//     console.log(result2);
//   });

console.log("program started");

const firstPromise= new Promise((resolve,rejected)=>{
 setTimeout(()=> {resolve("step 1 completed")},2000)
});

console.log("program in progress");

console.log("program pending",firstPromise);

firstPromise
.then((result1)=>{
    console.log(result1);
});

return new Promise((resolve)=>{
    setTimeout(()=>
    {
        resolve("step 2 completed");
    },3000);
}).then((result2)=>{
    console.log(result2)

})