document.addEventListener("DOMContentLoaded", function () {
  // Mengambil data paket dari halaman utama
  const data = sessionStorage.getItem("paketDipilih");

  if (!data) {
    window.location.href = "index.html#paket";
    return;
  }

  const paket = JSON.parse(data);

  // Judul halaman
  document.title = paket.nama + " | JelajahNusa";

  // Informasi utama
  document.getElementById("detailKategori").textContent = paket.kategori;
  document.getElementById("detailNama").textContent = paket.nama;

  document.getElementById("detailLokasi").innerHTML =
    '<i class="fa-solid fa-location-dot"></i> ' + paket.destinasi;

  document.getElementById("detailJudul").textContent =
    "Jelajahi " + paket.destinasi;

  document.getElementById("detailDeskripsi").textContent = paket.deskripsi;
  document.getElementById("detailPengalaman").textContent = paket.highlight;

  document.getElementById("detailHarga").textContent =
    "Rp" + paket.harga.toLocaleString("id-ID");

  document.getElementById("detailDurasi").textContent = paket.durasi;
  document.getElementById("detailLokasiSingkat").textContent = paket.destinasi;

  document.getElementById("detailHero").style.backgroundImage =
    "url('" + paket.gambar + "')";

  // Fungsi menampilkan daftar informasi
  function tampilkanDaftar(id, data, pesanKosong) {
    const elemen = document.getElementById(id);
    elemen.innerHTML = "";

    if (data && data.length > 0) {
      data.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        elemen.appendChild(li);
      });
    } else {
      const li = document.createElement("li");
      li.textContent = pesanKosong;
      elemen.appendChild(li);
    }
  }

  // Fasilitas
  tampilkanDaftar(
    "detailFasilitas",
    paket.fasilitas,
    "Informasi fasilitas belum tersedia.",
  );

  // Fasilitas yang tidak termasuk
  tampilkanDaftar(
    "detailTidakTermasuk",
    paket.tidakTermasuk,
    "Informasi belum tersedia.",
  );

  // Informasi dan ketentuan
  tampilkanDaftar(
    "detailKetentuan",
    paket.ketentuan,
    "Informasi ketentuan belum tersedia.",
  );

  // Barang yang disarankan dibawa
  tampilkanDaftar(
    "detailBarang",
    paket.barangBawaan,
    "Tidak ada informasi barang bawaan.",
  );

  // Daya tarik destinasi
  const dayaTarik = document.getElementById("detailDayaTarik");
  dayaTarik.innerHTML = "";

  paket.highlight.split(",").forEach(function (item) {
    const div = document.createElement("div");
    div.className = "attraction-item";
    div.textContent = item.trim();
    dayaTarik.appendChild(div);
  });

  // Itinerary perjalanan
  const itinerary = document.getElementById("detailItinerary");
  itinerary.innerHTML = "";

  if (paket.itinerary && paket.itinerary.length > 0) {
    paket.itinerary.forEach(function (hari) {
      const card = document.createElement("div");
      card.className = "itinerary-item";

      const judul = document.createElement("h4");
      judul.textContent = hari.hari;

      const kegiatan = document.createElement("p");
      kegiatan.textContent = hari.kegiatan;

      card.appendChild(judul);
      card.appendChild(kegiatan);
      itinerary.appendChild(card);
    });
  } else {
    itinerary.textContent = "Informasi itinerary belum tersedia.";
  }

  // Tombol menuju formulir pemesanan di halaman utama
  const tombolPesan = [
    document.getElementById("tombolPesanDetail"),
    document.getElementById("tombolPesanBawah"),
  ];

  tombolPesan.forEach(function (tombol) {
    if (tombol) {
      tombol.addEventListener("click", function (event) {
        event.preventDefault();
        window.location.href = "index.html#booking";
      });
    }
  });
});
