from sqlalchemy import Column, Integer, String, Text, Float, DateTime, Boolean, ForeignKey, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.database import Base

class Product(Base):
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    category = Column(String, nullable=False)
    price = Column(Float, nullable=True)
    currency = Column(String, default="USD")
    
    # الأوصاف
    short_description = Column(Text, nullable=True)
    long_description = Column(Text, nullable=True)
    features = Column(JSON, nullable=True)  # قائمة بالمميزات
    specifications = Column(JSON, nullable=True)  # المواصفات التقنية
    
    # الصور والوسائط
    main_image_url = Column(String, nullable=True)
    gallery_images = Column(JSON, nullable=True)  # قائمة بروابط الصور
    
    # معلومات التسويق
    tags = Column(JSON, nullable=True)  # الكلمات المفتاحية
    target_audience = Column(String, nullable=True)
    brand = Column(String, nullable=True)
    
    # حالة المنتج
    is_active = Column(Boolean, default=True)
    in_stock = Column(Boolean, default=True)
    stock_quantity = Column(Integer, nullable=True)
    
    # تواريخ
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # العلاقات
    owner_id = Column(Integer, ForeignKey("users.id"))
    owner = relationship("User", back_populates="products")
    generated_content = relationship("GeneratedContent", back_populates="product")

class GeneratedContent(Base):
    __tablename__ = "generated_content"
    
    id = Column(Integer, primary_key=True, index=True)
    content_type = Column(String, nullable=False)  # description, social_post, email, etc.
    title = Column(String, nullable=True)
    content = Column(Text, nullable=False)
    language = Column(String, default="ar")
    tone = Column(String, default="professional")  # professional, casual, friendly, etc.
    
    # معلومات إضافية
    keywords = Column(JSON, nullable=True)
    target_platform = Column(String, nullable=True)  # facebook, instagram, email, website
    
    # حالة المحتوى
    is_approved = Column(Boolean, default=False)
    is_published = Column(Boolean, default=False)
    scheduled_date = Column(DateTime(timezone=True), nullable=True)
    
    # تواريخ
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # العلاقات
    product_id = Column(Integer, ForeignKey("products.id"))
    product = relationship("Product", back_populates="generated_content")
    
    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="generated_content")