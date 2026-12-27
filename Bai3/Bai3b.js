function kiemTraMatKhau(matKhau) {
  let coHoa = false;
  let coThuong = false;
  let coSo = false;

  for (let i = 0; i < matKhau.length; i++) {
    let kyTu = matKhau[i];

    if (kyTu >= "A" && kyTu <= "Z") {
      coHoa = true;
    } else if (kyTu >= "a" && kyTu <= "z") {
      coThuong = true;
    } else if (kyTu >= "0" && kyTu <= "9") {
      coSo = true;
    }
  }

  return matKhau.length >= 8 && coHoa && coThuong && coSo;
}

function bai3b() {
  let matKhau = document.getElementById("txtMatKhau").value;
  let theP = document.getElementById("pKetQua");

  if (kiemTraMatKhau(matKhau)) {
    theP.textContent = "Mật khẩu hợp lệ";
  } else {
    theP.textContent = "Mật khẩu không hợp lệ";
  }
}