from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel

from app.db.database import get_db
from app.models.user import User
from app.models.product import Product
from app.api.routes.auth import get_current_user

router = APIRouter()

# Pydantic models
class ProductCreate(BaseModel):
    name: str
    category: str
    price: Optional[float] = None
    currency: str = "USD"
    short_description: Optional[str] = None
    long_description: Optional[str] = None
    features: Optional[List[str]] = None
    specifications: Optional[dict] = None
    main_image_url: Optional[str] = None
    gallery_images: Optional[List[str]] = None
    tags: Optional[List[str]] = None
    target_audience: Optional[str] = None
    brand: Optional[str] = None
    in_stock: bool = True
    stock_quantity: Optional[int] = None

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    currency: Optional[str] = None
    short_description: Optional[str] = None
    long_description: Optional[str] = None
    features: Optional[List[str]] = None
    specifications: Optional[dict] = None
    main_image_url: Optional[str] = None
    gallery_images: Optional[List[str]] = None
    tags: Optional[List[str]] = None
    target_audience: Optional[str] = None
    brand: Optional[str] = None
    is_active: Optional[bool] = None
    in_stock: Optional[bool] = None
    stock_quantity: Optional[int] = None

class ProductResponse(BaseModel):
    id: int
    name: str
    category: str
    price: Optional[float]
    currency: str
    short_description: Optional[str]
    long_description: Optional[str]
    features: Optional[List[str]]
    specifications: Optional[dict]
    main_image_url: Optional[str]
    gallery_images: Optional[List[str]]
    tags: Optional[List[str]]
    target_audience: Optional[str]
    brand: Optional[str]
    is_active: bool
    in_stock: bool
    stock_quantity: Optional[int]
    created_at: str
    updated_at: Optional[str]
    
    class Config:
        from_attributes = True

@router.post("/", response_model=ProductResponse)
async def create_product(
    product: ProductCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """إنشاء منتج جديد"""
    
    db_product = Product(
        **product.model_dump(),
        owner_id=current_user.id
    )
    
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    
    return ProductResponse.model_validate(db_product)

@router.get("/", response_model=List[ProductResponse])
async def get_products(
    skip: int = 0,
    limit: int = 100,
    category: Optional[str] = None,
    is_active: Optional[bool] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """الحصول على قائمة المنتجات للمستخدم الحالي"""
    
    query = db.query(Product).filter(Product.owner_id == current_user.id)
    
    if category:
        query = query.filter(Product.category == category)
    
    if is_active is not None:
        query = query.filter(Product.is_active == is_active)
    
    products = query.offset(skip).limit(limit).all()
    
    return [ProductResponse.model_validate(product) for product in products]

@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """الحصول على منتج محدد"""
    
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.owner_id == current_user.id
    ).first()
    
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المنتج غير موجود"
        )
    
    return ProductResponse.model_validate(product)

@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: int,
    product_update: ProductUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """تحديث منتج"""
    
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.owner_id == current_user.id
    ).first()
    
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المنتج غير موجود"
        )
    
    # تحديث البيانات
    update_data = product_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(product, field, value)
    
    db.commit()
    db.refresh(product)
    
    return ProductResponse.model_validate(product)

@router.delete("/{product_id}")
async def delete_product(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """حذف منتج"""
    
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.owner_id == current_user.id
    ).first()
    
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المنتج غير موجود"
        )
    
    db.delete(product)
    db.commit()
    
    return {"message": "تم حذف المنتج بنجاح"}

@router.get("/categories/list")
async def get_categories(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """الحصول على قائمة فئات المنتجات للمستخدم"""
    
    categories = db.query(Product.category).filter(
        Product.owner_id == current_user.id
    ).distinct().all()
    
    return [category[0] for category in categories if category[0]]

@router.get("/stats/overview")
async def get_products_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """إحصائيات المنتجات"""
    
    total_products = db.query(Product).filter(Product.owner_id == current_user.id).count()
    active_products = db.query(Product).filter(
        Product.owner_id == current_user.id,
        Product.is_active == True
    ).count()
    in_stock_products = db.query(Product).filter(
        Product.owner_id == current_user.id,
        Product.in_stock == True
    ).count()
    
    categories_count = db.query(Product.category).filter(
        Product.owner_id == current_user.id
    ).distinct().count()
    
    return {
        "total_products": total_products,
        "active_products": active_products,
        "in_stock_products": in_stock_products,
        "categories_count": categories_count,
        "inactive_products": total_products - active_products,
        "out_of_stock_products": total_products - in_stock_products
    }