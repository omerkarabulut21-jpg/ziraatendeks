# Hal Fiyatları

Günlük hal fiyatlarını gösteren, Next.js App Router ve Prisma ile hazırlanmış mobil öncelikli uygulama.

## Gereksinimler

- Node.js 20 veya üzeri
- npm 10 veya üzeri
- PostgreSQL 15 veya üzeri (canlı veri modu için; demo modu için gerekmez)

## Hızlı başlangıç: Demo modu

PostgreSQL kurmadan arayüzü çalıştırabilirsiniz:

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın. `DATABASE_URL` yoksa uygulama otomatik olarak demo verilerini kullanır ve ekranda bunu belirten bir uyarı gösterir. Demo verileri kalıcı değildir.

## Canlı PostgreSQL kurulumu

1. Ortam dosyasını oluşturun:

```bash
cp .env.example .env
```

2. `.env` içindeki `DATABASE_URL` bağlantısını düzenleyin. Neon ve Supabase bağlantı URL'leri doğrudan desteklenir; SSL gerektiren URL'lerde `sslmode=require` kullanın.
3. Prisma istemcisini üretip şemayı veritabanına uygulayın:

```bash
npm run db:generate
npm run db:migrate -- --name initial_schema
```

4. `PRICE_PROVIDERS` ile `HKS`, `IBB` ve/veya `BELEDIYE` seçin; her biri için resmi endpoint ve varsa erişim anahtarını tanımlayın.
5. Uygulamayı yeniden başlatın. `DATABASE_URL` algılanınca repository otomatik olarak PostgreSQL’e geçer, başlangıçta bağlantı test edilir ve mock sağlayıcı devre dışı kalır.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Üretim derlemesi ve TypeScript kontrolü |
| `npm run deploy:build` | DATABASE_URL doğrulaması, Prisma client üretimi, production migration'ları ve üretim derlemesi |
| `npm run start` | Derlenmiş uygulamayı çalıştırır |
| `npm run lint` | ESLint denetimi |
| `npm run db:generate` | Prisma Client üretir |
| `npm run db:migrate` | Prisma migration oluşturur/uygular |

## Veri mimarisi

`lib/providers/` resmi kaynak adaptörlerini içerir. Her sağlayıcı `PriceProvider` sözleşmesini uygular. `lib/services/syncPrices.ts`, kayıtları repository aracılığıyla veritabanına aktarır.

`price_history` tablosundaki `productId + cityId + recordedOn + source` benzersiz anahtarı aynı kaynağın aynı gün tekrarlanan kaydını günceller; farklı resmi kaynaklar izlenebilir biçimde ayrı saklanır.

### Resmi kaynak envanteri

| Kaynak | Doğrulanan yayın biçimi | Uygulamadaki sağlayıcı | Not |
| --- | --- | --- | --- |
| Tarım ve Orman Bakanlığı TÜFİS / HKS | Kimlik doğrulamalı uygulama; açık anonim fiyat API'si doğrulanamadı | `HKS` JSON | Resmi yetkilendirilmiş endpoint ve anahtar gerekir. |
| İstanbul BB | Resmi hal sayfaları HTML; açık sabit veri API'si doğrulanamadı | `IBB` JSON veya HTML | `IBB_DATA_URL` gerçek kurum endpoint'i olmalıdır. |
| Ankara BB | Tarih ve ürün filtresi olan resmi web arayüzü (HTML) | `ANKARA` HTML | Uygun tarih parametreli endpoint `ANKARA_DATA_URL` ile verilir. |
| İzmir BB | Resmi hal-fiyatı sayfası HTML ve anonim JSON web-servisi dokümantasyonu | `IZMIR` JSON | Güncel OpenAPI URL'si `IZMIR_DATA_URL` olarak verilir. |
| Bursa BB | Günlük ürün/birim/fiyat HTML tablosu | `BURSA` HTML | Varsayılan resmi tarihli URL ile çalışır. |
| Antalya BB | Günlük liste süreci yayımlanmış; makine okunur açık endpoint doğrulanamadı | `BELEDIYE` JSON/HTML | Resmi endpoint verildiğinde aynı genel adaptörle eklenir. |

CSV veya XML yayımlayan doğrulanmış bir resmi fiyat kaynağı bulunmadı; bu nedenle var olmayan bir URL veya veri biçimi için importer eklenmedi. `BELEDIYE` adaptörü JSON ve standart üç sütunlu HTML tabloları işler. Yeni bir kurum CSV/XML yayımlarsa, gerçek örnek belge ve URL ile ayrı bir provider eklenmelidir.

HKS veya belediye sağlayıcısını etkinleştirmek için ilgili resmi endpoint ve gerekli ortam değişkenlerini ekleyin. `PRICE_PROVIDERS` virgülle birden fazla sağlayıcı alır; bir kaynak hata verirse diğer yapılandırılmış kaynaklar çalışmaya devam eder. Kaynak satırları ayrı `source` değeriyle saklanır; aynı şehir/ürün/gün için en son yakalanan kaynak okuma sorgularında seçilir. Sağlayıcı çağrıları `provider_health` tablosunda başarı oranı, gecikme, eksik kayıt ve hata sayısıyla raporlanır.

