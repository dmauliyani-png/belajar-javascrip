
console.log("\n_____________________________________________________");
console.log("--- TUGAS 1 PPT ---");
console.log("_____________________________________________________");
console.log(`Buatlah sambungan program menggunakan : 
 a. then catch 
 b. try catch 
untuk mengecek hari kerja dari kode Asynchronous, 
kemudian jelaskan penggunaan then catch dan try catch 
dengan memberikan komentar di bawahnya !\n`);

// promise dari soal
const cekHariKerja = (day) => {
  return new Promise((resolve, reject) => {

    setTimeout(() => {
      const dataDay = ['senin','selasa','rabu','kamis','jumat'];
      const cek = dataDay.find((item) => item === day);
       
      if (cek) {                                    // jika ditemukan → resolve
        resolve(cek);
      }
      else {                                        // jika tidak → reject error
        reject(
          new Error("Hari ini bukan hari kerja")
        );
      }
    },1000);
  });
};

console.log("_____________________________________________________");
console.log("\n=== THEN CATCH ===");
cekHariKerja("selasa")                           // THEN → menangkap resolve (berhasil)
.then((result) => {
  console.log("Hari kerja :", result);
})

.catch((error) => {                              // CATCH → menangkap reject (error)
  console.log("Error :", error.message);
});

console.log("_____________________________________________________");
console.log("\n=== TRY CATCH METHOD ===");

async function cekHariAsync(){                   // async function agar bisa memakai await
  try{
    const result = await cekHariKerja("minggu"); // await menunggu Promise selesai
    console.log("Hari kerja :", result);
  }
    catch(error){                                // menangkap error reject
    console.log("Error :", error.message);
  }
}
cekHariAsync();                                  // menjalankan function async


console.log("\n_____________________________________________________");
console.log("--- TUGAS 2 PPT ---");
console.log("_____________________________________________________");
console.log(`Buatlah program menggunakan callback function untuk melanjutkan 
dan menampilkan semua bulan menggunakan method map ! \n`);

const months = ["Januari","Februari","Maret","April","Mei","Juni",
"Juli","Agustus","September","Oktober","November","Desember"];

function AllMonths(callback){                // function utama menggunakan callback

  if(typeof callback === "function"){           // cek apakah callback adalah function
    callback(months);
  } else{
    console.log("Callback bukan function");
  }
}

function tampilkanBulan(dataBulan){             // callback function menggunakan method map
  dataBulan.map((bulan,index)=>{
  console.log(`${index+1}.${bulan}`);
  });
}

AllMonths(tampilkanBulan);                   // memanggil function utama





