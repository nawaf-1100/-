#!/bin/bash

# AI Content Generator - Quick Start Script

echo "🚀 مرحباً بك في مولد المحتوى بالذكاء الاصطناعي"
echo "================================================"

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker غير مثبت. يرجى تثبيت Docker أولاً."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose غير مثبت. يرجى تثبيت Docker Compose أولاً."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 إنشاء ملف البيئة (.env)..."
    cp .env.example .env
    echo "✅ تم إنشاء ملف .env. يرجى تحديث المتغيرات حسب الحاجة."
fi

# Start the services
echo "🐳 بدء تشغيل الخدمات..."
docker-compose up -d db redis

echo "⏳ انتظار تشغيل قاعدة البيانات..."
sleep 10

echo "🚀 تشغيل التطبيق..."
docker-compose up -d

echo ""
echo "✅ تم تشغيل التطبيق بنجاح!"
echo ""
echo "🌐 الروابط المتاحة:"
echo "   - التطبيق الرئيسي: http://localhost:3000"
echo "   - API الخلفي: http://localhost:8000"
echo "   - وثائق API: http://localhost:8000/docs"
echo ""
echo "📊 لمراقبة الخدمات:"
echo "   docker-compose logs -f"
echo ""
echo "🛑 لإيقاف الخدمات:"
echo "   docker-compose down"
echo ""
echo "💡 للحصول على المساعدة:"
echo "   make help"
echo ""
echo "🎉 استمتع باستخدام المنصة!"