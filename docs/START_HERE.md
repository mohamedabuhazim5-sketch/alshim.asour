# ابدأ من هنا — الشيماء Ultra Max Complete

## 1) تشغيل محلي

```bash
npm install
npm run dev
```

افتح:

```text
http://localhost:3000
```

## 2) تشغيل AI الحقيقي

انسخ `.env.example` إلى `.env.local` وضع:

```env
REPLICATE_API_TOKEN=YOUR_TOKEN
REPLICATE_MODEL=nightmareai/real-esrgan
```

ثم أعد تشغيل المشروع.

## 3) Supabase

Supabase اختياري، ويستخدم لتسجيل الاستخدام فقط بدون صور.
شغّل:

```text
database/supabase.sql
```

ثم أضف مفاتيح Supabase داخل `.env.local`.

## 4) الخصوصية

- لا يوجد Storage Bucket للصور.
- لا يوجد جدول صور.
- لا يتم حفظ الأصل أو النتيجة.
- لا يتم حفظ روابط صور.
- API الخصوصية موجود هنا: `/api/privacy`.

## 5) أفضل إعداد

للصور الشخصية:

- Preset: Ultra Preserve Face
- نوع الصورة: شخص / سيلفي
- Scale: 4X / 4K أو Ultra Max
- Face Lock: صارم جدًا
- Pro Polish: ON
