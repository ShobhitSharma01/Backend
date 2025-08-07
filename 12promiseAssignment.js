const fetch = require("node-fetch"); // For Node.js (remove if in browser)

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithExponentialBackoff(url, maxRetries) {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed with status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      if (i === maxRetries) {
        throw new Error("All retries failed: " + error.message);
      }
      const delay = 2 ** i * 100;
      console.log(`Retry ${i + 1}: waiting ${delay}ms for ${url}`);
      await wait(delay);
    }
  }
}

async function batchFetch(urls, batchSize) {
  const results = [];

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(url =>
        fetchWithExponentialBackoff(url, 3)
          .catch(err => ({ error: err.message }))
      )
    );
    results.push(...batchResults);
  }

  return results;
}

const urls = [
  'https://jsonplaceholder.typicode.com/posts/1',
  'https://jsonplaceholder.typicode.com/posts/2',
  'https://jsonplaceholder.typicode.com/posts/3',
  'https://jsonplaceholder.typicode.com/posts/4',
  'https://jsonplaceholder.typicode.com/posts/5'
];


batchFetch(urls, 2)
  .then(data => {
    console.log("All batches completed:");
    console.log(data);
  })
  .catch(err => {
    console.error("Error:", err.message);
  });
