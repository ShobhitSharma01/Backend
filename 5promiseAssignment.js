function  fetchWithTimeout(url,timeout){
     return new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>{
            reject(new error("requested time out"))
        },timeout);
        fetch(url).then((response)=>{
            clearTimeout(timer);
            if(!response.ok){
                throw new Error(`error:${response.status}`)
            }
            return response.json();
        })
        .then(data=>resolve(data))
        .catch(error=>{
            clearTimeout(timer);
            reject(error);
        })
     })
}
fetchWithTimeout("https://jsonplaceholder.typicode.com/posts", 2000)
  .then(data => console.log("Fetched data:", data))
  .catch(error => console.error("Error:", error.message));

