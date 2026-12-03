document.addEventListener("DOMContentLoaded", function () {
  // =====================================
  // 1. PACKAGE SLIDER - SWIPER
  // =====================================

  if (typeof Swiper !== "undefined") {
    const packageSwiper = new Swiper(".packageSwiper", {
      slidesPerView: 3,
      spaceBetween: 24,
      loop: true,
      grabCursor: true,

      navigation: {
        nextEl: ".package-swiper-next",
        prevEl: ".package-swiper-prev",
      },

      pagination: {
        el: ".packageSwiper .swiper-pagination",
        clickable: true,
      },

      breakpoints: {
        0: {
          slidesPerView: 1,
          spaceBetween: 16,
        },
        576: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        992: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
    });
  } else {
    console.error("Swiper belum dimuat. Periksa CDN Swiper di index.html.");
  }

  // =====================================
  // 2. DATA PAKET WISATA
  // =====================================

  const dataPaket = {
    bali: {
      nama: "Bali Escape",
      destinasi: "Bali",
      kategori: "BEACH & CULTURE",
      durasi: "3 Hari 2 Malam",
      harga: 2450000,
      gambar: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
      deskripsi:
        "Nikmati liburan di Bali dengan keindahan pantai, budaya tradisional, dan suasana pulau yang menarik.",
      highlight: "Pantai, budaya, dan sunset.",
      fasilitas: [
        "Transportasi wisata",
        "Penginapan 2 malam",
        "Tiket masuk wisata sesuai itinerary",
        "Pemandu perjalanan",
      ],
      tidakTermasuk: [
        "Tiket pesawat atau kereta menuju Bali",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Aktivitas tambahan di luar itinerary",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Kedatangan & Wisata Pantai",
          kegiatan:
            "Tiba di Bali, perjalanan menuju penginapan, mengunjungi Pantai Kuta, dan menikmati suasana matahari terbenam.",
        },
        {
          hari: "Hari 2 — Wisata Budaya",
          kegiatan:
            "Mengunjungi kawasan wisata budaya, menikmati pemandangan Pura Tanah Lot, dan menjelajahi kawasan wisata sekitarnya.",
        },
        {
          hari: "Hari 3 — Kepulangan",
          kegiatan:
            "Sarapan, waktu bebas untuk membeli oleh-oleh, kemudian perjalanan menuju titik kepulangan.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Jadwal dapat berubah menyesuaikan kondisi cuaca dan lokasi wisata.",
        "Peserta wajib mengikuti arahan pemandu.",
        "Pemesanan perlu dikonfirmasi sebelum keberangkatan.",
      ],
      barangBawaan: [
        "Pakaian ganti",
        "Sandal dan sepatu nyaman",
        "Sunscreen",
        "Topi dan kacamata",
        "Perlengkapan pribadi",
      ],
    },

    bromo: {
      nama: "Bromo Sunrise Trip",
      destinasi: "Jawa Timur",
      kategori: "MOUNTAIN TRIP",
      durasi: "2 Hari 1 Malam",
      harga: 1350000,
      gambar: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      deskripsi:
        "Jelajahi kawasan Gunung Bromo dan nikmati panorama matahari terbit serta keindahan lautan pasir.",
      highlight: "Sunrise dan lautan pasir.",
      fasilitas: [
        "Transportasi wisata",
        "Penginapan 1 malam",
        "Jeep wisata",
        "Pemandu perjalanan",
      ],
      tidakTermasuk: [
        "Transportasi menuju area keberangkatan",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Perlengkapan pribadi",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Perjalanan Menuju Bromo",
          kegiatan:
            "Tiba di area Bromo, perjalanan menuju penginapan, beristirahat, dan persiapan wisata.",
        },
        {
          hari: "Hari 2 — Bromo Sunrise",
          kegiatan:
            "Mengunjungi area peninjauan matahari terbit, menjelajahi lautan pasir, menikmati panorama Bromo, kemudian perjalanan pulang.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Jadwal wisata dapat berubah karena cuaca dan kondisi alam.",
        "Peserta disarankan menjaga kondisi tubuh.",
        "Peserta wajib mengikuti arahan pemandu.",
      ],
      barangBawaan: [
        "Jaket tebal",
        "Sepatu tertutup",
        "Sarung tangan",
        "Masker",
        "Obat dan perlengkapan pribadi",
      ],
    },

    raja: {
      nama: "Raja Ampat Discovery",
      destinasi: "Papua Barat Daya",
      kategori: "OCEAN ADVENTURE",
      durasi: "4 Hari 3 Malam",
      harga: 5750000,
      gambar: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2",
      deskripsi:
        "Jelajahi keindahan kepulauan Raja Ampat dengan pemandangan laut yang memukau dan pengalaman wisata bahari.",
      highlight: "Island hopping dan snorkeling.",
      fasilitas: [
        "Transportasi wisata lokal",
        "Penginapan 3 malam",
        "Perjalanan perahu",
        "Pemandu perjalanan",
      ],
      tidakTermasuk: [
        "Tiket pesawat menuju Papua Barat Daya",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Perlengkapan snorkeling pribadi",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Kedatangan",
          kegiatan:
            "Tiba di kawasan Raja Ampat, proses menuju penginapan, istirahat, dan pengenalan area wisata.",
        },
        {
          hari: "Hari 2 — Island Hopping",
          kegiatan:
            "Menjelajahi beberapa pulau, menikmati pemandangan laut, dan mengunjungi kawasan Piaynemo.",
        },
        {
          hari: "Hari 3 — Wisata Bahari",
          kegiatan:
            "Menikmati wisata pantai dan aktivitas snorkeling di lokasi yang sesuai dengan kondisi laut.",
        },
        {
          hari: "Hari 4 — Kepulangan",
          kegiatan:
            "Sarapan, persiapan pulang, dan perjalanan menuju titik keberangkatan.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Aktivitas laut bergantung pada kondisi cuaca.",
        "Peserta wajib menjaga kebersihan lingkungan.",
        "Peserta wajib mengikuti arahan pemandu.",
      ],
      barangBawaan: [
        "Pakaian ganti",
        "Baju renang",
        "Sunscreen",
        "Sandal pantai",
        "Dry bag",
        "Perlengkapan pribadi",
      ],
    },

    labuan: {
      nama: "Labuan Bajo Explorer",
      destinasi: "Nusa Tenggara Timur",
      kategori: "ISLAND EXPLORER",
      durasi: "3 Hari 2 Malam",
      harga: 3950000,
      gambar: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      deskripsi:
        "Nikmati perjalanan menjelajahi Labuan Bajo, Pulau Komodo, dan gugusan pulau dengan pemandangan laut yang indah.",
      highlight: "Pulau Komodo dan sailing.",
      fasilitas: [
        "Transportasi wisata lokal",
        "Penginapan 2 malam",
        "Perjalanan kapal",
        "Pemandu perjalanan",
      ],
      tidakTermasuk: [
        "Tiket pesawat menuju Labuan Bajo",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Aktivitas tambahan",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Kedatangan",
          kegiatan:
            "Tiba di Labuan Bajo, menuju penginapan, dan menikmati suasana sekitar pelabuhan.",
        },
        {
          hari: "Hari 2 — Island Hopping",
          kegiatan:
            "Perjalanan kapal untuk mengunjungi kawasan Pulau Padar, Pulau Komodo, dan pantai sesuai kondisi perjalanan.",
        },
        {
          hari: "Hari 3 — Kepulangan",
          kegiatan:
            "Sarapan, waktu bebas, dan perjalanan menuju titik kepulangan.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Rute kapal dapat berubah mengikuti kondisi laut.",
        "Kunjungan kawasan konservasi mengikuti aturan setempat.",
        "Peserta wajib mengikuti arahan pemandu.",
      ],
      barangBawaan: [
        "Pakaian ganti",
        "Sunscreen",
        "Topi",
        "Sandal",
        "Kamera",
        "Perlengkapan pribadi",
      ],
    },

    jogja: {
      nama: "Jogja Heritage Journey",
      destinasi: "Yogyakarta",
      kategori: "CULTURE & HERITAGE",
      durasi: "3 Hari 2 Malam",
      harga: 1850000,
      gambar: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd",
      deskripsi: "Jelajahi wisata budaya dan tempat bersejarah di Yogyakarta.",
      highlight: "Borobudur, Malioboro, dan Keraton.",
      fasilitas: [
        "Transportasi wisata lokal",
        "Penginapan 2 malam",
        "Tiket masuk wisata sesuai itinerary",
        "Pemandu perjalanan",
      ],
      tidakTermasuk: [
        "Transportasi menuju Yogyakarta",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Belanja oleh-oleh",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Wisata Kota",
          kegiatan:
            "Tiba di Yogyakarta, menuju penginapan, dan menjelajahi kawasan Malioboro.",
        },
        {
          hari: "Hari 2 — Wisata Sejarah",
          kegiatan:
            "Mengunjungi Candi Borobudur dan Keraton Yogyakarta untuk mengenal sejarah serta budaya setempat.",
        },
        {
          hari: "Hari 3 — Kepulangan",
          kegiatan:
            "Sarapan, waktu bebas untuk membeli oleh-oleh, dan perjalanan pulang.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Jadwal dapat menyesuaikan jam operasional tempat wisata.",
        "Peserta wajib menjaga kebersihan lokasi wisata.",
        "Pemesanan perlu dikonfirmasi sebelum keberangkatan.",
      ],
      barangBawaan: [
        "Pakaian nyaman",
        "Sepatu atau sandal",
        "Topi",
        "Kamera",
        "Perlengkapan pribadi",
      ],
    },

    lombok: {
      nama: "Lombok Tropical Escape",
      destinasi: "Lombok",
      kategori: "TROPICAL ESCAPE",
      durasi: "3 Hari 2 Malam",
      harga: 2750000,
      gambar: "assets/59dadae1498c168dcf6382474d1ac756.jpg",
      deskripsi: "Nikmati keindahan pantai dan panorama alam di Pulau Lombok.",
      highlight: "Pantai Kuta dan Bukit Merese.",
      fasilitas: [
        "Transportasi wisata lokal",
        "Penginapan 2 malam",
        "Tiket masuk wisata sesuai itinerary",
        "Pemandu perjalanan",
      ],
      tidakTermasuk: [
        "Transportasi menuju Lombok",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Aktivitas tambahan",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Kedatangan",
          kegiatan:
            "Tiba di Lombok, menuju penginapan, dan menikmati suasana sekitar.",
        },
        {
          hari: "Hari 2 — Wisata Pantai",
          kegiatan:
            "Mengunjungi Pantai Kuta Mandalika, Tanjung Aan, dan menikmati panorama Bukit Merese.",
        },
        {
          hari: "Hari 3 — Kepulangan",
          kegiatan:
            "Sarapan, persiapan pulang, dan perjalanan menuju titik keberangkatan.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Jadwal dapat berubah menyesuaikan kondisi cuaca.",
        "Peserta wajib menjaga kebersihan pantai.",
        "Pemesanan perlu dikonfirmasi sebelum keberangkatan.",
      ],
      barangBawaan: [
        "Baju ganti",
        "Baju renang",
        "Sunscreen",
        "Topi",
        "Sandal pantai",
        "Perlengkapan pribadi",
      ],
    },

    toba: {
      nama: "Lake Toba Adventure",
      destinasi: "Sumatera Utara",
      kategori: "NATURE ADVENTURE",
      durasi: "3 Hari 2 Malam",
      harga: 2250000,
      gambar: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
      deskripsi: "Jelajahi keindahan Danau Toba dan Pulau Samosir.",
      highlight: "Danau Toba dan Pulau Samosir.",
      fasilitas: [
        "Transportasi wisata lokal",
        "Penginapan 2 malam",
        "Transportasi penyeberangan sesuai itinerary",
        "Pemandu perjalanan",
      ],
      tidakTermasuk: [
        "Transportasi menuju Sumatera Utara",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Belanja oleh-oleh",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Kedatangan",
          kegiatan:
            "Tiba di kawasan Danau Toba, menuju penginapan, dan menikmati panorama danau.",
        },
        {
          hari: "Hari 2 — Menjelajahi Samosir",
          kegiatan:
            "Menyeberang menuju Pulau Samosir, mengunjungi kawasan Tomok, dan mengenal budaya lokal.",
        },
        {
          hari: "Hari 3 — Kepulangan",
          kegiatan:
            "Sarapan, menikmati pemandangan sekitar, dan perjalanan pulang.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Jadwal penyeberangan mengikuti kondisi operasional.",
        "Peserta wajib menjaga kebersihan lingkungan.",
        "Pemesanan perlu dikonfirmasi sebelum keberangkatan.",
      ],
      barangBawaan: [
        "Pakaian nyaman",
        "Jaket",
        "Sepatu atau sandal",
        "Kamera",
        "Perlengkapan pribadi",
      ],
    },

    ijen: {
      nama: "Ijen Blue Fire Experience",
      destinasi: "Banyuwangi",
      kategori: "MOUNTAIN ADVENTURE",
      durasi: "2 Hari 1 Malam",
      harga: 1650000,
      gambar: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
      deskripsi:
        "Nikmati panorama alam dan pengalaman wisata di kawasan Kawah Ijen.",
      highlight: "Kawah Ijen dan panorama alam.",
      fasilitas: [
        "Transportasi wisata lokal",
        "Penginapan 1 malam",
        "Pemandu perjalanan",
        "Perlengkapan keselamatan sesuai ketentuan operator",
      ],
      tidakTermasuk: [
        "Transportasi menuju Banyuwangi",
        "Makan di luar jadwal paket",
        "Pengeluaran pribadi",
        "Aktivitas tambahan",
      ],
      itinerary: [
        {
          hari: "Hari 1 — Kedatangan",
          kegiatan:
            "Tiba di Banyuwangi, menuju penginapan, beristirahat, dan persiapan perjalanan.",
        },
        {
          hari: "Hari 2 — Wisata Kawah Ijen",
          kegiatan:
            "Mengunjungi kawasan Kawah Ijen sesuai izin dan kondisi keselamatan, menikmati panorama alam, kemudian perjalanan pulang.",
        },
      ],
      ketentuan: [
        "Harga paket berlaku untuk satu orang.",
        "Kunjungan mengikuti aturan dan izin kawasan wisata.",
        "Perjalanan dapat dibatalkan atau diubah jika kondisi tidak aman.",
        "Peserta wajib mengikuti arahan pemandu.",
      ],
      barangBawaan: [
        "Jaket tebal",
        "Sepatu tertutup",
        "Masker",
        "Air minum",
        "Perlengkapan pribadi",
      ],
    },
  };

  // =====================================
  // 3. FORMAT HARGA RUPIAH
  // =====================================

  function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
  }

  // =====================================
  // 4. MENAMPILKAN DETAIL PAKET
  // =====================================

  let paketDipilih = "";
  window.tampilkanDetail = function (kodePaket) {
    const paket = dataPaket[kodePaket];

    if (!paket) {
      alert("Paket wisata tidak ditemukan.");
      return;
    }

    sessionStorage.setItem(
      "paketDipilih",
      JSON.stringify({
        ...paket,
        kode: kodePaket,
      }),
    );

    window.location.href = "detail.html";
  };
  // =====================================
  // 5. FORM PEMBELIAN PAKET
  // =====================================

  const tombolPesanPaket = document.getElementById("tombolPesanPaket");

  if (tombolPesanPaket) {
    tombolPesanPaket.addEventListener("click", function () {
      const paket = dataPaket[paketDipilih];

      if (!paket) {
        alert("Silakan pilih paket terlebih dahulu.");
        return;
      }

      document.getElementById("bookingPaket").value = paketDipilih;

      const modalElement = document.getElementById("modalPaket");
      const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

      modal.hide();

      hitungTotalBooking();

      document.getElementById("booking").scrollIntoView({
        behavior: "smooth",
      });
    });
  }

  // =====================================
  // 6. MENGHITUNG TOTAL PEMBELIAN
  // =====================================

  const pilihanBooking = document.getElementById("bookingPaket");
  const jumlahBooking = document.getElementById("bookingJumlah");

  function hitungTotalBooking() {
    const kode = pilihanBooking.value;
    const jumlah = Number(jumlahBooking.value);
    const paket = dataPaket[kode];

    if (!paket) {
      document.getElementById("summaryNama").textContent = "Belum dipilih";
      document.getElementById("summaryDurasi").textContent = "-";
      document.getElementById("summaryHarga").textContent = "Rp0";
      document.getElementById("summaryTotal").textContent = "Rp0";
      document.getElementById("summaryJumlah").textContent = jumlah + " orang";
      return;
    }

    const total = paket.harga * jumlah;

    document.getElementById("summaryNama").textContent = paket.nama;
    document.getElementById("summaryDurasi").textContent = paket.durasi;

    document.getElementById("summaryHarga").textContent = formatRupiah(
      paket.harga,
    );

    document.getElementById("summaryJumlah").textContent = jumlah + " orang";

    document.getElementById("summaryTotal").textContent = formatRupiah(total);
  }

  if (pilihanBooking && jumlahBooking) {
    pilihanBooking.addEventListener("change", hitungTotalBooking);
    jumlahBooking.addEventListener("input", hitungTotalBooking);
  }
  // Mengambil paket dari halaman detail
  const paketDariDetail = sessionStorage.getItem("paketDipilih");

  if (pilihanBooking && paketDariDetail) {
    const paket = JSON.parse(paketDariDetail);

    pilihanBooking.value = paket.kode;

    hitungTotalBooking();

    // Menghapus data setelah digunakan
    sessionStorage.removeItem("paketDipilih");
  }
  // =====================================
  // 7. VALIDASI DAN SIMULASI PEMBELIAN
  // =====================================

  const formBooking = document.getElementById("formBooking");

  if (formBooking) {
    const inputBerangkat = document.getElementById("bookingTanggal");
    const inputPulang = document.getElementById("bookingTanggalPulang");
    const tanggalHariIni = new Date();
    const minTanggal = `${tanggalHariIni.getFullYear()}-${String(tanggalHariIni.getMonth() + 1).padStart(2, "0")}-${String(tanggalHariIni.getDate()).padStart(2, "0")}`;

    inputBerangkat.min = minTanggal;
    inputPulang.min = minTanggal;

    inputBerangkat.addEventListener("change", function () {
      inputPulang.min = inputBerangkat.value || minTanggal;
      if (inputPulang.value && inputPulang.value <= inputBerangkat.value) {
        inputPulang.value = "";
      }
    });

    formBooking.addEventListener("submit", function (event) {
      event.preventDefault();

      const nama = document.getElementById("bookingNama").value.trim();
      const email = document.getElementById("bookingEmail").value.trim();
      const telepon = document.getElementById("bookingTelepon").value.trim();
      const kode = document.getElementById("bookingPaket").value;
      const tanggal = document.getElementById("bookingTanggal").value;
      const tanggalPulang = document.getElementById(
        "bookingTanggalPulang",
      ).value;
      const jumlah = Number(document.getElementById("bookingJumlah").value);
      const catatan = document.getElementById("bookingCatatan").value.trim();

      document
        .querySelectorAll("#formBooking .error-message")
        .forEach(function (error) {
          error.textContent = "";
        });

      document
        .querySelectorAll(
          "#formBooking .form-control, #formBooking .form-select",
        )
        .forEach(function (input) {
          input.classList.remove("input-error");
        });

      let valid = true;

      const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const polaTelepon = /^[0-9+\-\s]{9,16}$/;

      const tanggalPilihan = new Date(tanggal + "T00:00:00");

      const hariIni = new Date();
      hariIni.setHours(0, 0, 0, 0);

      // Validasi nama
      if (nama === "") {
        document.getElementById("bookingErrorNama").textContent =
          "Nama wajib diisi.";

        document.getElementById("bookingNama").classList.add("input-error");

        valid = false;
      }

      // Validasi email
      if (!polaEmail.test(email)) {
        document.getElementById("bookingErrorEmail").textContent =
          "Masukkan email dengan format yang benar.";

        document.getElementById("bookingEmail").classList.add("input-error");

        valid = false;
      }

      // Validasi telepon
      if (!polaTelepon.test(telepon)) {
        document.getElementById("bookingErrorTelepon").textContent =
          "Masukkan nomor WhatsApp yang valid.";

        document.getElementById("bookingTelepon").classList.add("input-error");

        valid = false;
      }

      // Validasi paket
      if (!kode || !dataPaket[kode]) {
        document.getElementById("bookingErrorPaket").textContent =
          "Silakan pilih paket wisata.";

        document.getElementById("bookingPaket").classList.add("input-error");

        valid = false;
      }

      // Validasi tanggal
      if (!tanggal || tanggalPilihan < hariIni) {
        document.getElementById("bookingErrorTanggal").textContent =
          "Pilih tanggal hari ini atau setelahnya.";

        document.getElementById("bookingTanggal").classList.add("input-error");

        valid = false;
      }

      // Validasi tanggal pulang harus setelah tanggal berangkat
      if (!tanggalPulang || !tanggal || tanggalPulang <= tanggal) {
        document.getElementById("bookingErrorTanggalPulang").textContent =
          "Tanggal pulang harus setelah tanggal keberangkatan.";

        document
          .getElementById("bookingTanggalPulang")
          .classList.add("input-error");
        valid = false;
      }

      // Validasi jumlah peserta
      if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 20) {
        document.getElementById("bookingErrorJumlah").textContent =
          "Jumlah peserta harus antara 1 sampai 20.";

        document.getElementById("bookingJumlah").classList.add("input-error");

        valid = false;
      }

      if (!valid) {
        return;
      }

      const paket = dataPaket[kode];
      const total = paket.harga * jumlah;

      const hasil = document.getElementById("hasilBooking");
      const detail = document.getElementById("detailHasilBooking");

      hasil.hidden = false;
      detail.innerHTML = "";

      const dataHasil = [
        ["Nama Pemesan", nama],
        ["Email", email],
        ["Nomor WhatsApp", telepon],
        ["Paket Wisata", paket.nama],
        ["Destinasi", paket.destinasi],
        ["Durasi", paket.durasi],
        ["Tanggal Keberangkatan", tanggal],
        ["Tanggal Pulang", tanggalPulang],
        ["Jumlah Peserta", jumlah + " orang"],
        ["Harga per Orang", formatRupiah(paket.harga)],
        ["Total Pembayaran", formatRupiah(total)],
        ["Catatan", catatan || "-"],
      ];

      const kotak = document.createElement("div");
      kotak.className = "booking-result-detail";

      dataHasil.forEach(function (item) {
        const baris = document.createElement("p");
        const label = document.createElement("span");
        const nilai = document.createElement("strong");

        label.textContent = item[0];
        nilai.textContent = item[1];

        baris.appendChild(label);
        baris.appendChild(nilai);

        kotak.appendChild(baris);
      });

      detail.appendChild(kotak);

      document.querySelector(".booking-layout-modern").style.display = "none";

      hasil.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  // =====================================
  // 8. FORM PEMESANAN HALAMAN PEMESANAN.HTML
  // =====================================

  const formPemesanan = document.getElementById("formPemesanan");

  if (formPemesanan) {
    const pilihanDestinasi = document.getElementById("destinasiPesan");
    const tanggalBerangkat = document.getElementById("tanggalBerangkat");
    const tanggalPulang = document.getElementById("tanggalPulang");
    const jumlahPeserta = document.getElementById("jumlahPeserta");

    const paketTersimpan = sessionStorage.getItem("paketDipilih");
    let paketAktif = null;

    // Mengisi pilihan paket dari dataPaket
    pilihanDestinasi.innerHTML = '<option value="">Pilih paket wisata</option>';

    Object.keys(dataPaket).forEach(function (kode) {
      const paket = dataPaket[kode];
      const option = document.createElement("option");

      option.value = kode;
      option.textContent = paket.nama + " - " + paket.destinasi;

      pilihanDestinasi.appendChild(option);
    });

    // Mengambil paket yang dipilih dari halaman detail
    if (paketTersimpan) {
      paketAktif = JSON.parse(paketTersimpan);
      pilihanDestinasi.value = paketAktif.kode;

      if (!pilihanDestinasi.value) {
        pilihanDestinasi.value = "";
      }
    }

    // Mengatur tanggal minimum menjadi hari ini
    const hariIni = new Date();
    const tahun = hariIni.getFullYear();
    const bulan = String(hariIni.getMonth() + 1).padStart(2, "0");
    const tanggal = String(hariIni.getDate()).padStart(2, "0");

    const minTanggal = `${tahun}-${bulan}-${tanggal}`;
    tanggalBerangkat.min = minTanggal;
    if (tanggalPulang) {
      tanggalPulang.min = minTanggal;
      tanggalBerangkat.addEventListener("change", function () {
        tanggalPulang.min = tanggalBerangkat.value || minTanggal;
        if (
          tanggalPulang.value &&
          tanggalPulang.value <= tanggalBerangkat.value
        ) {
          tanggalPulang.value = "";
        }
      });
    }

    // Memperbarui ringkasan pemesanan
    function perbaruiRingkasan() {
      const kode = pilihanDestinasi.value;
      const paket = dataPaket[kode];
      const jumlah = Number(jumlahPeserta.value) || 1;

      if (!paket) {
        document.getElementById("ringkasanDestinasi").textContent =
          "Belum dipilih";
        document.getElementById("ringkasanDurasi").textContent = "-";
        document.getElementById("ringkasanHarga").textContent = "Rp0";
        document.getElementById("ringkasanPeserta").textContent =
          jumlah + " orang";
        document.getElementById("totalHarga").textContent = "Rp0";
        return;
      }

      const total = paket.harga * jumlah;

      document.getElementById("ringkasanDestinasi").textContent =
        paket.destinasi;

      document.getElementById("ringkasanDurasi").textContent = paket.durasi;

      document.getElementById("ringkasanHarga").textContent = formatRupiah(
        paket.harga,
      );

      document.getElementById("ringkasanPeserta").textContent =
        jumlah + " orang";

      document.getElementById("totalHarga").textContent = formatRupiah(total);
    }

    pilihanDestinasi.addEventListener("change", perbaruiRingkasan);
    jumlahPeserta.addEventListener("input", perbaruiRingkasan);

    // Menampilkan ringkasan pertama kali
    perbaruiRingkasan();

    // Memproses formulir pemesanan
    formPemesanan.addEventListener("submit", function (event) {
      event.preventDefault();

      const nama = document.getElementById("namaPemesan").value.trim();
      const email = document.getElementById("emailPemesan").value.trim();
      const telepon = document.getElementById("teleponPemesan").value.trim();
      const kode = pilihanDestinasi.value;
      const tanggal = tanggalBerangkat.value;
      const tanggalKembali = tanggalPulang ? tanggalPulang.value : "";
      const jumlah = Number(jumlahPeserta.value);
      const catatan = document.getElementById("catatanPesanan").value.trim();

      const paket = dataPaket[kode];

      if (!paket) {
        alert("Silakan pilih paket wisata terlebih dahulu.");
        return;
      }

      if (!/^[0-9+\-\s]{9,16}$/.test(telepon)) {
        alert("Masukkan nomor WhatsApp yang valid.");
        return;
      }

      if (!tanggal || tanggal < minTanggal) {
        alert("Pilih tanggal keberangkatan yang valid.");
        return;
      }

      if (!tanggalKembali || tanggalKembali <= tanggal) {
        alert("Tanggal pulang harus setelah tanggal keberangkatan.");
        return;
      }

      if (jumlah < 1 || jumlah > 20) {
        alert("Jumlah peserta harus antara 1 sampai 20.");
        return;
      }

      const total = paket.harga * jumlah;

      // Menampilkan hasil pemesanan
      const hasil = document.getElementById("hasilPemesanan");
      const isiHasil = document.getElementById("isiHasilPemesanan");

      isiHasil.innerHTML = "";

      const dataHasil = [
        ["Nama Pemesan", nama],
        ["Email", email],
        ["Nomor WhatsApp", telepon],
        ["Paket Wisata", paket.nama],
        ["Destinasi", paket.destinasi],
        ["Durasi", paket.durasi],
        ["Tanggal Keberangkatan", tanggal],
        ["Tanggal Pulang", tanggalKembali],
        ["Jumlah Peserta", jumlah + " orang"],
        ["Harga per Orang", formatRupiah(paket.harga)],
        ["Total Pembayaran", formatRupiah(total)],
        ["Catatan", catatan || "-"],
      ];

      dataHasil.forEach(function (item) {
        const baris = document.createElement("p");
        const label = document.createElement("span");
        const nilai = document.createElement("strong");

        label.textContent = item[0];
        nilai.textContent = item[1];

        baris.appendChild(label);
        baris.appendChild(nilai);
        isiHasil.appendChild(baris);
      });

      hasil.style.display = "block";

      document.querySelector(".booking-layout").style.display = "none";

      hasil.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  // =====================================
  // 8. VALIDASI FORMULIR KONTAK
  // =====================================

  const formKontak = document.getElementById("formKontak");

  if (formKontak) {
    formKontak.addEventListener("submit", function (event) {
      event.preventDefault();

      const nama = document.getElementById("contactNama").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const subjek = document.getElementById("contactSubjek").value.trim();
      const pesan = document.getElementById("contactPesan").value.trim();

      const errorNama = document.getElementById("errorNama");
      const errorEmail = document.getElementById("errorEmail");
      const errorSubjek = document.getElementById("errorSubjek");
      const errorPesan = document.getElementById("errorPesan");

      const pesanKontak = document.getElementById("pesanKontak");

      errorNama.textContent = "";
      errorEmail.textContent = "";
      errorSubjek.textContent = "";
      errorPesan.textContent = "";

      pesanKontak.textContent = "";

      document
        .querySelectorAll("#formKontak .form-control")
        .forEach(function (input) {
          input.classList.remove("input-error");
        });

      let valid = true;

      const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Validasi nama
      if (nama === "") {
        errorNama.textContent = "Nama lengkap wajib diisi.";

        document.getElementById("contactNama").classList.add("input-error");

        valid = false;
      }

      // Validasi email
      if (email === "") {
        errorEmail.textContent = "Email wajib diisi.";

        document.getElementById("contactEmail").classList.add("input-error");

        valid = false;
      } else if (!polaEmail.test(email)) {
        errorEmail.textContent = "Format email tidak valid.";

        document.getElementById("contactEmail").classList.add("input-error");

        valid = false;
      }

      // Validasi subjek
      if (subjek === "") {
        errorSubjek.textContent = "Subjek wajib diisi.";

        document.getElementById("contactSubjek").classList.add("input-error");

        valid = false;
      }

      // Validasi pesan
      if (pesan === "") {
        errorPesan.textContent = "Pesan wajib diisi.";

        document.getElementById("contactPesan").classList.add("input-error");

        valid = false;
      }

      // Jika semua data valid
      if (valid) {
        pesanKontak.textContent =
          "Terima kasih, " + nama + "! Pesan kamu berhasil disimulasikan.";

        pesanKontak.className = "success-message";

        formKontak.reset();
      }
    });
  }
});
// TOMBOL KEMBALI KE ATAS
document.addEventListener("DOMContentLoaded", function () {
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    // Menampilkan tombol ketika halaman di-scroll
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });

    // Kembali ke bagian paling atas ketika tombol diklik
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
});
