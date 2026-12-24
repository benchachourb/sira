<div align="center">

# سيرة · Sira

**اكتب سيرتك الذاتية بثلاث لغات واطبعها PDF**<br>
Make a CV in Arabic, French or English, without an account

[![Tests](https://github.com/benchachourb/sira/actions/workflows/tests.yml/badge.svg)](https://github.com/benchachourb/sira/actions/workflows/tests.yml)

### [▶ جرّبه الآن · Try it](https://benchachourb.github.io/sira/)

<img src="docs/home.png" width="250" alt="الأدوات"> <img src="docs/form.png" width="250" alt="تعبئة المعلومات"> <img src="docs/cv.png" width="250" alt="معاينة السيرة">

</div>

## ماذا يفعل

| | |
|---|---|
| **ثلاث لغات** | العربية (من اليمين إلى اليسار) والفرنسية والإنجليزية |
| **معاينة مباشرة** | ترى الورقة وأنت تكتب، وتختار لونها |
| **PDF** | من زر الطباعة، على ورق A4 |
| **خصوصيتك** | معلوماتك تبقى في متصفحك، ويمكنك حفظها في ملف وفتحها لاحقًا |

## In English

- CVs in Arabic (right to left), French or English.
- Live preview, one accent colour of your choice.
- Print to an A4 PDF.
- No account and no server.

## كيف بُني · How it is built

Plain HTML, CSS and JavaScript with no build step. The PDF comes from print CSS.

```text
index.html     الصفحة
src/app.js     النموذج والمعاينة
src/cv.js      بيانات السيرة وفحص الملفات
assets/        التصميم والخطوط
tests/         الاختبارات
```

## التشغيل · Run

```bash
python3 -m http.server    # http://localhost:8000
npm test                  # Node 22
```

The IBM Plex font is under the OFL; its licence is in `assets/fonts/`.
