function fetchAllWithErrors(urls) {
  return Promise.all(
    urls.map((url) => {
      return fetch(url).then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
      });
    })
  );
}
