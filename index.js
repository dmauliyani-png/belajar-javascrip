/* TIPE DATA PRIMITIF
Tipe data yang disimpan sebagai nilai, tidak bisa diubah langsung*/
console.log('\n ------------------ CONTOH DATA PRIMITIF (DASAR) -------------------');

/*  1. string
String adalah tipe data yang 
menampilkan karakter (huruf, angka, simbol) 
dengan ciri-ciri diapit dengan tanda petik
-- const 
const digunakan untuk mendeklarasikan 
atau menyimpan nilai data tetap, mencegah perubahan data,
membuat kode lebih aman & rapi
-- let adalah variabel yang nilainya BISA DIUBAH*/

console.log('\n~~~ 1. String ~~~\n');
const name = 'Dina';
const NAME = 'Afid';

console.log('name saya :', name);
console.log('name kakak saya :', NAME);
console.log('___________________________________________________________________\n');

/*   2. number
Tipe data berupa angka yang penulisannya 
tidak membutuhkan tanda petik, desimal menggunakan titik*/
console.log('~~~ 2. Number ~~~\n');

const age = 28;
const IQ = 144.4;

console.log('umur Dina adalah :', age);
console.log('nilai IQ Dina:', IQ);
console.log('___________________________________________________________________\n');

/*    3. boolean
Digunakan untuk keputusan benar salah, just it*/
console.log('~~~ 3. Bollean ~~~\n');

const isSingle = false;
const isPossible = true;
console.log('apakah Budi single ?' , isSingle); 
console.log('apakah Dina single ?' , isPossible);
console.log('___________________________________________________________________\n');

//    4. undefine
let a = undefined;

//    5. null
let b = null;

/* TIPE DATA NON-PRIMITIF
tipe data yang menyimpan referensi (alamat memori),
bisa menyimpan banyak nilai, mutable (isinya bisa diubah)*/

console.log('\n-------------------- CONTOH DATA NON-PRIMITIF ---------------------\n');

//    1. object
//Untuk menyimpan data dalam bentuk berpasangan (key : value) (data aja ada pasangannya masa aku nggak -_-)
console.log('~~~ 1. Object ~~~\n')

let people = {name: 'Dina', age: '28',};
console.log('Manusia paling beruntung itu namanya :', people);
console.log('name :', people.name);
console.log(`Manusia paling beruntung itu namanya ${people.name} umur ${people.age}`);
console.log('___________________________________________________________________\n');

//    2. array
//Untuk menyimpan kumpulan data berurutan
console.log('~~~ 2. Array ~~~\n')

let animals = ['kuda', 'kucing', 'kura-kura', 'burung'];

console.log('animals :', animals);
console.log('hewan ke 3 :', animals[2]);
console.log('___________________________________________________________________\n');

//    3. function
//Untuk menyimpan blok kode yang bisa dipanggil ulang

console.log('~~~ 3. Function ~~~\n');

function luasPersegi(sisi) {
    let luas = sisi * sisi;
    return luas;
}
console.log('jika sisi adalah 4 maka luas persegi adalah :', luasPersegi(4));

function luasPersegiPanjang(panjang, lebar){
    let luas = panjang * lebar;
    return luas;
}
console.log('jika panjang 4 dan lebar 3 maka luas persegi panjang adalah :',
     luasPersegiPanjang(4,3));

function luasLingkaran(r){
    let luas = r * r * 22/7;
    return luas;
}

console.log('jika r adalah 14 maka luas lingkaran adalah :', luasLingkaran(14));

//    if else
function luasLingkaran(r) {
    let phi = 0; 
    if (r %7 ===0) { //modulus menggunakan tanda %, artinya sisa hasil pembagian
        phi = 22/7;
    } else {
        phi = 3.14;
    }
    let luas = r * r * phi;
    return luas;
}
console.log('luas lingkaran =' , luasLingkaran(26));
console.log('___________________________________________________________________\n');
console.log('-------------------- OPERATOR-OPERATOR LOGIKA ---------------------\n');
console.log('~~~ 1. Operator Aritmatika ~~~\n')
console.log('Kali *, Bagi /, Tambah +, Kurang -, Modulus (Sisa Pembagian) %, Pangkat **\n');
console.log('___________________________________________________________________\n');
console.log('~~~ 2. Operator Assignment / Penugasan ~~~\n')

let x = 2;
x += 6 ;   
x /= 2; 
x *= 3;
console.log('Jika x adalah 2, y adalah [(x+6):2]*3 , maka y =', +x); // 8
console.log('___________________________________________________________________\n');

console.log('~~~ 3. Operator Comparison / Perbandingan ~~~ \n  ')
// ==	sama 
// ===	sama & tipe sama
// !=	tidak sama
// !==	tidak sama & tipe beda
// >	lebih besar
// <	lebih kecil
// >=	lebih besar sama dengan
// <=	lebih kecil sama dengan

let tinggi = 170 ;
let hasil = tinggi >=165 ? "Cocok" : "Pertimbangkan";

console.log('Orang itu tingginya 170 cm, maka',hasil); 

