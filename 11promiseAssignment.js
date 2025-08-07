async function batchFetch(urls, batchSize) {
  const results = [];

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);

    const batchResults = await Promise.all(
      batch.map(async (url) => {
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`Failed to fetch ${url} (status: ${response.status})`);
          }
          return await response.json();
        } catch (error) {
          return { error: error.message, url };
        }
      })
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
