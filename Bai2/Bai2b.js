function demKyTu(chuoi) {
  let ketQua = { thuong: 0, hoa: 0, so: 0, trang: 0 };

  for (let i = 0; i < chuoi.length; i++) {
    let kyTu = chuoi[i];

    if (kyTu >= "a" && kyTu <= "z") {
      ketQua.thuong++;
    } else if (kyTu >= "A" && kyTu <= "Z") {
      ketQua.hoa++;
    } else if (kyTu >= "0" && kyTu <= "9") {
      ketQua.so++;
    } else if (kyTu === " ") {
      ketQua.trang++;
    }
  }

  return ketQua;
}

function bai2b() {
  let chuoi = document.getElementById("txtChuoi").value;
  let kq = demKyTu(chuoi);

  document.getElementById("txtKetQua").value =
    "Chữ thường: " + kq.thuong + "\n" +
    "Chữ hoa: " + kq.hoa + "\n" +
    "Chữ số: " + kq.so + "\n" +
    "Khoảng trắng: " + kq.trang;
}