# إعداد Supabase — بدون سجل صور

هذه النسخة لا تحفظ الصور ولا روابط الصور. Supabase يسجل استخدامًا عامًا فقط مثل نوع العملية ووقت المعالجة.

## الخطوات

1. افتح Supabase وأنشئ مشروعًا جديدًا.
2. افتح SQL Editor.
3. انسخ محتوى الملف:

```text
database/supabase.sql
```

4. شغّل SQL.
5. انسخ القيم إلى `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
```

## ملاحظة الخصوصية

لا تستخدم Service Role Key في الواجهة. هو موجود فقط داخل API Route على السيرفر.
