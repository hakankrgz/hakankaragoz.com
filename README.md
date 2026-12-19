# hakankaragoz.com
## Yerel çalışma

```bash
python3 -m http.server 4173
```

Ardından `http://localhost:4173` adresini açın.

## Yapı

- Saf HTML, CSS ve JavaScript
- Harici JavaScript bağımlılığı yok
- Responsive tasarım
- Hareket azaltma tercihi desteği
- Semantik HTML ve klavye erişilebilirliği
- GitHub Pages ile uyumlu

## Tarayıcı güvenliği

HTML belgeleri, kaynakları aynı alan adıyla sınırlayan bir Content Security Policy (CSP) ve `strict-origin-when-cross-origin` referrer politikası içerir. Inline JavaScript çalıştırılması, `eval`, çerçeve yükleme, form gönderimi ve başka alan adlarına ağ çağrıları varsayılan olarak engellenir. Tek istisna, Cloudflare Web Analytics sayacıdır: betiği `static.cloudflareinsights.com` adresinden yüklenir, ölçümler sitenin kendi `/cdn-cgi/rum` adresine gönderilir. Ana sayfanın JSON-LD bloğu yalnızca içeriğine özel SHA-256 hash değeriyle izinlidir; blok değişirse CSP hash değeri de güncellenmelidir. Aynı politika Cloudflare üzerinde HTTP yanıt başlığı olarak da tanımlıdır; tarayıcı ikisini birden uyguladığı için iki yer birlikte güncellenmelidir.

GitHub Pages üzerinde CSP HTML meta etiketiyle uygulanır. `frame-ancestors`, HSTS, `X-Content-Type-Options` ve `Permissions-Policy` HTTP yanıt başlığı gerektirir; meta etiketleri bunların yerine geçmez. Bu korumalar için özel yanıt başlıklarını destekleyen hosting/CDN yapılandırması gerekir.

## Önbellek

Cloudflare CSS ve JavaScript dosyalarını 4 saat saklar. Bu dosyalar değiştiğinde `index.html` ve `404.html` içindeki `?v=` değeri de değiştirilmelidir; yoksa ziyaretçiler yeni içeriği eski stille görür.
