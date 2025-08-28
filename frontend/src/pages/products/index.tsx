import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Package,
  Tag,
  DollarSign
} from 'lucide-react';
import Layout from '@/components/Layout/Layout';
import { Product } from '@/types';
import { apiClient } from '@/utils/api';
import toast from 'react-hot-toast';

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getProducts();
      setProducts(data);
    } catch (error) {
      toast.error('خطأ في جلب المنتجات');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await apiClient.getProductCategories();
      setCategories(data);
    } catch (error) {
      console.error('خطأ في جلب الفئات:', error);
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      return;
    }

    try {
      await apiClient.deleteProduct(productId);
      setProducts(products.filter(p => p.id !== productId));
      toast.success('تم حذف المنتج بنجاح');
    } catch (error) {
      toast.error('خطأ في حذف المنتج');
      console.error(error);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
    <Layout title="المنتجات">
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">المنتجات</h1>
            <p className="text-gray-600 mt-2">إدارة منتجاتك وتوليد المحتوى لها</p>
          </div>
          
          <Link
            href="/products/create"
            className="btn-primary flex items-center space-x-2 space-x-reverse"
          >
            <Plus className="w-5 h-5" />
            <span>إضافة منتج</span>
          </Link>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card"
        >
          <div className="card-body">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="البحث في المنتجات..."
                    className="form-input pr-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="md:w-64">
                <select
                  className="form-input"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">جميع الفئات</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="card hover:shadow-lg transition-all duration-300"
              >
                {/* Product Image */}
                <div className="relative h-48 bg-gray-100 rounded-t-xl overflow-hidden">
                  {product.main_image_url ? (
                    <img
                      src={product.main_image_url}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                  
                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      product.is_active 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.is_active ? 'نشط' : 'غير نشط'}
                    </span>
                  </div>

                  {/* Actions Menu */}
                  <div className="absolute top-3 left-3">
                    <div className="relative group">
                      <button className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
                        <MoreVertical className="w-4 h-4 text-gray-600" />
                      </button>
                      
                      <div className="absolute left-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                        <Link
                          href={`/products/${product.id}`}
                          className="flex items-center space-x-2 space-x-reverse px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Eye className="w-4 h-4" />
                          <span>عرض</span>
                        </Link>
                        <Link
                          href={`/products/${product.id}/edit`}
                          className="flex items-center space-x-2 space-x-reverse px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Edit className="w-4 h-4" />
                          <span>تعديل</span>
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="w-full flex items-center space-x-2 space-x-reverse px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>حذف</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="card-body">
                  <div className="mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
                      {product.name}
                    </h3>
                    <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500">
                      <Tag className="w-4 h-4" />
                      <span>{product.category}</span>
                    </div>
                  </div>

                  {product.short_description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {product.short_description}
                    </p>
                  )}

                  {/* Price and Stock */}
                  <div className="flex justify-between items-center mb-4">
                    {product.price && (
                      <div className="flex items-center space-x-1 space-x-reverse text-green-600">
                        <DollarSign className="w-4 h-4" />
                        <span className="font-semibold">
                          {product.price} {product.currency}
                        </span>
                      </div>
                    )}
                    
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      product.in_stock 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.in_stock ? 'متوفر' : 'غير متوفر'}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 space-x-reverse">
                    <Link
                      href={`/generate?product_id=${product.id}`}
                      className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                      توليد محتوى
                    </Link>
                    <Link
                      href={`/products/${product.id}`}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      عرض
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center py-16"
          >
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {searchTerm || selectedCategory ? 'لا توجد منتجات مطابقة' : 'لا توجد منتجات'}
            </h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || selectedCategory 
                ? 'جرب تغيير مصطلح البحث أو الفئة'
                : 'ابدأ بإضافة منتجك الأول لتوليد محتوى رائع له'
              }
            </p>
            {!searchTerm && !selectedCategory && (
              <Link
                href="/products/create"
                className="btn-primary inline-flex items-center space-x-2 space-x-reverse"
              >
                <Plus className="w-5 h-5" />
                <span>إضافة منتج جديد</span>
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </Layout>
  );
};

export default ProductsPage;