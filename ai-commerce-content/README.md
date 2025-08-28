AI Commerce Content - مولّد محتوى المنتجات مع تكامل Google Calendar

التشغيل المحلي

1) أنشئ ملف بيئة:

انسخ `.env.example` إلى `.env.local` واملأ القيم:

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

OPENAI_API_KEY=your_openai_api_key
```

ملاحظات Google OAuth:
- أنشئ Credentials من Google Cloud Console (OAuth 2.0 Client ID).
- ضع Authorized redirect URI:
  `http://localhost:3000/api/auth/callback/google`
- فعّل نطاق `https://www.googleapis.com/auth/calendar.events`.

2) ثبّت الحزم وشغّل التطبيق:

```
npm install
npm run dev
```

3) تسجيل الدخول:
- استخدم زر "تسجيل الدخول عبر Google" في الصفحة الرئيسية.
- بعد التوليد، يمكنك إنشاء حدث في التقويم يتضمن المحتوى كنص.

بنية المشروع
- API الذكاء الاصطناعي: `src/app/api/generate/route.ts`
- مصادقة NextAuth: `src/app/api/auth/[...nextauth]/route.ts`, إعدادات: `src/lib/auth.ts`
- تقويم Google: `src/app/api/calendar/create/route.ts`
- الواجهة: `src/components/GeneratorForm.tsx`, `src/components/AuthButtons.tsx`, و `src/app/page.tsx`
