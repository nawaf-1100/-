import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Home,
  Package,
  FileText,
  Calendar,
  BarChart3,
  Settings,
  HelpCircle,
  Zap,
  PlusCircle,
  Users,
  Target
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onClose }) => {
  const router = useRouter();

  const navigationItems = [
    {
      category: 'الرئيسية',
      items: [
        { href: '/dashboard', label: 'لوحة التحكم', icon: Home },
        { href: '/products', label: 'المنتجات', icon: Package },
        { href: '/content', label: 'المحتوى المولد', icon: FileText },
      ]
    },
    {
      category: 'الأدوات',
      items: [
        { href: '/generate', label: 'توليد محتوى', icon: Zap },
        { href: '/calendar', label: 'التقويم', icon: Calendar },
        { href: '/analytics', label: 'التحليلات', icon: BarChart3 },
      ]
    },
    {
      category: 'الإدارة',
      items: [
        { href: '/campaigns', label: 'الحملات', icon: Target },
        { href: '/team', label: 'الفريق', icon: Users },
        { href: '/settings', label: 'الإعدادات', icon: Settings },
      ]
    }
  ];

  const quickActions = [
    { href: '/products/create', label: 'إضافة منتج', icon: PlusCircle, color: 'text-green-600' },
    { href: '/generate', label: 'توليد محتوى', icon: Zap, color: 'text-blue-600' },
    { href: '/calendar/create', label: 'جدولة محتوى', icon: Calendar, color: 'text-purple-600' },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">مولد المحتوى</h2>
                <p className="text-xs text-gray-500">بالذكاء الاصطناعي</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto py-4">
            {/* Quick Actions */}
            <div className="px-4 mb-6">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                إجراءات سريعة
              </h3>
              <div className="space-y-2">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.href}
                      href={action.href}
                      className="flex items-center space-x-3 space-x-reverse p-2 rounded-lg hover:bg-gray-50 transition-colors group"
                      onClick={onClose}
                    >
                      <Icon className={`w-5 h-5 ${action.color} group-hover:scale-110 transition-transform`} />
                      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                        {action.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Main Navigation */}
            {navigationItems.map((category) => (
              <div key={category.category} className="px-4 mb-6">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  {category.category}
                </h3>
                <nav className="space-y-1">
                  {category.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = router.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center space-x-3 space-x-reverse p-3 rounded-lg transition-all duration-200 ${
                          isActive
                            ? 'bg-primary-50 text-primary-700 border-r-4 border-primary-600 shadow-sm'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                        }`}
                        onClick={onClose}
                      >
                        <Icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-gray-500'}`} />
                        <span className="text-sm font-medium">{item.label}</span>
                        {isActive && (
                          <div className="mr-auto w-2 h-2 bg-primary-600 rounded-full"></div>
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="bg-gradient-primary rounded-lg p-4 text-white">
              <div className="flex items-center space-x-2 space-x-reverse mb-2">
                <Zap className="w-5 h-5" />
                <span className="font-semibold text-sm">الإصدار المتقدم</span>
              </div>
              <p className="text-xs text-blue-100 mb-3">
                احصل على ميزات متقدمة لتوليد المحتوى
              </p>
              <button className="w-full bg-white text-primary-600 text-xs font-semibold py-2 px-3 rounded-md hover:bg-gray-50 transition-colors">
                ترقية الآن
              </button>
            </div>

            <Link
              href="/help"
              className="flex items-center space-x-2 space-x-reverse mt-4 p-2 text-gray-500 hover:text-primary-600 transition-colors"
              onClick={onClose}
            >
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm">المساعدة والدعم</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;