async function fetchWithFallback(urls) {
  const results = await Promise.all(
    urls.map(async (url) => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Failed with status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        return null;
      }
    })
  );
  const successfulResults = results.filter(result => result !== null);

  if (successfulResults.length === 0) {
    throw new Error("All fetches failed.");
  }

  return successfulResults;
}

const urls = [
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://jsonplaceholder.typicode.com/posts/9999",
  "https://invalid-url.com",
  "https://jsonplaceholder.typicode.com/posts/2"
];

fetchWithFallback(urls)
  .then(data => {
    console.log("Successful results:");
    console.log(data);
  })
  .catch(err => {
    console.error("Error:", err.message);
  });