## API

- `GET /api/products` — ürün listesi
- `GET /api/products/:slug` — tek ürün
- `GET /api/search?q=domates` — arama önerileri
- `GET /api/stats` — dashboard metrikleri
- `GET /api/health` — uygulama, veritabanı ve sağlayıcı sağlık durumu
- `GET /api/history/:slug?days=30` — ürünün en fazla 365 günlük fiyat geçmişi
- `GET /api/cron/sync-prices` — fiyat senkronizasyonu (Bearer `CRON_SECRET` zorunlu)

Liste ve istatistik uçları CDN önbellek başlıkları ile gelir. Canlı veri ekranları, güncel sonuçları sunabilmek için sunucuda istek anında işlenir.

## Cron

`vercel.json`, senkronizasyonu her gün 05:00 UTC’de (Türkiye saatiyle 08:00) çalıştıracak şekilde hazırlanmıştır. `PRICE_PROVIDERS` boş olsa bile resmi Bursa hali adaptörü varsayılan olarak çalışır. Vercel projesine `CRON_SECRET` ekleyin. Başka bir zamanlayıcı kullanıyorsanız aynı endpoint’e şu başlıkla istek gönderin:

```text
Authorization: Bearer <CRON_SECRET>
```

İlk veri yüklemesini veya teşhisi yerelde aynı üretim senkronizasyon akışıyla çalıştırmak için `npm run sync:now` kullanın. Komut, `.env` içindeki bağlantı ve sağlayıcı yapılandırmasını kullanır.

Cron endpoint'i başarısız senkronizasyonu iki kez daha kısa artan beklemelerle dener. Kalıcı hatada `502` döndürür; Vercel çalışma kaydından izlenebilir.

## Vercel / Neon yayın akışı

Vercel Production ortamına en az `DATABASE_URL`, `PRICE_PROVIDERS`, ilgili sağlayıcı URL/anahtarları ve `CRON_SECRET` eklenmelidir. `vercel.json` yayın derlemesinde `npm run deploy:build` çalıştırır; bu komut URL biçimini kontrol eder, Prisma client'ı üretir, migration'ları uygular ve uygulamayı derler.

Neon için Vercel bölgesine yakın pooled bağlantı URL'si ve `sslmode=require` kullanın. Vercel'deki `DATABASE_URL` değerini **tırnak işaretleri olmadan** girin; değer tek satır olmalı, başında/sonunda boşluk bulunmamalıdır. Parolada `@`, `:`, `/`, `?`, `#`, `%` veya boşluk varsa Neon'un verdiği URL'yi değiştirmeden kullanın ya da bu karakterleri URL-kodlayın (ör. `@` → `%40`). Örnek Vercel değeri:

```text
postgresql://neondb_owner:ENCODED_PASSWORD@ep-xxxx-pooler.region.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

Public API'lerde süreç içi IP bazlı rate limit, slug ve gün parametresi doğrulaması, standart hata gövdesi ve CDN önbellek başlıkları bulunur. Çok bölgeli veya yüksek trafikli Vercel dağıtımında, süreç içi limiter yerine Vercel KV/Upstash gibi paylaşımlı bir rate-limit deposu bağlanmalıdır.

## SEO ve Google Search Console

Next.js; `/robots.txt`, `/sitemap.xml`, web manifesti, canonical URL, Open Graph/Twitter kartları ve Schema.org `WebSite` + `Organization` verilerini otomatik üretir. Sitemap, ürün sayfalarını da saatlik yenileme ile içerir. Yönetim ve API yolları indekslenmez.

Google Search Console doğrulaması için Vercel'e `GOOGLE_SITE_VERIFICATION` değişkenini ekleyin. Değer, Google'ın verdiği `<meta name="google-site-verification" content="...">` etiketindeki yalnızca `content` değeridir. Deployment'tan sonra Search Console'da domain özelliğini doğrulayın ve `https://halfiyatlari.com/sitemap.xml` adresini gönderin.

## Yönetim paneli

`/admin` giriş gerektirmeyen operasyon panelidir. Sistem Durumu kartı PostgreSQL bağlantısını, veritabanı tipini, sağlayıcıyı, son başarılı senkronizasyonu, build zamanını ve sürümü gösterir. Senkronizasyon işlemi gerçek sağlayıcıdan kayıt alır; `products`, `price_history` ve `sync_logs` tablolarını günceller. Üretime açmadan önce erişimi kimlik doğrulama veya ağ seviyesi kısıtlama ile güvenceye alın.

## Yayın öncesi kontrol

```bash
npm run lint
npm run build
```

İki komutun da başarılı tamamlanması hedeflenir. Ortam değişkenlerini yayın sağlayıcısının gizli değişkenler bölümünde tanımlayın; `.env` dosyasını repoya eklemeyin.
