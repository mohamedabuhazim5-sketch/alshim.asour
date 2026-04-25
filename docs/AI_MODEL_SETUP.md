# إعداد AI على Replicate

أفضل بداية سهلة:

```env
REPLICATE_API_TOKEN=YOUR_REPLICATE_TOKEN
REPLICATE_MODEL=nightmareai/real-esrgan
```

لو الموديل يحتاج مفاتيح مختلفة للمدخلات، استخدم:

```env
REPLICATE_INPUT_IMAGE_KEY=image
REPLICATE_INPUT_SCALE_KEY=scale
REPLICATE_INPUT_FACE_KEY=face_enhance
REPLICATE_INPUT_PROMPT_KEY=
REPLICATE_EXTRA_INPUT_JSON={"output_format":"png"}
```

## الحفاظ على الملامح

خلي Preserve Face مفعّلًا. الكود يرسل `face_enhance=false` افتراضيًا في وضع Ultra Preserve حتى لا يبالغ الموديل في تغيير الوجه.
