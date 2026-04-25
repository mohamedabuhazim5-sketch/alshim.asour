# تشغيل AI في مشروع الشيماء

المشروع يعمل بطريقتين:

1. **AI حقيقي عبر Replicate**: الأفضل للجودة العالية جدًا.
2. **تحسين محلي بدون AI**: يعمل حتى بدون مفاتيح، ولا يرسل الصورة خارج المتصفح.

## إعداد Replicate

ضع في `.env.local`:

```env
REPLICATE_API_TOKEN=YOUR_REPLICATE_TOKEN
REPLICATE_MODEL=nightmareai/real-esrgan
```

أو:

```env
REPLICATE_API_TOKEN=YOUR_REPLICATE_TOKEN
REPLICATE_MODEL_VERSION=PUT_MODEL_VERSION_HERE
```

## لو الموديل له أسماء مدخلات مختلفة

```env
REPLICATE_INPUT_IMAGE_KEY=image
REPLICATE_INPUT_SCALE_KEY=scale
REPLICATE_INPUT_FACE_KEY=face_enhance
REPLICATE_EXTRA_INPUT_JSON={"output_format":"png"}
```

## أفضل إعدادات

- Ultra Preserve Face
- 4X / 4K
- Preserve Face ON

## الخصوصية

المشروع لا يحفظ الصور في Supabase. عند استخدام AI فقط، يتم إرسال الصورة للموديل الخارجي لمعالجتها.
