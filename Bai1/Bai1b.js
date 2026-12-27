function bai1b() {
  let n = parseInt(document.getElementById("txtN").value);
  let oKetQua = document.getElementById("txtKetQua");

  if (isNaN(n) || n < 1) {
    oKetQua.value = "n không hợp lệ";
    return;
  }

  let ketQua = "";

  for (let so = 1; so <= n; so++) {
    let tong = 0;

    for (let uoc = 1; uoc < so; uoc++) {
      if (so % uoc === 0) {
        tong += uoc;
      }
    }

    if (tong === so && so > 1) {
      ketQua += so + " ";
    }
  }

  oKetQua.value = ketQua === "" ? "Không có số hoàn hảo" : ketQua;
}