function bai2a() {
  let chuoi = document.getElementById("txtChuoi").value;

  let demThuong = 0;
  let demHoa = 0;
  let demSo = 0;
  let demTrang = 0;

  for (let i = 0; i < chuoi.length; i++) {
    let kyTu = chuoi[i];

    if (kyTu >= "a" && kyTu <= "z") {
      demThuong++;
    } else if (kyTu >= "A" && kyTu <= "Z") {
      demHoa++;
    } else if (kyTu >= "0" && kyTu <= "9") {
      demSo++;
    } else if (kyTu === " ") {
      demTrang++;
    }
  }

  document.getElementById("txtKetQua").value =
    "Chữ thường: " + demThuong + "\n" +
    "Chữ hoa: " + demHoa + "\n" +
    "Chữ số: " + demSo + "\n" +
    "Khoảng trắng: " + demTrang;
}