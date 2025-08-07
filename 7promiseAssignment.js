function fetchWithRace(urls, timeout) {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error('Timeout: No request completed in time.'));
    }, timeout);
    let hasResolved = false;

    urls.forEach(url => {
      fetch(url)
        .then(response => {
          if (!response.ok) throw new Error(`Failed: ${url}`);
          if (!hasResolved) {
            hasResolved = true;
            clearTimeout(timeoutId);
            resolve(response);
          }
        })
        .catch(() => {
        });
    });
  });
}


const urls = [
  'https://jsonplaceholder.typicode.com/posts/1',
  'https://jsonplaceholder.typicode.com/posts/2',
];
fetchWithRace(urls, 3000)
  .then(response => response.json())
  .then(data => console.log('response:', data))
  .catch(err => console.error('Error:', err.message));
