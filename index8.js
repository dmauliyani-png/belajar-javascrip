let diskon = 0;
let pajak = 0;
function DinaFood (harga, voucher, jarak, ppn){
if (voucher === 'FAZZFOOD50' && harga >= 50000){
    diskon = harga * 0.5;
    if (diskon > 50000) diskon = 50000;
}

if (voucher === 'DITRAKTIR60' && harga >= 25000){
    diskon = harga * 0.6;
    if (diskon > 30000) diskon = 30000;
}

if (jarak <= 2) {
    ongkir = 5000;
} else {ongkir = 5000 + ((jarak - 2) * 3000);
}

if (ppn === true) {
    pajak = harga * 0.05;
//} else {pajak = 0;
}

let total = harga + ongkir + pajak - diskon;
console.log('Harga Normal =', harga);
console.log('Diskon = ', diskon);
console.log('Ongkir = ', ongkir);
console.log('Pajak = ', pajak);
console.log('TOTAL = ',total);
}
DinaFood (95000, 'DITRAKTIR60', 10, false);
