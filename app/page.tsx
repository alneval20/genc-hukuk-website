import { ArrowIcon, PhoneIcon, ShieldIcon, WhatsappIcon } from "@/components/Icons";
import { contact, faqs, processSteps, reviews, services } from "@/lib/site-data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "GENÇ HUKUK & DANIŞMANLIK",
  areaServed: ["İstanbul", "Esenyurt", "Beylikdüzü"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Barbaros Hayrettin Paşa Mah. 1995 Sok. No:1-3 Akros İstanbul Kat:26 Daire:443",
    addressLocality: "Esenyurt",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  telephone: "+905465474949",
  email: "avdogukangenc@gmail.com",
  legalName: "GENÇ HUKUK & DANIŞMANLIK",
  knowsAbout: [
    "Trafik Kazası Hukuku",
    "Sigorta Hukuku",
    "Araç Değer Kaybı",
    "Sigorta Tazminatı",
    "İcra Hukuku",
  ],
};

export default function Home() {
  return (
    <main className="overflow-hidden bg-pearl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative isolate min-h-[92svh] bg-hero-law bg-cover bg-center pt-28 text-white md:pt-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_28%,rgba(200,163,91,.24),transparent_28%)]" />
        <div className="premium-container grid min-h-[calc(92svh-8rem)] items-center pb-14">
          <div className="max-w-4xl animate-fade-up">
            <p className="section-kicker mb-5">İstanbul, Esenyurt ve Beylikdüzü için hızlı hukuki destek</p>
            <h1 className="max-w-5xl font-serif text-5xl font-black leading-[1.03] text-white sm:text-6xl lg:text-7xl">
              Trafik Kazası ve Sigorta Süreçlerinde Haklarınızı Koruyun
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/[0.78] md:text-xl">
              Araç değer kaybı, tazminat ve sigorta uyuşmazlıklarında profesyonel hukuki destek.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/[0.66]">
              Kaza sonrası belge karmaşasını, sigorta yazışmalarını ve hak kaybı riskini net bir stratejiyle yönetiyoruz.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={contact.phonePrimaryHref}
                className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gold px-7 text-sm font-black text-obsidian shadow-gold transition hover:-translate-y-1 hover:bg-gold-soft"
              >
                <PhoneIcon className="h-4 w-4" />
                Hemen Ara
              </a>
              <a
                href={contact.whatsappPrimary}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/[0.22] bg-white/10 px-7 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:border-gold/50 hover:bg-white/[0.16]"
              >
                <WhatsappIcon className="h-4 w-4" />
                WhatsApp’tan Yaz
              </a>
            </div>

            <div className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
              {["Sigorta dosyası analizi", "Değer kaybı başvurusu", "Tazminat süreci takibi"].map((item) => (
                <div key={item} className="border-l border-gold/50 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white/[0.76] backdrop-blur">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="premium-container -mb-16 grid gap-4 md:grid-cols-3">
          {[
            ["2023", "Genç ve dinamik ofis yapılanması"],
            ["2 Avukat", "Sigorta, icra ve farklı hukuk alanlarında odaklı takip"],
            ["Hızlı Dönüş", "Kaza sonrası ilk adımı aynı gün netleştiren iletişim"],
          ].map(([value, label]) => (
            <div key={value} className="border border-white/[0.12] bg-obsidian/[0.82] p-6 shadow-premium backdrop-blur">
              <strong className="block font-serif text-4xl text-gold">{value}</strong>
              <span className="mt-2 block text-sm leading-6 text-white/70">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="hizmetler" className="premium-container pt-28 md:pt-32">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="section-kicker">Uzmanlık alanları</p>
            <h2 className="mt-3 font-serif text-4xl font-black leading-tight text-ink md:text-5xl">
              Kaza ve sigorta dosyalarında sonuç odaklı hizmetler
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-ink/[0.68] lg:justify-self-end">
            Her dosyada önce zararı, belge durumunu ve sigorta sürecini sadeleştiriyoruz. Kullanıcının en çok ihtiyaç duyduğu şey olan netlik, hız ve ulaşılabilirliği merkeze alıyoruz.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="premium-card group min-h-64 p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/[0.45]"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <span className="inline-flex rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">
                {service.accent}
              </span>
              <h3 className="mt-7 font-serif text-2xl font-black text-ink">{service.title}</h3>
              <p className="mt-4 leading-7 text-ink/[0.66]">{service.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-black text-gold transition group-hover:gap-3">
                Detaylı incele <ArrowIcon className="h-4 w-4" />
              </span>
            </article>
          ))}
        </div>
      </section>

      <section id="arac-deger-kaybi" className="premium-container py-24">
        <div className="grid gap-8 border border-ink/10 bg-white p-8 shadow-premium md:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="section-kicker">Araç değer kaybı</p>
            <h2 className="mt-3 font-serif text-4xl font-black leading-tight text-ink md:text-5xl">
              Hasar sonrası aracınızın piyasa değerindeki düşüşü göz ardı etmeyin
            </h2>
            <p className="mt-5 leading-8 text-ink/[0.66]">
              Araç yaşı, kilometre, hasar geçmişi, değişen parçalar, piyasa değeri ve sigorta süreci birlikte değerlendirilir. Bu nedenle hesaplama aracı yerine dosyanıza özel ücretsiz ön değerlendirme yaklaşımını benimsiyoruz.
            </p>
          </div>
          <div className="bg-obsidian p-7 text-white">
            <h3 className="font-serif text-3xl font-black">Ücretsiz Ön Değerlendirme</h3>
            <p className="mt-4 leading-7 text-white/[0.68]">
              Tutanak, hasar kaydı ve ruhsat bilgilerinizle ilk değerlendirmeyi hızlıca başlatabilirsiniz.
            </p>
            <a
              href={contact.whatsappPrimary}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-black text-obsidian"
            >
              Dosyamı Paylaşmak İstiyorum
            </a>
          </div>
        </div>
      </section>

      <section id="hakkimizda" className="bg-white py-20">
        <div className="premium-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-kicker">Neden bizi tercih etmelisiniz?</p>
            <h2 className="mt-3 font-serif text-4xl font-black leading-tight text-ink md:text-5xl">
              Hukuki süreci karmaşık değil, yönetilebilir hale getiriyoruz
            </h2>
            <p className="mt-5 text-base leading-8 text-ink/[0.66]">
              Av. Doğukan Genç sigorta hukuku ve icra alanında, Av. Arb. Bulut Genç ise diğer hukuk alanlarında dosyaları değerlendirir. Gerektiğinde farklı uzmanlıklarla ekip yapısı genişletilebilir.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Dosya odaklı strateji", "Genel cevaplar yerine kaza tutanağı, hasar, kusur ve sigorta yazışmasına göre yol haritası."],
              ["Ulaşılabilir iletişim", "Telefon ve WhatsApp kanallarıyla ilk adımı hızlıca atmanızı sağlayan iletişim yapısı."],
              ["SEO ve yerel görünürlük", "Esenyurt, Beylikdüzü ve İstanbul aramalarına uygun içerik mimarisi."],
              ["Premium güven hissi", "Kurumsal duruşu güçlendiren sade metin, güçlü kontrast ve net aksiyon alanları."],
            ].map(([title, text]) => (
              <article key={title} className="border border-ink/10 bg-pearl p-6">
                <ShieldIcon className="h-7 w-7 text-gold" />
                <h3 className="mt-5 text-lg font-black text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/[0.62]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="surec" className="premium-container py-24">
        <div className="max-w-2xl">
          <p className="section-kicker">Süreç nasıl işler?</p>
          <h2 className="mt-3 font-serif text-4xl font-black leading-tight text-ink md:text-5xl">
            İlk görüşmeden hukuki takibe net bir akış
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step} className="relative border-t border-gold/[0.45] bg-white p-7 shadow-premium">
              <span className="font-serif text-5xl font-black text-gold/[0.42]">0{index + 1}</span>
              <p className="mt-8 text-base font-semibold leading-7 text-ink/[0.78]">{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="yorumlar" className="bg-midnight py-24 text-white">
        <div className="premium-container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="section-kicker">Google yorumları</p>
              <h2 className="mt-3 font-serif text-4xl font-black leading-tight md:text-5xl">
                Güven veren iletişim, anlaşılır süreç yönetimi
              </h2>
            </div>
            <p className="text-base leading-8 text-white/[0.62]">
              Yayına alınırken gerçek Google işletme profili yorumlarıyla güncellenebilecek şekilde tasarlandı. Şimdilik örnek sosyal kanıt içerikleri kullanıldı.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="border border-white/10 bg-white/[0.05] p-7">
                <div className="text-lg tracking-[0.18em] text-gold">★★★★★</div>
                <p className="mt-5 leading-8 text-white/[0.76]">“{review.text}”</p>
                <strong className="mt-6 block text-sm text-gold-soft">{review.name}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="premium-container py-24">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">SEO odaklı blog</p>
            <h2 className="mt-3 font-serif text-4xl font-black leading-tight text-ink md:text-5xl">
              Kullanıcının aradığı soruya net cevap veren içerik sistemi
            </h2>
          </div>
          <div className="grid gap-3">
            {[
              "Araç değer kaybı nasıl alınır?",
              "Trafik kazası sonrası hangi belgeler gerekir?",
              "Sigorta şirketi ödeme yapmazsa ne yapılır?",
              "Yaralanmalı trafik kazasında tazminat hakkı nedir?",
              "Trafik kazası sonrası avukata ne zaman başvurulmalı?",
            ].map((title) => (
              <article key={title} className="border border-ink/10 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-black text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/[0.62]">
                  Yayınlanacak detay sayfası için hazır konu başlığı ve yerel SEO odağı.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sss" className="premium-container py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">Sık sorulan sorular</p>
            <h2 className="mt-3 font-serif text-4xl font-black leading-tight text-ink md:text-5xl">
              Kaza sonrası ilk soruların kısa cevapları
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border border-ink/10 bg-white p-6 shadow-sm">
                <summary className="cursor-pointer list-none text-lg font-black text-ink">
                  {faq.question}
                  <span className="float-right text-gold transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 leading-7 text-ink/[0.64]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian py-16 text-white">
        <div className="premium-container grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="section-kicker">Hak kaybı yaşamadan ilk adımı atın</p>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl font-black leading-tight md:text-5xl">
              Kaza dosyanızı ücretsiz ön değerlendirme için paylaşın.
            </h2>
          </div>
          <a
            href={contact.whatsappPrimary}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gold px-7 text-sm font-black text-obsidian shadow-gold transition hover:-translate-y-1 hover:bg-gold-soft"
          >
            <WhatsappIcon className="h-4 w-4" />
            WhatsApp’tan Başlat
          </a>
        </div>
      </section>

      <section id="iletisim" className="premium-container py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-kicker">İletişim</p>
            <h2 className="mt-3 font-serif text-4xl font-black leading-tight text-ink md:text-5xl">
              Dosyanızı anlatın, ilk hukuki adımı birlikte netleştirelim
            </h2>
            <div className="mt-8 grid gap-4">
              {[
                ["Av. Doğukan GENÇ", contact.phonePrimary, contact.emailPrimary, contact.phonePrimaryHref, contact.whatsappPrimary],
                ["Av. Arb. Bulut GENÇ", contact.phoneSecondary, contact.emailSecondary, contact.phoneSecondaryHref, contact.whatsappSecondary],
              ].map(([name, phone, email, phoneHref, whatsapp]) => (
                <article key={name} className="border border-ink/10 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-2xl font-black text-ink">{name}</h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={phoneHref} className="focus-ring rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">
                      {phone}
                    </a>
                    <a href={whatsapp} target="_blank" rel="noreferrer" className="focus-ring rounded-full border border-gold/[0.35] px-4 py-2 text-sm font-bold text-gold">
                      WhatsApp
                    </a>
                    <a href={`mailto:${email}`} className="focus-ring rounded-full border border-ink/10 px-4 py-2 text-sm font-bold text-ink/70">
                      Mail
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 leading-7 text-ink/[0.68]">{contact.address}</p>
          </div>

          <div className="grid gap-4">
            <form className="border border-ink/10 bg-white p-6 shadow-premium md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-ink">
                  Ad Soyad
                  <input className="min-h-12 border border-ink/10 bg-pearl px-4 font-normal outline-none focus:border-gold" placeholder="Adınız ve soyadınız" />
                </label>
                <label className="grid gap-2 text-sm font-bold text-ink">
                  Telefon
                  <input className="min-h-12 border border-ink/10 bg-pearl px-4 font-normal outline-none focus:border-gold" placeholder="05xx xxx xx xx" />
                </label>
                <label className="grid gap-2 text-sm font-bold text-ink sm:col-span-2">
                  Dava Türü
                  <select className="min-h-12 border border-ink/10 bg-pearl px-4 font-normal outline-none focus:border-gold">
                    <option>Araç değer kaybı</option>
                    <option>Trafik kazası tazminatı</option>
                    <option>Sigorta uyuşmazlığı</option>
                    <option>İcra hukuku</option>
                    <option>Diğer</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-bold text-ink sm:col-span-2">
                  Mesaj
                  <textarea className="min-h-32 border border-ink/10 bg-pearl px-4 py-3 font-normal outline-none focus:border-gold" placeholder="Kısaca dosyanızı anlatın" />
                </label>
                <label className="grid gap-2 text-sm font-bold text-ink sm:col-span-2">
                  Opsiyonel belge yükleme
                  <input type="file" className="border border-dashed border-ink/[0.18] bg-pearl px-4 py-4 text-sm font-normal text-ink/60" />
                </label>
              </div>
              <button type="button" className="focus-ring mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-gold px-6 text-sm font-black text-obsidian shadow-gold transition hover:bg-gold-soft sm:w-auto">
                Ön Değerlendirme Gönder
              </button>
            </form>

            <iframe
              title="GENÇ HUKUK & DANIŞMANLIK konum"
              src="https://www.google.com/maps?q=Akros%20%C4%B0stanbul%20Esenyurt&output=embed"
              className="min-h-80 w-full border-0 shadow-premium"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
