from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional, Dict
from pydantic import BaseModel
from datetime import datetime, timedelta

from app.db.database import get_db
from app.models.user import User
from app.models.product import Product, GeneratedContent
from app.api.routes.auth import get_current_user
from app.services.google_calendar_service import GoogleCalendarService

router = APIRouter()

# Pydantic models
class CalendarEventRequest(BaseModel):
    title: str
    description: str
    start_time: datetime
    duration_minutes: int = 60
    calendar_id: str = "primary"

class SocialMediaScheduleRequest(BaseModel):
    content_ids: List[int]
    start_date: datetime
    calendar_id: str = "primary"

class ContentCalendarRequest(BaseModel):
    product_ids: List[int]
    start_date: datetime
    calendar_id: str = "primary"

class CalendarEventResponse(BaseModel):
    event_id: str
    html_link: str
    status: str

# إنشاء خدمة التقويم
try:
    calendar_service = GoogleCalendarService()
except Exception as e:
    calendar_service = None
    print(f"تحذير: لا يمكن تهيئة خدمة Google Calendar: {str(e)}")

@router.post("/create-event", response_model=CalendarEventResponse)
async def create_calendar_event(
    request: CalendarEventRequest,
    current_user: User = Depends(get_current_user)
):
    """إنشاء حدث في التقويم"""
    
    if not calendar_service:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="خدمة Google Calendar غير متاحة"
        )
    
    try:
        result = await calendar_service.create_content_schedule_event(
            title=request.title,
            description=request.description,
            start_time=request.start_time,
            duration_minutes=request.duration_minutes,
            calendar_id=request.calendar_id
        )
        
        return CalendarEventResponse(**result)
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"خطأ في إنشاء الحدث: {str(e)}"
        )

@router.post("/schedule-social-posts")
async def schedule_social_media_posts(
    request: SocialMediaScheduleRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """جدولة منشورات وسائل التواصل الاجتماعي"""
    
    if not calendar_service:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="خدمة Google Calendar غير متاحة"
        )
    
    # الحصول على المحتوى
    content_list = db.query(GeneratedContent).filter(
        GeneratedContent.id.in_(request.content_ids),
        GeneratedContent.user_id == current_user.id,
        GeneratedContent.content_type == "social_post"
    ).all()
    
    if not content_list:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="لا توجد منشورات للجدولة"
        )
    
    # تحضير بيانات المنشورات
    posts = []
    for content in content_list:
        posts.append({
            "platform": content.target_platform or "وسائل التواصل",
            "content": content.content,
            "title": content.title
        })
    
    try:
        scheduled_events = await calendar_service.schedule_social_media_posts(
            posts=posts,
            start_date=request.start_date,
            calendar_id=request.calendar_id
        )
        
        # تحديث المحتوى بتاريخ الجدولة
        for i, content in enumerate(content_list):
            if i < len(scheduled_events):
                event_time = datetime.fromisoformat(scheduled_events[i]["scheduled_time"])
                content.scheduled_date = event_time
        
        db.commit()
        
        return {
            "message": f"تم جدولة {len(scheduled_events)} منشور بنجاح",
            "scheduled_events": scheduled_events
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"خطأ في جدولة المنشورات: {str(e)}"
        )

@router.post("/create-content-calendar")
async def create_content_calendar(
    request: ContentCalendarRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """إنشاء تقويم محتوى شامل"""
    
    if not calendar_service:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="خدمة Google Calendar غير متاحة"
        )
    
    # الحصول على المنتجات
    products = db.query(Product).filter(
        Product.id.in_(request.product_ids),
        Product.owner_id == current_user.id
    ).all()
    
    if not products:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="لا توجد منتجات لإنشاء التقويم"
        )
    
    # تحضير بيانات المنتجات
    products_data = []
    for product in products:
        products_data.append({
            "name": product.name,
            "category": product.category,
            "id": product.id
        })
    
    try:
        content_calendar = await calendar_service.create_content_calendar(
            products=products_data,
            start_date=request.start_date,
            calendar_id=request.calendar_id
        )
        
        return content_calendar
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"خطأ في إنشاء تقويم المحتوى: {str(e)}"
        )

@router.get("/upcoming-events")
async def get_upcoming_events(
    days_ahead: int = 7,
    calendar_id: str = "primary",
    current_user: User = Depends(get_current_user)
):
    """الحصول على الأحداث القادمة"""
    
    if not calendar_service:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="خدمة Google Calendar غير متاحة"
        )
    
    try:
        upcoming_events = await calendar_service.get_upcoming_events(
            days_ahead=days_ahead,
            calendar_id=calendar_id
        )
        
        return {
            "events": upcoming_events,
            "total_events": len(upcoming_events),
            "days_ahead": days_ahead
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"خطأ في جلب الأحداث: {str(e)}"
        )

@router.delete("/event/{event_id}")
async def delete_calendar_event(
    event_id: str,
    calendar_id: str = "primary",
    current_user: User = Depends(get_current_user)
):
    """حذف حدث من التقويم"""
    
    if not calendar_service:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="خدمة Google Calendar غير متاحة"
        )
    
    try:
        success = await calendar_service.delete_event(
            event_id=event_id,
            calendar_id=calendar_id
        )
        
        if success:
            return {"message": "تم حذف الحدث بنجاح"}
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="فشل في حذف الحدث"
            )
            
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"خطأ في حذف الحدث: {str(e)}"
        )

@router.post("/schedule-content/{content_id}")
async def schedule_single_content(
    content_id: int,
    scheduled_time: datetime,
    calendar_id: str = "primary",
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """جدولة محتوى واحد"""
    
    if not calendar_service:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="خدمة Google Calendar غير متاحة"
        )
    
    # الحصول على المحتوى
    content = db.query(GeneratedContent).filter(
        GeneratedContent.id == content_id,
        GeneratedContent.user_id == current_user.id
    ).first()
    
    if not content:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="المحتوى غير موجود"
        )
    
    try:
        # إنشاء حدث في التقويم
        result = await calendar_service.create_content_schedule_event(
            title=content.title or f"نشر محتوى: {content.content_type}",
            description=f"نوع المحتوى: {content.content_type}\nالمحتوى: {content.content[:100]}...",
            start_time=scheduled_time,
            duration_minutes=30,
            calendar_id=calendar_id
        )
        
        # تحديث المحتوى بتاريخ الجدولة
        content.scheduled_date = scheduled_time
        db.commit()
        
        return {
            "message": "تم جدولة المحتوى بنجاح",
            "event_id": result["event_id"],
            "html_link": result["html_link"],
            "scheduled_time": scheduled_time.isoformat()
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"خطأ في جدولة المحتوى: {str(e)}"
        )

@router.get("/calendar-status")
async def get_calendar_status(current_user: User = Depends(get_current_user)):
    """فحص حالة اتصال Google Calendar"""
    
    return {
        "calendar_service_available": calendar_service is not None,
        "message": "خدمة Google Calendar متاحة" if calendar_service else "خدمة Google Calendar غير متاحة - تحقق من إعدادات API"
    }