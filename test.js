
let soLuongPhanTu = Math.floor(Math.random() * (20 - 10 + 1)) + 10;

let mang = [];
for (let i = 0; i < soLuongPhanTu; i++) {
  let soNgauNhien = Math.floor(Math.random() * 100) + 1; // 1 -> 100
  mang.push(soNgauNhien);
}

console.log('Mảng vừa tạo:', mang);

let tongLe = 0;
let tongChan = 0;

for (let i = 0; i < mang.length; i++) {
  if (mang[i] % 2 === 0) {
    tongChan += mang[i];
  } else {
    tongLe += mang[i];
  }
}

alert(`Mảng: ${mang.join(', ')}\nTổng số lẻ: ${tongLe}`);
alert(`Tổng số chẵn: ${tongChan}`);