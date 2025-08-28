import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Zap,
  Calendar,
  BarChart3,
  Users,
  CheckCircle,
  ArrowLeft,
  Sparkles,
  Target,
  Globe,
  Smartphone
} from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: Zap,
      title: 'توليد محتوى ذكي',
      description: 'إنشاء أوصاف منتجات ومحتوى تسويقي احترافي باستخدام أحدث تقنيات الذكاء الاصطناعي',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      icon: Calendar,
      title: 'جدولة المحتوى',
      description: 'تنظيم ونشر المحتوى على وسائل التواصل الاجتماعي مع تكامل Google Calendar',
      gradient: 'from-green-500 to-teal-600'
    },
    {
      icon: BarChart3,
      title: 'تحليلات متقدمة',
      description: 'قياس أداء المحتوى والحملات التسويقية مع تقارير تفصيلية',
      gradient: 'from-orange-500 to-red-600'
    },
    {
      icon: Target,
      title: 'استهداف دقيق',
      description: 'تخصيص المحتوى حسب الجمهور المستهدف ومنصات التواصل المختلفة',
      gradient: 'from-pink-500 to-rose-600'
    }
  ];

  const benefits = [
    'توفير الوقت والجهد في إنشاء المحتوى',
    'زيادة معدل التحويل والمبيعات',
    'تحسين الوصول والتفاعل على وسائل التواصل',
    'محتوى متوافق مع معايير SEO',
    'دعم اللغة العربية بشكل كامل',
    'تكامل مع أدوات التسويق الرقمي'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">مولد المحتوى</h1>
                <p className="text-xs text-gray-500">بالذكاء الاصطناعي</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 space-x-reverse">
              <Link
                href="/login"
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                تسجيل الدخول
              </Link>
              <Link
                href="/register"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
              >
                ابدأ الآن
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              مستقبل التسويق الرقمي
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                بالذكاء الاصطناعي
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              منصة متكاملة لتوليد المحتوى التسويقي المخصص للمتاجر الإلكترونية
              مع تكامل فعّال مع أدوات الإنتاجية مثل Google Calendar
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/register"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                ابدأ مجاناً الآن
                <ArrowLeft className="inline w-5 h-5 mr-2" />
              </Link>
              
              <Link
                href="/demo"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                شاهد العرض التوضيحي
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ميزات متقدمة لنجاح متجرك
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              كل ما تحتاجه لإنشاء محتوى تسويقي احترافي وزيادة مبيعاتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                لماذا تختار منصتنا؟
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                نساعدك في تحويل منتجاتك إلى قصص مقنعة تجذب العملاء وتزيد المبيعات
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center space-x-3 space-x-reverse"
                  >
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center space-x-3 space-x-reverse mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">تقرير الأداء</h3>
                    <p className="text-sm text-gray-500">الشهر الحالي</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">المحتوى المولد</span>
                    <span className="font-bold text-green-600">+127%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">معدل التفاعل</span>
                    <span className="font-bold text-blue-600">+89%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">المبيعات</span>
                    <span className="font-bold text-purple-600">+156%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              ابدأ رحلتك نحو النجاح اليوم
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              انضم إلى آلاف التجار الذين يستخدمون منصتنا لتطوير أعمالهم
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/register"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                ابدأ مجاناً
                <ArrowLeft className="inline w-5 h-5 mr-2" />
              </Link>
              
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                تواصل معنا
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 space-x-reverse mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">مولد المحتوى</span>
              </div>
              <p className="text-gray-400">
                منصة متكاملة لتوليد المحتوى التسويقي بالذكاء الاصطناعي
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">المنتج</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/features" className="hover:text-white transition-colors">الميزات</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">الأسعار</Link></li>
                <li><Link href="/demo" className="hover:text-white transition-colors">العرض التوضيحي</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">الدعم</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white transition-colors">المساعدة</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">تواصل معنا</Link></li>
                <li><Link href="/docs" className="hover:text-white transition-colors">التوثيق</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">الشركة</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">من نحن</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">المدونة</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 مولد المحتوى بالذكاء الاصطناعي. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;