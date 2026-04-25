# الشيماء — Ultra Max Complete

أعلى نسخة مكتملة من مشروع الشيماء لتحسين الصور، بتصميم بناتي Premium وواجهة عربية RTL.

## المميزات

- Auto Quality Coach لتحليل الصورة واقتراح أفضل إعداد.
- Face Lock Levels: صارم جدًا / متوازن / تفاصيل أكثر.
- Pro Polish لصقل النتيجة النهائية.
- Ultra Max Scale بجانب 2X و4X وUltra.
- Pipeline محلي متعدد المراحل بدون إرسال الصورة لأي سيرفر.
- AI اختياري عبر Replicate.
- Supabase استخدام فقط بدون حفظ صور أو روابط.
- صفحة تشغيل مختصرة: `/setup`.
- API خصوصية: `/api/privacy`.

## التشغيل

```bash
npm install
npm run dev
```

## أفضل إعداد للصور الشخصية

- اضغط: طبق أفضل إعداد من Auto Quality Coach
- Preset: Ultra Preserve Face
- نوع الصورة: شخص / سيلفي
- Scale: 4X / 4K أو Ultra Max
- Preserve Face: ON
- Face Lock: صارم جدًا
- Pro Polish: ON

## ملفات مهمة

```text
components/ImageStudio.jsx
app/api/ai/enhance/route.js
app/api/usage/route.js
app/api/privacy/route.js
app/setup/page.jsx
database/supabase.sql
docs/START_HERE.md
```

## الخصوصية

- لا يوجد سجل صور.
- لا يتم حفظ الأصل.
- لا يتم حفظ النتيجة.
- لا يتم حفظ روابط صور.
- لا تستخدم Supabase Storage للصور.
