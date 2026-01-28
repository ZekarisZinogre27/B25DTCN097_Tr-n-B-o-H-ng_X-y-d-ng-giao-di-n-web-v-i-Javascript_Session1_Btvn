/* 

Nhập và suất
I: Nhập
 + dùng prompt : mặc định là string nếu nhập, nếu không nhập giá trị sẽ là null
II: Xuất
    + alert ()
    + console.log()
    + document.write()
III: Chuyển đổi kiểu dữ liệu
1. string->number
    + dùng Number
    + dùng toán tử +
    + parseInt : chuyển sang số nguyên (nhập 5.1 vẫn lấy 5)
    + parseFloat: chuyển sang số thập phân
*/

let number1 = Number(prompt("Mời nhập số thứ 1"));//string
let number2 = +prompt("Mời nhập số thứ 2");//string
let total = number1 + number2;
console.log("total", total);
let a = prompt("mời nhập số a");
let b = prompt("mời nhập số b");
let c = a + b;
console.log("giá trị c", c);

let fullName = prompt("Mời nhập tên");
console.log("fullname", fullName);
document.write(" xin chào :", fullName);