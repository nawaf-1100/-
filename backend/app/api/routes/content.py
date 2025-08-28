from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional, Dict
from pydantic import BaseModel
from datetime import datetime

from app.db.database import get_db
from app.models.user import User
from app.models.product import Product, GeneratedContent
from app.api.routes.auth import get_current_user
from app.services.ai_service import AIContentGenerator

router = APIRouter()

# Pydantic models
class ContentGenerationRequest(BaseModel):
    product_id: int
    content_type: str  # description, social_post, email, seo_keywords
    platform: Optional[str] = None  # facebook, instagram, twitter, linkedin
    tone: str = "professional"
    language: str = "ar"
    additional_instructions: Optional[str] = None

class ContentResponse(BaseModel):
    id: int
    content_type: str
    title: Optional[str]
    content: str
    language: str
    tone: str
    keywords: Optional[List[str]]
    target_platform: Optional[str]
    is_approved: bool
    is_published: bool
    scheduled_date: Optional[datetime]
    created_at: datetime
    product_id: int
    
    class Config:
        from_attributes = True

class BulkContentRequest(BaseModel):
    product_ids: List[int]
    content_types: List[str]
    tone: str = "professional"
    language: str = "ar"

class ContentUpdateRequest(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    is_approved: Optional[bool] = None
    is_published: Optional[bool] = None
    scheduled_date: Optional[datetime] = None

# إنشاء مولد المحتوى
ai_generator = AIContentGenerator()

@router.post("/generate", response_model=ContentResponse)
async def generate_content(
    request: ContentGenerationRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """توليد محتوى للمنتج باستخدام الذكاء الاصطناعي"""
    
    # التحقق من وجود المنتج
    product = db.query(Product).filter(
        Product.id == request.product_id,
        Product.owner_id == current_user.id
    ).first()
    
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المنتج غير موجود"
        )
    
    try:
        generated_content = None
        title = None
        keywords = None
        
        if request.content_type == "description":
            # توليد وصف المنتج
            result = await ai_generator.generate_product_description(
                product_name=product.name,
                category=product.category,
                features=product.features or [],
                target_audience=product.target_audience or "عام",
                tone=request.tone,
                language=request.language
            )
            
            generated_content = result.get("long_description", "")
            title = f"وصف المنتج: {product.name}"
            
        elif request.content_type == "social_post":
            # توليد منشور لوسائل التواصل
            description = product.short_description or product.long_description or product.name
            generated_content = await ai_generator.generate_social_media_post(
                product_name=product.name,
                description=description,
                platform=request.platform or "facebook",
                tone=request.tone,
                language=request.language
            )
            title = f"منشور {request.platform or 'وسائل التواصل'}: {product.name}"
            
        elif request.content_type == "email":
            # توليد حملة بريد إلكتروني
            description = product.short_description or product.long_description or product.name
            result = await ai_generator.generate_email_campaign(
                product_name=product.name,
                description=description,
                campaign_type="promotional",
                language=request.language
            )
            
            generated_content = result.get("body", "")
            title = result.get("subject", f"حملة بريدية: {product.name}")
            
        elif request.content_type == "seo_keywords":
            # توليد كلمات مفتاحية
            keywords_list = await ai_generator.generate_seo_keywords(
                product_name=product.name,
                category=product.category,
                language=request.language
            )
            
            generated_content = ", ".join(keywords_list)
            title = f"كلمات مفتاحية: {product.name}"
            keywords = keywords_list
            
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="نوع المحتوى غير مدعوم"
            )
        
        # حفظ المحتوى في قاعدة البيانات
        db_content = GeneratedContent(
            content_type=request.content_type,
            title=title,
            content=generated_content,
            language=request.language,
            tone=request.tone,
            keywords=keywords,
            target_platform=request.platform,
            product_id=product.id,
            user_id=current_user.id
        )
        
        db.add(db_content)
        db.commit()
        db.refresh(db_content)
        
        return ContentResponse.model_validate(db_content)
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"خطأ في توليد المحتوى: {str(e)}"
        )

