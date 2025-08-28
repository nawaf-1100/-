import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Package,
  FileText,
  Calendar,
  TrendingUp,
  Users,
  Zap,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import Layout from '@/components/Layout/Layout';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/utils/api';
import { ProductStats, ContentStats } from '@/types';

const Dashboard = () => {
  const { user } = useAuth();
  const [productStats, setProductStats] = useState<ProductStats | null>(null);
  const [contentStats, setContentStats] = useState<ContentStats | null>(null);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [productsData, contentData, eventsData] = await Promise.all([
        apiClient.getProductStats(),
        apiClient.getContentStats(),
        apiClient.getUpcomingEvents({ days_ahead: 7 }).catch(() => ({ events: [] }))
      ]);
      
      setProductStats(productsData);
      setContentStats(contentData);
      setUpcomingEvents(eventsData.events || []);
    } catch (error) {
      console.error('خطأ في جلب بيانات لوحة التحكم:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'إجمالي المنتجات',
      value: productStats?.total_products || 0,
      change: '+12%',
      changeType: 'positive',
      icon: Package,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'المحتوى المولد',
      value: contentStats?.total_content || 0,
      change: '+23%',
      changeType: 'positive',
      icon: FileText,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'المحتوى المعتمد',
      value: contentStats?.approved_content || 0,
      change: '+8%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'الأحداث القادمة',
      value: upcomingEvents.length,
      change: '+15%',
      changeType: 'positive',
      icon: Calendar,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const quickActions = [
    {
      title: 'إضافة منتج جديد',
      description: 'أضف منتج جديد وابدأ في توليد المحتوى',
      icon: Plus,
      href: '/products/create',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'توليد محتوى',
      description: 'استخدم الذكاء الاصطناعي لتوليد محتوى جديد',
      icon: Zap,
      href: '/generate',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'جدولة المحتوى',
      description: 'نظم ونشر المحتوى على التقويم',
      icon: Calendar,
      href: '/calendar',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'عرض التحليلات',
      description: 'تابع أداء المحتوى والحملات',
      icon: BarChart3,
      href: '/analytics',
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'content_generated',
      title: 'تم توليد وصف منتج جديد',
      description: 'وصف لمنتج "هاتف ذكي متطور"',
      time: 'منذ 5 دقائق',
      icon: FileText,
      color: 'text-green-600'
    },
    {
      id: 2,
      type: 'product_added',
      title: 'تمت إضافة منتج جديد',
      description: 'منتج "ساعة ذكية رياضية"',
      time: 'منذ ساعة',
      icon: Package,
      color: 'text-blue-600'
    },
    {
      id: 3,
      type: 'content_scheduled',
      title: 'تم جدولة منشور اجتماعي',
      description: 'منشور فيسبوك لمنتج الساعة الذكية',
      time: 'منذ ساعتين',
      icon: Calendar,
      color: 'text-purple-600'
    }
  ];

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-96">
          <div className="loading-dots">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="لوحة التحكم">
      <div className="space-y-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                مرحباً، {user?.full_name}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                إليك نظرة سريعة على نشاطك اليوم
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center">
                <TrendingUp className="w-12 h-12" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card hover:shadow-xl transition-all duration-300"
              >
                <div className="card-body">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        {stat.changeType === 'positive' ? (
                          <ArrowUpRight className="w-4 h-4 text-green-500 ml-1" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-red-500 ml-1" />
                        )}
                        <span className={`text-sm font-medium ${
                          stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card"
        >
          <div className="card-header">
            <h2 className="text-xl font-bold text-gray-900">إجراءات سريعة</h2>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.a
                    key={action.title}
                    href={action.href}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="block p-6 rounded-xl border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md group"
                  >
                    <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="lg:col-span-2 card"
          >
            <div className="card-header">
              <h2 className="text-xl font-bold text-gray-900">النشاط الأخير</h2>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                {recentActivity.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div key={activity.id} className="flex items-start space-x-4 space-x-reverse p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className={`w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-5 h-5 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900">{activity.title}</p>
                        <p className="text-sm text-gray-600">{activity.description}</p>
                        <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="text-xl font-bold text-gray-900">الأحداث القادمة</h2>
            </div>
            <div className="card-body">
              {upcomingEvents.length > 0 ? (
                <div className="space-y-4">
                  {upcomingEvents.slice(0, 5).map((event, index) => (
                    <div key={index} className="flex items-center space-x-3 space-x-reverse p-3 rounded-lg bg-gray-50">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {event.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(event.start_time).toLocaleDateString('ar-SA')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">لا توجد أحداث قادمة</p>
                  <a
                    href="/calendar"
                    className="text-blue-600 hover:text-blue-500 text-sm font-medium mt-2 inline-block"
                  >
                    إنشاء حدث جديد
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Content Performance Overview */}
        {contentStats && Object.keys(contentStats.content_by_type).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="card"
          >
            <div className="card-header">
              <h2 className="text-xl font-bold text-gray-900">نظرة عامة على المحتوى</h2>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(contentStats.content_by_type).map(([type, count]) => {
                  const typeLabels: { [key: string]: string } = {
                    description: 'أوصاف المنتجات',
                    social_post: 'منشورات اجتماعية',
                    email: 'حملات بريدية',
                    seo_keywords: 'كلمات مفتاحية'
                  };
                  
                  return (
                    <div key={type} className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900">{count}</p>
                      <p className="text-sm text-gray-600">{typeLabels[type] || type}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;