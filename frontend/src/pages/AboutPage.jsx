import LegalPage from "../components/LegalPage";
import { CONTACT, SITE_URL } from "../lib/siteInfo";

const AboutPage = () => (
  <LegalPage title="Tentang Kami">
    <p>
      <strong>AmazingCraft Store</strong> (<a href={SITE_URL}>{SITE_URL}/</a>) adalah platform
      toko digital resmi untuk jaringan server Minecraft <strong>AmazingCraft Indonesia</strong>.
      Kami menyediakan berbagai layanan dan item virtual di dalam permainan—seperti{" "}
      <em>Rank</em>, paket keanggotaan, <em>crate keys</em>, serta fitur pendukung lainnya—untuk
      meningkatkan pengalaman bermain komunitas kami.
    </p>
    <p>
      Seluruh transaksi di AmazingCraft Store diproses secara otomatis, aman, dan terintegrasi
      langsung dengan server permainan sehingga item yang dibeli dapat diterima pemain secara
      instan setelah pembayaran terkonfirmasi.
    </p>

    <h2>Informasi Kontak &amp; Layanan Pelanggan</h2>
    <ul>
      <li>
        <strong>Website Resmi:</strong> <a href={SITE_URL}>{SITE_URL}/</a>
      </li>
      <li>
        <strong>Email Support:</strong> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      </li>
      <li>
        <strong>WhatsApp Admin:</strong>{" "}
        <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer">
          {CONTACT.whatsapp}
        </a>
      </li>
      <li>
        <strong>Komunitas Discord:</strong>{" "}
        <a href={CONTACT.discord} target="_blank" rel="noopener noreferrer">
          {CONTACT.discord}
        </a>
      </li>
      <li>
        <strong>Jam Operasional Support:</strong> {CONTACT.hours}
      </li>
    </ul>

    <p>
      <em>
        Catatan: AmazingCraft bukan merupakan produk resmi Minecraft dan tidak berafiliasi dengan,
        disetujui oleh, atau terkait dengan Mojang Synergies AB maupun Microsoft Corporation.
      </em>
    </p>
  </LegalPage>
);

export default AboutPage;
