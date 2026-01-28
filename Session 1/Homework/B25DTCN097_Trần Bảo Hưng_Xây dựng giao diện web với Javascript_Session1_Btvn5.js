let bookname = prompt("Nhập vào tên quyển sách: ");
let bookyear = prompt("Nhập năm xuất bản sách: ");
bookyear = parseInt(bookyear);
let currentyear = new Date().getFullYear();
let bookage = currentyear - bookyear;
document.write("<p>Tên gốc: " + bookname + "</p>");
document.write("<p>Năm xuất bản: " + bookyear + "</p>");
document.write("<p>Tuổi của sách: " + bookage + " năm</p>");