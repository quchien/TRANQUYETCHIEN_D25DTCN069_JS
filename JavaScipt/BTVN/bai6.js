let tenSach = prompt("Nhập tên sách:");
let soThuTu = prompt("Nhập số thứ tự của sách:");

let tenSachGoc = tenSach;
tenSach = tenSach.trim();
tenSach = tenSach.toUpperCase();

let maSach = "LIB- " + tenSach + " - " + soThuTu;

console.log("Tên sách gốc: " + tenSachGoc);
console.log("Mã sách sau chuẩn hóa: " + maSach);
