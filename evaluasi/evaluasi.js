const prompt = require("prompt-sync")();

const Kegiatan = {
  kegiatan: [],
  nextId: 1,

  tambahKegiatan() {
    const nama = prompt("Nama Acara: ");
    if (!nama || !nama.trim()) {
      console.log("Nama Acara tidak boleh kosong!");
      return;
    }
    const jenis = prompt("Jenis Acara (Seminar/Workshop/Kajian/Pelatihan/Meeting/Lainnya): ");
    const tanggal = prompt("Tanggal Acara (DD-MM-YYYY): ");

    const kegiatanBaru = {
      id: this.nextId,
      nama: nama.trim(),
      jenis: jenis ? jenis.trim() : "Lainnya",
      tanggal: tanggal ? tanggal.trim() : "-",
    };

    this.kegiatan.push(kegiatanBaru);
    this.nextId++;

    console.log("Acara berhasil ditambahkan!");
  },

  lihatKegiatan() {
    console.log("\n===== DAFTAR ACARA =====");

    if (this.kegiatan.length === 0) {
      console.log("Belum ada acara.");
      return;
    }

    for (let item of this.kegiatan) {
      console.log(
        `${item.id}. [${item.jenis}] ${item.nama} | Tanggal: ${item.tanggal}`
      );
    }
  },

  cariKegiatan() {
    console.log("\n===== CARI ACARA =====");
    const keyword = prompt("Masukkan kata kunci (Nama/Jenis): ").toLowerCase();
    let ditemukan = false;

    for (let item of this.kegiatan) {
      if (item.nama.toLowerCase().includes(keyword) || item.jenis.toLowerCase().includes(keyword)) {
        console.log(`${item.id}. [${item.jenis}] ${item.nama} | Tanggal: ${item.tanggal}`);
        ditemukan = true;
      }
    }

    if (!ditemukan) {
      console.log("Acara tidak ditemukan.");
    }
  },

  hapusKegiatan() {
    console.log("\n===== HAPUS ACARA =====");
    if (this.kegiatan.length === 0) {
      console.log("Tidak ada acara yang bisa dihapus.");
      return;
    }

    const id = Number(prompt("Masukkan ID acara yang ingin dihapus: "));
    for (let i = 0; i < this.kegiatan.length; i++) {
      if (this.kegiatan[i].id === id) {
        this.kegiatan.splice(i, 1);
        console.log("Acara berhasil dihapus!");
        return;
      }
    }

    console.log("Acara tidak ditemukan.");
  },

  lihatStatistik() {
    console.log("\n===== STATISTIK ACARA =====");
    console.log(`Total Semua Acara: ${this.kegiatan.length}`);

    if (this.kegiatan.length === 0) {
      console.log("Belum ada data statistik.");
      return;
    }

    const statistik = {};
    for (let item of this.kegiatan) {
      statistik[item.jenis] = (statistik[item.jenis] || 0) + 1;
    }

    console.log("\nJumlah per Jenis Acara:");
    for (let jenis in statistik) {
      console.log(`- ${jenis}: ${statistik[jenis]}`);
    }
  }
};

let berjalan = true;

while (berjalan) {
  console.log(`
==============================
        DAFTAR ACARA
==============================

1. Tambah Acara
2. Lihat Acara
3. Cari Acara
4. Hapus Acara
5. Lihat Statistik
6. Keluar

=============================
`);

  const pilihan = prompt("Pilih menu: ");

  if (pilihan === "1") {
    Kegiatan.tambahKegiatan();
  } else if (pilihan === "2") {
    Kegiatan.lihatKegiatan();
  } else if (pilihan === "3") {
    Kegiatan.cariKegiatan();
  } else if (pilihan === "4") {
    Kegiatan.hapusKegiatan();
  } else if (pilihan === "5") {
    Kegiatan.lihatStatistik();
  } else if (pilihan === "6") {
    berjalan = false;
    console.log("Program selesai. Sampai jumpa!");
  } else {
    console.log("Menu tidak tersedia.");
  }
}