@router.post("/generate-bulk")
async def generate_bulk_content(
    request: BulkContentRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """توليد محتوى مجمع لعدة منتجات"""
    
    results = []
    errors = []
    
    for product_id in request.product_ids:
        product = db.query(Product).filter(
            Product.id == product_id,
            Product.owner_id == current_user.id
        ).first()
        
        if not product:
            errors.append(f"المنتج {product_id} غير موجود")
            continue
        
        for content_type in request.content_types:
            try:
                content_request = ContentGenerationRequest(
                    product_id=product_id,
                    content_type=content_type,
                    tone=request.tone,
                    language=request.language
                )
                
                content = await generate_content(content_request, current_user, db)
                results.append({
                    "product_id": product_id,
                    "product_name": product.name,
                    "content_type": content_type,
                    "content_id": content.id,
                    "status": "success"
                })
                
            except Exception as e:
                errors.append(f"خطأ في توليد {content_type} للمنتج {product.name}: {str(e)}")
    
    return {
        "message": f"تم توليد {len(results)} محتوى بنجاح",
        "results": results,
        "errors": errors,
        "total_generated": len(results),
        "total_errors": len(errors)
    }

@router.get("/", response_model=List[ContentResponse])
async def get_content_list(
    skip: int = 0,
    limit: int = 100,
    content_type: Optional[str] = None,
    product_id: Optional[int] = None,
    is_approved: Optional[bool] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """الحصول على قائمة المحتوى المولد"""
    
    query = db.query(GeneratedContent).filter(GeneratedContent.user_id == current_user.id)
    
    if content_type:
        query = query.filter(GeneratedContent.content_type == content_type)
    
    if product_id:
        query = query.filter(GeneratedContent.product_id == product_id)
    
    if is_approved is not None:
        query = query.filter(GeneratedContent.is_approved == is_approved)
    
    content_list = query.order_by(GeneratedContent.created_at.desc()).offset(skip).limit(limit).all()
    
    return [ContentResponse.model_validate(content) for content in content_list]

@router.get("/{content_id}", response_model=ContentResponse)
async def get_content(
    content_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """الحصول على محتوى محدد"""
    
    content = db.query(GeneratedContent).filter(
        GeneratedContent.id == content_id,
        GeneratedContent.user_id == current_user.id
    ).first()
    
    if not content:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المحتوى غير موجود"
        )
    
    return ContentResponse.model_validate(content)

@router.put("/{content_id}", response_model=ContentResponse)
async def update_content(
    content_id: int,
    update_request: ContentUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """تحديث المحتوى"""
    
    content = db.query(GeneratedContent).filter(
        GeneratedContent.id == content_id,
        GeneratedContent.user_id == current_user.id
    ).first()
    
    if not content:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المحتوى غير موجود"
        )
    
    # تحديث البيانات
    update_data = update_request.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(content, field, value)
    
    db.commit()
    db.refresh(content)
    
    return ContentResponse.model_validate(content)

@router.delete("/{content_id}")
async def delete_content(
    content_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """حذف المحتوى"""
    
    content = db.query(GeneratedContent).filter(
        GeneratedContent.id == content_id,
        GeneratedContent.user_id == current_user.id
    ).first()
    
    if not content:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المحتوى غير موجود"
        )
    
    db.delete(content)
    db.commit()
    
    return {"message": "تم حذف المحتوى بنجاح"}

@router.get("/stats/overview")
async def get_content_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """إحصائيات المحتوى"""
    
    total_content = db.query(GeneratedContent).filter(
        GeneratedContent.user_id == current_user.id
    ).count()
    
    approved_content = db.query(GeneratedContent).filter(
        GeneratedContent.user_id == current_user.id,
        GeneratedContent.is_approved == True
    ).count()
    
    published_content = db.query(GeneratedContent).filter(
        GeneratedContent.user_id == current_user.id,
        GeneratedContent.is_published == True
    ).count()
    
    # إحصائيات حسب نوع المحتوى
    content_types_stats = db.query(
        GeneratedContent.content_type,
        db.func.count(GeneratedContent.id)
    ).filter(
        GeneratedContent.user_id == current_user.id
    ).group_by(GeneratedContent.content_type).all()
    
    content_by_type = {content_type: count for content_type, count in content_types_stats}
    
    return {
        "total_content": total_content,
        "approved_content": approved_content,
        "published_content": published_content,
        "pending_approval": total_content - approved_content,
        "content_by_type": content_by_type
    }