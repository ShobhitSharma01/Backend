function fetchWithRetry(url, retries) {
  function attemptFetch(retriesCount) {
    return fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("error" + response.status);
        }
        return response.json();
      })
      .catch((error) => {
        if (retriesCount > 0) {
          console.log(`Retrying... attempts left: ${retriesCount}`);
          return attemptFetch(retriesCount - 1);
        } else {
          throw new Error('Failed after retries: ' + error.message);
        }
      });
    }
  return attemptFetch(retries); 
}
fetchWithRetry("https://fakestoreapi.com/products", 3)
  .then((data) => {
    console.log("Fetched data:", data);
  })
  .catch((error) => {
    console.log("Final error:", error.message);
  });

