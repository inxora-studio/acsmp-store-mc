import LegalPage from "../components/LegalPage";
import { SITE_URL } from "../lib/siteInfo";

const TermsPage = () => (
  <LegalPage title="Syarat & Ketentuan">
    <p>
      Dengan mengakses dan melakukan transaksi di <strong>AmazingCraft Store</strong> (
      <a href={SITE_URL}>{SITE_URL}/</a>), Anda dianggap telah membaca, memahami, dan menyetujui
      seluruh syarat dan ketentuan di bawah ini:
    </p>

    <h2>1. Produk &amp; Layanan</h2>
    <ul>
      <li>
        Seluruh produk yang dijual di AmazingCraft Store adalah barang digital/virtual yang hanya
        berlaku di dalam jaringan server Minecraft AmazingCraft.
      </li>
      <li>
        Produk tidak memiliki nilai tukar uang tunai di dunia nyata dan tidak dapat dipindahtangankan
        ke akun lain tanpa persetujuan admin.
      </li>
    </ul>

    <h2>2. Alur Transaksi &amp; Pengiriman Item</h2>
    <ul>
      <li>
        Pembeli wajib memasukkan <strong>Username Minecraft</strong> yang benar dan valid sebelum
        melanjutkan pembayaran. Kesalahan penulisan username menjadi tanggung jawab penuh pembeli.
      </li>
      <li>
        Pembayaran diproses secara resmi melalui <em>payment gateway</em> pihak ketiga (
        <strong>TriPay</strong>).
      </li>
      <li>
        Setelah pembayaran berhasil dikonfirmasi oleh sistem, item digital akan dikirimkan secara
        otomatis ke akun permainan Anda dalam waktu 1–15 menit. Jika terjadi kendala pengiriman,
        pembeli dapat menghubungi layanan pelanggan dengan menyertakan bukti transaksi.
      </li>
    </ul>

    <h2>3. Kebijakan Pengembalian Dana (Refund) &amp; Pembatalan</h2>
    <ul>
      <li>
        Karena sifat produk yang berupa barang digital dan dikirim secara instan,{" "}
        <strong>
          semua transaksi yang sudah berhasil dan item yang telah diterima bersifat final serta tidak
          dapat dibatalkan atau dikembalikan dananya (non-refundable)
        </strong>
        .
      </li>
      <li>
        Pengembalian dana atau kompensasi hanya dapat diproses apabila terjadi kesalahan sistem dari
        pihak kami (seperti kegagalan pengiriman item yang tidak dapat diperbaiki atau transaksi
        ganda/double charge yang terverifikasi).
      </li>
      <li>
        Upaya <em>chargeback</em> atau sengketa pembayaran secara sepihak tanpa menghubungi tim
        support terlebih dahulu akan mengakibatkan pemblokiran akun permanen di server AmazingCraft.
      </li>
    </ul>

    <h2>4. Aturan Penggunaan &amp; Pelanggaran</h2>
    <ul>
      <li>
        Pembelian rank atau item tidak memberikan kekebalan terhadap aturan server (
        <em>Server Rules</em>).
      </li>
      <li>
        Jika akun pembeli terkena sanksi <em>mute</em>, <em>kick</em>, atau <em>banned</em> akibat
        melanggar aturan server (seperti penggunaan <em>cheat</em>, <em>griefing</em>, atau
        pelanggaran lainnya), pembeli tidak berhak menuntut pengembalian dana atas pembelian yang
        telah dilakukan sebelumnya.
      </li>
    </ul>

    <h2>5. Perubahan Ketentuan</h2>
    <ul>
      <li>
        AmazingCraft Store berhak mengubah harga, isi paket, maupun syarat dan ketentuan ini
        sewaktu-waktu demi menjaga keseimbangan permainan dan kualitas layanan.
      </li>
    </ul>
  </LegalPage>
);

export default TermsPage;
