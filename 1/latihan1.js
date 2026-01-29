// Menentukan nilai
let nilai = 85;
let predikat;

if (nilai >= 90) {
  predikat = "A";
} else if (nilai >= 80) {
  predikat = "B";
} else if (nilai >= 70) {
  predikat = "C";
} else {
  predikat = "D";
}

console.log("nilai:", nilai);
console.log("predikat:", predikat);

// loop daftar siswa
let siswa = ["ahmad si rajin", "budi mbg", "reza arap", "kiki cungkring"];

for (let i = 0; i < siswa.length; i++) {
  console.log("siswa ke-" + (i + 1) + ": " + siswa[i]);
}


// switch menu daftar aplikasi 
let menu = "nilai";

switch (menu) {
  case "nilai":
    console.log("menu nilai siswa");
    break;
  case "absen":
    console.log("menu absensi siswa");
    break;
  case "profil":
    console.log("menu profil siswa");
    break;
  default:
    console.log("menu tidak tersedia");
}


