async function conditionalChaining(initialUrl, secondaryUrl1, secondaryUrl2) {
  try {
    const initialResponse = await fetch(initialUrl);
    if (!initialResponse.ok) {
      throw new Error(`Error fetching initial URL: ${initialUrl}`);
    }

    const initialData = await initialResponse.json();
    const condition = initialData.userId % 2 === 0;
    const selectedUrl = condition ? secondaryUrl1 : secondaryUrl2;
    const secondaryResponse = await fetch(selectedUrl);
    if (!secondaryResponse.ok) {
      throw new Error(`Error fetching secondary URL: ${selectedUrl}`);
    }

    const secondaryData = await secondaryResponse.json();
    return secondaryData;

  } catch (error) {
    throw new Error(`conditionalChaining failed: ${error.message}`);
  }
}

const initialUrl = 'https://jsonplaceholder.typicode.com/posts/1';
const secondaryUrl1 = 'https://jsonplaceholder.typicode.com/comments/1'; 
const secondaryUrl2 = 'https://jsonplaceholder.typicode.com/comments/2';

conditionalChaining(initialUrl, secondaryUrl1, secondaryUrl2)
  .then(data => console.log("result:", data))
  .catch(err => console.error("Error:", err.message));
