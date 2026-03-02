console.log("\nLATIHAN # 1 PPT\n");
console.log("Inputkan sebuah String, kemudian urutkan terbalik String tersebut. Outputkan hasilnya ! \n");

// BENTUK 1
let text = (" Dina Mauliyani Qoriah")
let reversetext = text.split("").reverse().join("");
console.log(reversetext);

// BENTUK 2
let number = [1, 2, 3, 4, 5];
let value = number.reverse().join(", ");
console.log(value);


console.log("_________________________________________________________________________");
console.log("\nLATIHAN # 2 PPT\n");
console.log("Terdapat variabel x dan y, masing-masing memiliki nilai tertentu. Buat algoritma menentukan manakah di antara x dan y yang memiliki nilai terbesar ! \n");

// BENTUK 1
let x = 8;
let y = 5;

if (x > y) {
  console.log("x adalah nilai terbesar");
} else if (y > x) {
  console.log("y adalah nilai terbesar");
} else {
  console.log("x dan y sama besar");
}

// BENTUK 2
let a = 8 + 6;
let b = 3 * 5 - 3;

if (a > b) {
  console.log("a adalah nilai terbesar");
} else if (b > a) {
  console.log("b adalah nilai terbesar");
} else {
  console.log("a dan b sama besar");
}

// BENTUK 3
let c = 8 %2;
let d = 10 %3;

if (c > d) {
  console.log("c adalah nilai terbesar");
} else if (d > c) {
  console.log("d adalah nilai terbesar");
} else {
  console.log("c dan d sama besar");
}



console.log("_________________________________________________________________________");
console.log("\nLATIHAN # 3 PPT\n");
console.log("Terdapat variable x, buat algoritma untuk menentukan apakah x bilangan ganjil atau genap ! \n");


let g = 57;

if (g % 2 === 0) {
  console.log("g adalah bilangan genap");
} else {
  console.log("g adalah bilangan ganjil");
}


//loop atau pengulangan
console.log("_________________________________________________________________________");
console.log("\n --- LOOPING ---\n");

//   1. for
console.log("\n 1. FOR \n");
let numbers = [1, 2, 3, 4, 5];
let n = numbers.length;
for(let i=0; i<n ;i++){
    console.log ('index ke:', i);
    console.log(numbers[i]);
}
//   2. while
console.log("\n 2. WHILE \n");
let num = [6, 5, 9, 7, 3];
let j = num.length;
let k = 0;
while (k < j) {
    console.log ('index ke:', k);
    console.log(num[k]), k++ 
}

//    3. do while

// CONTOH 1
console.log("\n 3. DO WHILE \n");
let digit = [11, 32, 43, 24, 65, 2, 6, 8, 9, 13, 71, 33, 47, 39];
let l = digit.length;
let m = 2;
do {
   console.log('Perulangan ke :', m);
   console.log(digit[m]);
   m++;
} while (m < l);

m = 2;
do { 
   if (digit[m] % 3 == 0) {
      console.log('index:', m, 'nilai:', digit[m]);
   }
   m++;
} while (m < l);


console.log("_________________________________________________________________________");
console.log("\n --- TUGAS ---\n");

//  Buat satu function untuk menentukan bilangan positif dari kumpulan angka dalam array
//  1. menggunakan for/while
//  2. parameter berupa array of number [1,2,3,4,5,6,7,8,9,10]
//  3. output array number bilangan genap [2,4,6,8,10]

//  COBAAN 1
let deret= [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let o = deret.length;
for(let p=0 ; p< o; p++){
    if (deret[p] % 2 == 0)
    console.log ('Angka Genap:', deret[p]);
}
console.log("_________________________________________________________________________");

// COBAAN LAGI

// let arr= [11, 22, 33, 44, 55, 66, 77, 88, 99, 111];
// function BilanganGenap (arr){
//   let genap = [];
//   for(let i=0; i<arr.length;i++){
//     if (arr[i]%2 === 0)
//     genap.push(arr[i]);
//   }
//     return genap;
// }
// console.log('Bilangan Genap:', BilanganGenap (arr));
     
// let arr= [11, 22, 33, 44, 55, 66, 77, 88, 99, 111];
// function BilanganGenap (arr){
//   let genap = [];
//   for(let i=0; i<arr.length;i++){
//     if (arr[i]%2 === 0)
//     genap.push(arr[i]);
//   }
//     return genap;
// }
// for(let i=0; i<hasil.length; i++){
//   console.log("Bilangan genap ke:", hasil[i]);
// }



// let num = [21, 26, 33, 58, 69, 77, 81, 90];

// if (num % 2 === 0) {
//   console.log("g adalah bilangan genap");
// } else {
//   console.log("g adalah bilangan ganjil");
// }



console.log("_________________________________________________________________________");
console.log("--- PR FOR IN ---\n");

// FOR IN 
//Digunakan untuk mengambil key pada object dan index/value di array
console.log("  CONTOH SATU \n");
let angka = [10, 20, 30];
  for (let r in angka) 
    {     
    console.log(r);                                   // di sini yang kita panggil hanya index nya saja
    console.log('nilai:', angka[r]);                  // di sini yang kita panggil hanya nilai nya saja
    console.log('index:', (r), 'nilai:', angka[r]);   // di sini yang kita panggil index dan nilainya  
    }

console.log("\n  CONTOH DUA \n");
    let saya = {
    Name: "Dina",
    Age: 28
};

  for (let me in saya) {
    console.log(me);
    console.log(me, saya[me]);
}



console.log("\n--- PR FOR OF ---\n");
// FOR OF 
//Digunakan untuk mengambil value secara langsung

for (let r of angka) {
    console.log(r);
}



