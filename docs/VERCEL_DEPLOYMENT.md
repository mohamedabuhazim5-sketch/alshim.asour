# رفع المشروع على Vercel

1. ارفع المشروع إلى GitHub أو اسحب المجلد في Vercel.
2. في Vercel، أضف Environment Variables:

```env
REPLICATE_API_TOKEN=...
REPLICATE_MODEL=nightmareai/real-esrgan
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
```

3. Build command:

```bash
npm run build
```

4. Start command لا تحتاج تغييره على Vercel.

## مهم

لا ترفع `node_modules` ولا `.next`. النسخة المضغوطة النظيفة لا تحتوي عليهم.
