# نشر مشروع الشيماء على Vercel

1. ارفع المشروع على GitHub.
2. افتح Vercel واعمل Import للمشروع.
3. أضف Environment Variables:

```env
REPLICATE_API_TOKEN=YOUR_REPLICATE_TOKEN
REPLICATE_MODEL=nightmareai/real-esrgan
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
```

4. شغّل SQL داخل Supabase:

```text
database/supabase.sql
```

5. اعمل Deploy.

## ملاحظة

لا تحتاج Supabase Storage لأن المشروع لا يحفظ الصور.
