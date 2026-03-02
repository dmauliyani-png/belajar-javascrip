//===========================================================
// Contoh 1
//===========================================================
const SayurHijau = (vegetables) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const datavegetables = ['sawi','selada','salam',
    'pakcoy','labusiam','bayam','kangkung','genjer'];
      const cek = datavegetables.find((item) => 
        item.toLowerCase() === vegetables.toLowerCase());

      if (cek) {                                    
        resolve(cek);
      }
      else {                                       
        reject(
        new Error(`${vegetables} bukan sayur hijau`)
        );
      }
    },10000);
  });
};
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

SayurHijau('kangkuNG')                           
.then((result) => {
  console.log(result,"adalah sayuran hijau");
})

.catch((error) => {                              
  console.log(error.message);
});

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
async function SayurHijauAsync(){                   
  try{
    const result = await SayurHijau("Sawi");        
    console.log(result," itu sayuran hijau");
  }
    catch(error){                                
    console.log(error.message);
  }
}
SayurHijauAsync();   


//===========================================================
// Contoh 2
//===========================================================
const KehadiranSiswa = (bolos) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      
      if (bolos > 4) {                                    
        resolve('BUKAN PESERTA TO');
      }
      else {                                        
        reject(
        new Error('PESERTA TO')
        );
      }
    },3000);
  });
};
//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
KehadiranSiswa(2)                           
.then((result) => {
  console.log(result);
})

.catch((error) => {                              
  console.log(error.message);
});

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
async function KehadiranSiswaAsync(){                   
  try{
    const result = await KehadiranSiswa(3);        
    console.log(result);
  }
    catch(error){                                
    console.log(error.message);
  }
}
KehadiranSiswaAsync();   