let tinggiOrang = [170, 168, 155];

tinggiOrang.forEach(tinggi => {
  let hasil = tinggi <= 165 ? "Perimbangkan" : "Cocok";
  console.log(`Orang itu tingginya ${tinggi} cm, maka ${hasil}`);
});

console.log('___________________________________________________________________\n');

console.log('# PR. Pelajari cara deklarasi FUNCTION, SWITCH CASE, dan TERNARY ! #\n');

console.log('--- 2. SWITCH CASE ---\n')
/*Digunakan untuk memilih satu aksi dari banyak kemungkinan nilai, 
cirinya ada kata case untuk bemberikan pilihan, dan di tutp break 
untuk mebatasi perintah dari case tersebut, kemudian ada default 
untuk memberikan opsi terakhir yangtidak masuk cse manapun*/

// 1. 
console.log('CONTOH 1');
let nilai = 105;
let bobot;
switch (true) {
  case nilai > 100:
   bobot = "Tidak terdefinisi";
    break;
  case nilai >= 85:
    bobot = "A";
    break;
  case nilai >= 75:
    bobot = "B";
    break;
  case nilai >= 65:
    bobot = "C";
    break;
  default:
    bobot = "D";
}
console.log(`Nilai siswa ${nilai}, bobotnya ${bobot}`);

// 2.
console.log('\nCONTOH 2');
let nilaiUjian = [69, 78, 55, 98, 78];
let penilaian = nilaiUjian.map(n => {
  let huruf;
  let keterangan;
  switch (true) {
    case n >= 85:
      huruf = "A";
      break;
    case n >= 75:
      huruf = "B";
      break;
    case n >= 65:
      huruf = "C";
      break;
    default:
      huruf = "D";
  }

  keterangan = n >= 78 ? "LULUS" : "TIDAK LULUS";

  return {
    Angka: n,
    Huruf: huruf,
    Keterangan: keterangan
  };
});

console.table(penilaian);

// 3.
console.log('\nCONTOH 3')
penilaian.forEach(item => {
  console.log(
    `Nilai: ${item.Angka}, Bobot: ${item.Huruf}, Status: ${item.Keterangan}`
  );
});

console.log('___________________________________________________________________\n');

console.log('--- 3. TERNARY ---\n')
/*Ternary adalah salah satu operator yang lebig singkat dari if-else,
fungsinya untuk membuat keputusan (kondisi)
secara singkat, menghasilkan nilai langsung*/

//  1.
console.log('CONTOH 1')
let skor = 99 ;
let kesimpulan = skor >= 50 ? "Lanjut" : "Tidak Lanjut";
console.log('Jika skor anak tersebut 99 maka', kesimpulan);

// 2. 
console.log('\nCONTOH 2')
let nilaiSiswa = [85, 77, 60, 90, 72, 40];
let data = nilaiSiswa.map(nilai => ({
 Nilai: nilai,
 Bobot : 
    nilai >= 85 ? "A" :
    nilai >= 75 ? "B" :
    nilai >= 65 ? "C" :    "D",
Status : nilai >= 78 ? "LULUS":"TIDAK LULUS"
}));

console.log('Data : ',data)
console.table(data);

// 3.
console.log('\nCONTOH 3')
data.forEach(item => {
  console.log(
    `Nilai: ${item.Nilai}, Bobot: ${item.Bobot}, Status: ${item.Status}`
  );
});

console.log('___________________________________________________________________\n');

 let kriteria = {
  agama: 'islam',
  hobi: 'musik',
  tinggi: 175,
  setia: true,
  rapi: true,
  disiplin: true,
  bertanggungjawab: true,
  penyayang: true,
  softspoken: true,
  single: true,
  patriarki: false,
  merokok: false,
 };
function isMenantuIdaman (agama, hobi, tinggi, setia){
    if (
      agama == 'islam'&&
      hobi == 'musik'&&
      tinggi >=160 &&
      setia == true  
    ){
      return 'Menantu Idaman Emak';
      } else {
        return 'red flag';
      }
  }
console.log (
  isMenantuIdaman (
    kriteria.agama,
    kriteria.hobi,
    kriteria.tinggi,
    kriteria.setia,
  ),
);





/**
let str = 'ball';
let isTrue  = str == 'ball',

console.log('nilai isTrue : ', isTrue);*/

/**
let hasil = nilaiSiswa.map(nilai =>
  Nilai ${nilai} → Bobot ${
    nilai >= 85 ? "A" :
    nilai >= 75 ? "B" :
    nilai >= 65 ? "C" : "D"
  }, Status ${nilai >= 78 ? "LULUS" : "TIDAK LULUS"}
);

console.log(hasil);*/


// //OR ||
//  if (a == 12 || a > 15) {
//     isEqual = true;
//  }else {
//     isEqual = false;
//  }

//  //AND &&
//  if (a == 15 && a > 30 ){
//     isEqual = true;
//  } else {
//     isEqual = false;
//  }

//  console.log('nilai isEqual:', isEqual);

