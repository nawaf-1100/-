# مولد المحتوى بالذكاء الاصطناعي

منصة متكاملة لتوليد المحتوى التسويقي للمتاجر الإلكترونية باستخدام تقنيات الذكاء الاصطناعي مع تكامل فعّال مع أدوات الإنتاجية مثل Google Calendar.

## 🚀 المميزات الرئيسية

### 🤖 توليد محتوى ذكي
- إنشاء أوصاف منتجات احترافية باللغة العربية
- توليد منشورات لوسائل التواصل الاجتماعي
- إنشاء حملات بريد إلكتروني تسويقية
- توليد كلمات مفتاحية لتحسين محركات البحث (SEO)

### 📅 تكامل Google Calendar
- جدولة المحتوى والمنشورات
- إنشاء تقويم محتوى شامل
- تذكيرات تلقائية للمهام
- تنظيم الحملات التسويقية

### 📊 تحليلات متقدمة
- تتبع أداء المحتوى
- إحصائيات مفصلة
- تقارير شاملة
- مؤشرات الأداء الرئيسية

### 🔐 أمان وحماية
- نظام مصادقة متقدم
- تشفير البيانات
- حماية API
- إدارة الصلاحيات

## 🛠 التقنيات المستخدمة

### Backend
- **FastAPI** - إطار عمل Python سريع وحديث
- **SQLAlchemy** - ORM لإدارة قاعدة البيانات
- **PostgreSQL** - قاعدة بيانات قوية ومرنة
- **Redis** - نظام تخزين مؤقت سريع
- **OpenAI API** - تكامل مع نماذج الذكاء الاصطناعي
- **Google Calendar API** - تكامل مع تقويم Google

### Frontend
- **Next.js** - إطار عمل React للتطبيقات الحديثة
- **TypeScript** - لغة برمجة مطورة من JavaScript
- **Tailwind CSS** - مكتبة تصميم حديثة ومرنة
- **Framer Motion** - مكتبة الحركات والتفاعلات
- **React Hook Form** - إدارة النماذج بكفاءة

### DevOps
- **Docker** - حاويات التطبيقات
- **Docker Compose** - تنسيق الخدمات
- **Nginx** - خادم ويب وموزع الأحمال
- **GitHub Actions** - التكامل والنشر المستمر

## 📦 التثبيت والتشغيل

### المتطلبات الأساسية
- Docker و Docker Compose
- Node.js 18+
- Python 3.11+
- Git

### 1. استنساخ المشروع
```bash
git clone <repository-url>
cd ai-content-generator
```

### 2. إعداد متغيرات البيئة
```bash
cp .env.example .env
# قم بتعديل الملف .env وإضافة المفاتيح المطلوبة
```

### 3. التشغيل السريع باستخدام Docker
```bash
# بناء وتشغيل جميع الخدمات
make build
make start

# أو باستخدام Docker Compose مباشرة
docker-compose up -d
```

### 4. التطوير المحلي
```bash
# تثبيت التبعيات
make install

# تشغيل خوادم التطوير
make dev
```

## 🔧 إعداد Google Calendar API

### 1. إنشاء مشروع في Google Cloud Console
1. اذهب إلى [Google Cloud Console](https://console.cloud.google.com/)
2. أنشئ مشروع جديد أو اختر مشروع موجود
3. فعّل Google Calendar API

### 2. إنشاء أوراق اعتماد
1. اذهب إلى "APIs & Services" > "Credentials"
2. انقر على "Create Credentials" > "OAuth 2.0 Client IDs"
3. اختر "Desktop application"
4. حمّل ملف JSON واحفظه كـ `credentials.json` في المجلد الرئيسي

### 3. إعداد OpenAI API
1. احصل على مفتاح API من [OpenAI](https://platform.openai.com/api-keys)
2. أضف المفتاح إلى ملف `.env`:
```env
OPENAI_API_KEY=your-openai-api-key-here
```

## 🚀 الاستخدام

### 1. إنشاء حساب
- انتقل إلى `http://localhost:3000/register`
- املأ البيانات المطلوبة
- تأكد من بريدك الإلكتروني

### 2. إضافة منتجات
- اذهب إلى قسم "المنتجات"
- انقر على "إضافة منتج جديد"
- املأ تفاصيل المنتج

### 3. توليد المحتوى
- اختر منتج من قائمة المنتجات
- انقر على "توليد محتوى"
- اختر نوع المحتوى المطلوب
- انتظر حتى يتم التوليد

### 4. جدولة المحتوى
- اذهب إلى قسم "التقويم"
- اختر المحتوى المراد جدولته
- حدد التاريخ والوقت
- سيتم إنشاء حدث في Google Calendar

## 📚 وثائق API

بعد تشغيل الخادم، يمكنك الوصول إلى وثائق API التفاعلية:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 🧪 الاختبارات

```bash
# تشغيل جميع الاختبارات
make test

# اختبارات Backend فقط
cd backend && python -m pytest

# اختبارات Frontend فقط
npm run test
```

## 🔍 فحص الكود

```bash
# فحص جودة الكود
make lint

# تنسيق الكود
cd backend && python -m black app/
npm run format
```

## 📊 المراقبة والسجلات

```bash
# عرض سجلات جميع الخدمات
make logs

# سجلات Backend فقط
make logs-backend

# سجلات Frontend فقط
make logs-frontend

# فحص حالة الخدمات
make health
```

## 🔄 النسخ الاحتياطي والاستعادة

```bash
# إنشاء نسخة احتياطية
make backup

# استعادة من نسخة احتياطية
make restore BACKUP_FILE=backup_20240101_120000.sql
```

## 🚀 النشر في الإنتاج

### 1. إعداد خادم الإنتاج
```bash
# تحديث متغيرات البيئة للإنتاج
export DEBUG=False
export SECRET_KEY=your-production-secret-key

# بناء وتشغيل خدمات الإنتاج
docker-compose --profile production up -d
```

### 2. إعداد HTTPS (اختياري)
1. احصل على شهادة SSL
2. ضع الملفات في مجلد `ssl/`
3. فعّل إعدادات HTTPS في `nginx.conf`

## 🤝 المساهمة

نرحب بمساهماتكم! يرجى اتباع الخطوات التالية:

1. Fork المشروع
2. إنشاء فرع للميزة الجديدة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push إلى الفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT. انظر ملف `LICENSE` لمزيد من التفاصيل.

## 📞 الدعم والتواصل

- 📧 البريد الإلكتروني: support@ai-content-generator.com
- 💬 Discord: [رابط الخادم]
- 📱 تويتر: [@AIContentGen]
- 🌐 الموقع: [https://ai-content-generator.com]

## 🎯 الخطط المستقبلية

- [ ] دعم المزيد من اللغات
- [ ] تكامل مع منصات التجارة الإلكترونية
- [ ] إضافة محرر محتوى متقدم
- [ ] تطبيق الهاتف المحمول
- [ ] تحليلات أكثر تفصيلاً
- [ ] نظام القوالب المخصصة

---

**تم تطويره بـ ❤️ للمجتمع العربي**