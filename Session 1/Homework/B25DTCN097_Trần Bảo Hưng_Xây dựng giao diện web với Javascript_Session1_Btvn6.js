let bookname = prompt("Nhập vào tên sách: ");
let numbook = parseInt(prompt("Nhập số thứ tự của sách: "));
let truename = bookname.trim().toUpperCase();
let bookcode = "FOXES-" + truename + "-" + numbook;
document.write("<p>Tên sách gốc: " + bookname + "</p>");
document.write("<p>Mã sách sau chuẩn hóa: " + bookcode + "</p>");