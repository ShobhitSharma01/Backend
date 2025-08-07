function fetchAnyWithErrors(urls) {
  return new Promise((resolve, reject) => {
    const errors = [];
    let failedCount = 0;

    urls.forEach(url => {
      fetch(url)
        .then(response => {
          if (!response.ok) {
            throw new Error(`Response not OK: ${url} (Status ${response.status})`);
          }
          resolve(response);
        })
        .catch(err => {
          errors.push(`${url}. ${err.message}`);
          failedCount++;

          if (failedCount === urls.length) {
            reject(new Error("All fetches failed:\n" + errors.join('\n')));
          }
        });
    });
  });
}
const urls = [
  'https://invalid-url.com',                             // invalid
  'https://jsonplaceholder.typicode.com/invalid-endpoint', // 404
  'https://jsonplaceholder.typicode.com/posts/1'          // valid ✅
];

fetchAnyWithErrors(urls)
  .then(response => response.json())
  .then(data => console.log("Success:", data))
  .catch(err => console.error("Error:\n" + err.message));
