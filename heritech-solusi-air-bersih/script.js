document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formPesan");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nama = document.getElementById("nama").value;
        const hp = document.getElementById("hp").value;
        const alamat = document.getElementById("alamat").value;
        const layanan = document.getElementById("pilihLayanan").value;
        const ket = document.getElementById("keterangan").value;

        const pesan =
`📌 HERITECH SOLUSI AIR BERSIH

👤 Nama: ${nama}
📱 No HP: ${hp}
🏠 Alamat: ${alamat}
🛠️ Layanan: ${layanan}
📝 Keterangan: ${ket || "-"}

Mohon dilakukan survei lokasi.
Terima kasih.`;

        const nomor = "6285775720715";

        const link = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

        window.open(link, "_blank");
    });

});