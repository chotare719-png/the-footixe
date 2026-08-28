# Gallery API Documentation

## نظرة عامة

تم تحديث Gallery API ليستخدم بنية مسارات RESTful قياسية مع دعم المسارات الديناميكية.

## المسارات (Endpoints)

### 1. جلب جميع الصور
```http
GET /api/gallery
```

**الوصف:** جلب جميع صور المعرض من قاعدة البيانات.

**المصادقة:** غير مطلوب (قراءة عامة)

**الاستجابة:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "عنوان الصورة",
      "description": "وصف الصورة",
      "image_url": "https://...",
      "photographer": "اسم المصور",
      "created_at": "2026-08-27T12:00:00Z",
      "updated_at": "2026-08-27T12:00:00Z"
    }
  ]
}
```

---

### 2. إضافة صورة جديدة
```http
POST /api/gallery
```

**الوصف:** إضافة صورة جديدة إلى المعرض.

**المصادقة:** مطلوب (Admin فقط مع صلاحية `gallery`)

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <token>
```

**Body:**
```json
{
  "title": "عنوان الصورة",
  "description": "وصف الصورة (اختياري)",
  "image_url": "https://...",
  "photographer": "اسم المصور (اختياري)"
}
```

**الاستجابة:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "عنوان الصورة",
    "description": "وصف الصورة",
    "image_url": "https://...",
    "photographer": "اسم المصور",
    "created_at": "2026-08-27T12:00:00Z",
    "updated_at": "2026-08-27T12:00:00Z"
  }
}
```

---

### 3. حذف صورة (مسار ديناميكي)
```http
DELETE /api/gallery/:id
```

**الوصف:** حذف صورة من المعرض باستخدام المسار الديناميكي.

**المصادقة:** مطلوب (Admin فقط مع صلاحية `gallery`)

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <token>
```

**الاستجابة:**
```json
{
  "success": true,
  "message": "Image deleted successfully",
  "id": "uuid"
}
```

**ملاحظة هامة:**
- ❌ المسار القديم `DELETE /api/gallery?id=xxx` لم يعد مدعوماً
- ✅ استخدم المسار الجديد `DELETE /api/gallery/:id`

---

## المصادقة (Authentication)

يدعم النظام نوعين من الـ tokens:

### 1. Supabase Access Token
```javascript
const { data: { session } } = await supabase.auth.getSession();
const token = session?.access_token;
headers['Authorization'] = `Bearer ${token}`;
```

### 2. Discord ID
```javascript
const discordId = discordSession?.discord_id;
headers['Authorization'] = `Bearer ${discordId}`;
```

---

## Supabase Client Fallback

إذا فشلت المصادقة عبر API (401 أو 403)، يمكن استخدام Supabase client مباشرة:

```javascript
const { error } = await supabase
  .from('gallery_images')
  .delete()
  .eq('id', imageId);
```

هذا يعمل بفضل Row Level Security (RLS) في Supabase.

---

## الصلاحيات (Permissions)

### Owner (المالك)
- ✅ جميع العمليات بدون قيود
- Discord IDs: `1330631501234307194`, `1486798531464265909`

### Sub-Admin (أدمن فرعي)
- ✅ يحتاج صلاحية `gallery` في مصفوفة permissions
- يمكن منح الصلاحية عبر لوحة الإدارة

---

## أمثلة الاستخدام

### JavaScript/TypeScript (Frontend)

```typescript
// جلب جميع الصور
const fetchImages = async () => {
  const res = await fetch('/api/gallery');
  const data = await res.json();
  if (data.success) {
    setImages(data.data);
  }
};

// إضافة صورة جديدة
const addImage = async (imageData) => {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  
  const res = await fetch('/api/gallery', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(imageData)
  });
  
  const data = await res.json();
  if (data.success) {
    toast.success('تم إضافة الصورة بنجاح');
  }
};

// حذف صورة
const deleteImage = async (imageId) => {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  
  const res = await fetch(`/api/gallery/${imageId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  
  const data = await res.json();
  if (data.success) {
    setImages(prev => prev.filter(img => img.id !== imageId));
    toast.success('تم حذف الصورة بنجاح');
  }
};
```

### cURL (Testing)

```bash
# جلب جميع الصور
curl -X GET https://your-domain.com/api/gallery

# إضافة صورة جديدة
curl -X POST https://your-domain.com/api/gallery \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Test Image",
    "description": "Test description",
    "image_url": "https://example.com/image.jpg",
    "photographer": "John Doe"
  }'

# حذف صورة
curl -X DELETE https://your-domain.com/api/gallery/IMAGE_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## معالجة الأخطاء

### أخطاء المصادقة (401)
```json
{
  "success": false,
  "error": "No authorization token provided"
}
```

### أخطاء الصلاحيات (403)
```json
{
  "success": false,
  "error": "Forbidden: Gallery permission required"
}
```

### أخطاء التحقق (400)
```json
{
  "success": false,
  "error": "Title and image URL are required"
}
```

### أخطاء الخادم (500)
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## التغييرات الأخيرة

### v2.0.0 (2026-08-27)
- ✅ إضافة مسار ديناميكي `DELETE /api/gallery/:id`
- ✅ إزالة DELETE من `/api/gallery` القديم
- ✅ إضافة Supabase client fallback في الواجهة الأمامية
- ✅ تحسين معالجة الأخطاء
- ✅ دعم Supabase access tokens و Discord IDs

### v1.0.0 (2026-08-27)
- ✅ إنشاء Gallery API الأساسي
- ✅ دعم GET, POST, DELETE
- ✅ نظام المصادقة
