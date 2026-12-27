function laSoHoanHao(so) {
  if (so < 2) return false;

  let tong = 0;
  for (let uoc = 1; uoc < so; uoc++) {
    if (so % uoc === 0) {
      tong += uoc;
    }
  }
  return tong === so;
}

function timSoHoanHao(n) {
  let danhSach = [];
  for (let so = 1; so <= n; so++) {
    if (laSoHoanHao(so)) {
      danhSach.push(so);
    }
  }
  return danhSach;
}

function bai1c() {
  let n = parseInt(document.getElementById("txtN").value);
  let oKetQua = document.getElementById("txtKetQua");

  if (isNaN(n) || n < 1) {
    oKetQua.value = "n không hợp lệ";
    return;
  }

  let danhSach = timSoHoanHao(n);
  oKetQua.value = danhSach.length > 0 ? danhSach.join(" ") : "Không có số hoàn hảo nào";
}