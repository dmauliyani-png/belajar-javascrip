/**  Buatlah program menggunakan method fetch untuk 
menampilkan semua name (hanya name nya saja) dari 
REST API dibawah ini
https://jsonplaceholder.typicode.com/users*/


const data = fetch('https://jsonplaceholder.typicode.com/users')
  
.then((res) => {
    if (!res.ok) throw new Error('Request failed : '+ res.status);
    return res.json();
  })
  
.then((data) => {
    console.log (typeof(data));
    data.forEach((user,index) => {
    //console.log(data[2].name);
    if (index % 2 === 0) {
      console.log(user.name);
   }
    });
  })
  .catch((err) => {
    console.error('Error:', err);
  });
