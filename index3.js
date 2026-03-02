// const data = fetch('https://jsonplaceholder.typicode.com/posts/1')
//   .then((res) => {
//     if (!res.ok) throw new Error('Request failed: ' + res.status);
//     return res.json();
//   })
//   .then((data) => {
//     console.log('Data:', data);
//   })
//   .catch((err) => {
//     console.error('Error:', err);
//   });

const data = async () => {
  try {
    const res = await fetch(
      'https://cdn.cookielaw.org/consent/23223fbb-5c84-48df-836d-0a83fb7b2c03/056dea08-6012-4d46-841d-b537cc2cb2cc/en.json',
    );

    // handle kalau status bukan 200-299
    if (!res.ok) {
      throw new Error('Request failed: ' + res.status);
    }

    const data = await res.json();
    console.log('Data:', data);

    return data;
  } catch (err) {
    console.error('Error:', err);
    return null;
  }
};

// const data = fetch(
//   'https://cdn.cookielaw.org/consent/23223fbb-5c84-48df-836d-0a83fb7b2c03/056dea08-6012-4d46-841d-b537cc2cb2cc/en.json',
// );
console.log(data());