function pesanMakanan(stok) {
  return new Promise(function(resolve, reject) {
    console.log("Mengecek stok makanan...");

    setTimeout(function() {
      if (stok > 0) {
        resolve("Pesanan berhasil diproses 🍔");
      } else {
        reject("Maaf, stok habis 😢");
      }
    }, 3000); // delay 3 detik
  });
}

// Pemanggilan
pesanMakanan(5)
  .then(function(hasil) {
    console.log(hasil);
  })
  .catch(function(error) {
    console.log(error);
  });


  function cekKelulusan(nilai) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      if (nilai >= 75) {
        resolve("Selamat! Kamu LULUS 🎉");
      } else {
        reject("Maaf, Kamu TIDAK LULUS ❌");
      }
    }, 2000); // delay 2 detik
  });
}

// Pemanggilan
cekKelulusan(80)
  .then(function(hasil) {
    console.log(hasil);
  })
  .catch(function(error) {
    console.log(error);
  });