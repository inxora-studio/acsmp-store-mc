import LegalPage from "../components/LegalPage";
import { CONTACT, SITE_URL } from "../lib/siteInfo";

const PrivacyPage = () => (
  <LegalPage title="Kebijakan Privasi">
    <p>
      <strong>AmazingCraft Store</strong> menghargai dan melindungi privasi setiap pengguna yang
      mengakses dan bertransaksi di situs <a href={SITE_URL}>{SITE_URL}/</a>. Kebijakan Privasi ini
      menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data Anda.
    </p>

    <h2>1. Data yang Kami Kumpulkan</h2>
    <p>
      Saat Anda melakukan transaksi atau menggunakan layanan kami, kami dapat mengumpulkan informasi
      berikut:
    </p>
    <ul>
      <li>
        <strong>Data Akun Game:</strong> Username Minecraft (Java/Bedrock) untuk keperluan
        pengiriman item otomatis.
      </li>
      <li>
        <strong>Data Kontak:</strong> Alamat email atau nomor WhatsApp (jika diisi) untuk pengiriman
        bukti transaksi dan bantuan layanan pelanggan.
      </li>
      <li>
        <strong>Data Transaksi:</strong> Rincian pesanan, nominal pembayaran, waktu transaksi, dan
        status pembayaran.
      </li>
      <li>
        <strong>Data Teknis:</strong> Alamat IP dan informasi browser secara otomatis untuk mencegah
        penyalahgunaan sistem (<em>fraud prevention</em>).
      </li>
    </ul>

    <h2>2. Penggunaan Data</h2>
    <p>Data yang dikumpulkan hanya digunakan untuk:</p>
    <ul>
      <li>Memproses pesanan dan mengirimkan item digital ke akun Minecraft Anda.</li>
      <li>Mengirimkan konfirmasi atau notifikasi terkait status transaksi.</li>
      <li>Menangani kendala teknis, komplain, dan layanan pelanggan.</li>
      <li>Menjaga keamanan sistem dari aktivitas mencurigakan atau penipuan.</li>
    </ul>

    <h2>3. Pemrosesan Pembayaran Pihak Ketiga</h2>
    <p>
      Seluruh proses pembayaran di situs ini menggunakan layanan <em>payment gateway</em> resmi{" "}
      <strong>TriPay</strong>. Kami <strong>tidak pernah menyimpan</strong> informasi sensitif
      pembayaran Anda seperti nomor kartu kredit, PIN, atau kata sandi akun e-wallet/perbankan Anda.
      Data pembayaran diproses langsung dan diamankan sesuai standar keamanan pihak penyedia layanan
      pembayaran.
    </p>

    <h2>4. Perlindungan &amp; Penyimpanan Data</h2>
    <p>
      Kami tidak menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga mana pun
      di luar keperluan pemrosesan transaksi dan kewajiban hukum yang berlaku di Indonesia.
    </p>

    <h2>5. Hubungi Kami</h2>
    <p>
      Jika Anda memiliki pertanyaan terkait Kebijakan Privasi ini atau ingin meminta penghapusan
      data pribadi Anda dari sistem kami, silakan hubungi kami melalui:
    </p>
    <ul>
      <li>
        <strong>Email:</strong> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      </li>
      <li>
        <strong>WhatsApp:</strong>{" "}
        <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">
          {CONTACT.whatsapp}
        </a>
      </li>
      <li>
        <strong>Discord:</strong>{" "}
        <a href={CONTACT.discord} target="_blank" rel="noopener noreferrer">
          {CONTACT.discord}
        </a>
      </li>
    </ul>
  </LegalPage>
);

export default PrivacyPage;
