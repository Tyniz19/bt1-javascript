function bai1a() {
  let n = parseInt(prompt("Nhập n:"));

  if (isNaN(n) || n < 1) {
    console.log("n không hợp lệ");
    return;
  }

  console.log("Các số hoàn hảo từ 1 đến " + n + ":");

  for (let so = 1; so <= n; so++) {
    let tong = 0;
    for (let uoc = 1; uoc < so; uoc++) {
      if (so % uoc === 0) {
        tong += uoc;
      }
    }
    if (tong === so && so > 1) {
      console.log(so + " là số hoàn hảo");
    }
  }
}

bai1a();