from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from datetime import datetime, timedelta
from typing import List, Dict, Optional
import os
import json
from app.core.config import settings

class GoogleCalendarService:
    SCOPES = ['https://www.googleapis.com/auth/calendar']
    
    def __init__(self):
        self.service = None
        self._authenticate()
    
    def _authenticate(self):
        """المصادقة مع Google Calendar API"""
        creds = None
        
        # تحميل الرموز المحفوظة
        if os.path.exists(settings.google_calendar_token_file):
            creds = Credentials.from_authorized_user_file(
                settings.google_calendar_token_file, 
                self.SCOPES
            )
        
        # إذا لم تكن هناك رموز صالحة، احصل على رموز جديدة
        if not creds or not creds.valid:
            if creds and creds.expired and creds.refresh_token:
                creds.refresh(Request())
            else:
                if os.path.exists(settings.google_calendar_credentials_file):
                    flow = InstalledAppFlow.from_client_secrets_file(
                        settings.google_calendar_credentials_file, 
                        self.SCOPES
                    )
                    creds = flow.run_local_server(port=0)
                else:
                    raise Exception("ملف أوراق الاعتماد غير موجود")
            
            # حفظ الرموز للاستخدام التالي
            with open(settings.google_calendar_token_file, 'w') as token:
                token.write(creds.to_json())
        
        self.service = build('calendar', 'v3', credentials=creds)
    
    async def create_content_schedule_event(
        self,
        title: str,
        description: str,
        start_time: datetime,
        duration_minutes: int = 60,
        calendar_id: str = 'primary'
    ) -> Dict:
        """إنشاء حدث لجدولة المحتوى"""
        
        end_time = start_time + timedelta(minutes=duration_minutes)
        
        event = {
            'summary': f"📝 {title}",
            'description': f"جدولة المحتوى: {description}",
            'start': {
                'dateTime': start_time.isoformat(),
                'timeZone': 'Asia/Riyadh',
            },
            'end': {
                'dateTime': end_time.isoformat(),
                'timeZone': 'Asia/Riyadh',
            },
            'reminders': {
                'useDefault': False,
                'overrides': [
                    {'method': 'email', 'minutes': 24 * 60},  # تذكير قبل يوم
                    {'method': 'popup', 'minutes': 30},       # تذكير قبل 30 دقيقة
                ],
            },
            'colorId': '9',  # أزرق للمحتوى
        }
        
        try:
            created_event = self.service.events().insert(
                calendarId=calendar_id, 
                body=event
            ).execute()
            
            return {
                'event_id': created_event['id'],
                'html_link': created_event['htmlLink'],
                'status': 'created'
            }
            
        except Exception as e:
            raise Exception(f"خطأ في إنشاء الحدث: {str(e)}")
    
    async def schedule_social_media_posts(
        self,
        posts: List[Dict],
        start_date: datetime,
        calendar_id: str = 'primary'
    ) -> List[Dict]:
        """جدولة منشورات وسائل التواصل الاجتماعي"""
        
        scheduled_events = []
        
        for i, post in enumerate(posts):
            # جدولة المنشورات على فترات منتظمة
            post_time = start_date + timedelta(days=i * 2)  # كل يومين
            
            event = {
                'summary': f"📱 نشر على {post.get('platform', 'وسائل التواصل')}",
                'description': f"المحتوى: {post.get('content', '')[:100]}...",
                'start': {
                    'dateTime': post_time.isoformat(),
                    'timeZone': 'Asia/Riyadh',
                },
                'end': {
                    'dateTime': (post_time + timedelta(minutes=15)).isoformat(),
                    'timeZone': 'Asia/Riyadh',
                },
                'reminders': {
                    'useDefault': False,
                    'overrides': [
                        {'method': 'popup', 'minutes': 5},
                    ],
                },
                'colorId': '10',  # أخضر للمنشورات
            }
            
            try:
                created_event = self.service.events().insert(
                    calendarId=calendar_id, 
                    body=event
                ).execute()
                
                scheduled_events.append({
                    'platform': post.get('platform'),
                    'event_id': created_event['id'],
                    'scheduled_time': post_time.isoformat(),
                    'html_link': created_event['htmlLink']
                })
                
            except Exception as e:
                print(f"خطأ في جدولة منشور {post.get('platform')}: {str(e)}")
                continue
        
        return scheduled_events
    
    async def create_content_calendar(
        self,
        products: List[Dict],
        start_date: datetime,
        calendar_id: str = 'primary'
    ) -> Dict:
        """إنشاء تقويم محتوى شامل للمنتجات"""
        
        content_calendar = {
            'calendar_name': f"تقويم المحتوى - {start_date.strftime('%B %Y')}",
            'events': [],
            'summary': {
                'total_products': len(products),
                'total_events': 0,
                'start_date': start_date.isoformat(),
                'end_date': (start_date + timedelta(days=30)).isoformat()
            }
        }
        
        for i, product in enumerate(products):
            product_name = product.get('name', f'منتج {i+1}')
            
            # أحداث مختلفة لكل منتج
            events_schedule = [
                {
                    'title': f"إنشاء محتوى تسويقي - {product_name}",
                    'description': "كتابة وصف المنتج والمحتوى التسويقي",
                    'days_offset': i * 7,  # كل أسبوع
                    'duration': 120,
                    'color': '9'
                },
                {
                    'title': f"تصميم الصور - {product_name}",
                    'description': "إنشاء الصور والجرافيك للمنتج",
                    'days_offset': i * 7 + 1,
                    'duration': 90,
                    'color': '6'
                },
                {
                    'title': f"نشر على وسائل التواصل - {product_name}",
                    'description': "نشر المحتوى على المنصات الاجتماعية",
                    'days_offset': i * 7 + 3,
                    'duration': 30,
                    'color': '10'
                },
                {
                    'title': f"تحليل الأداء - {product_name}",
                    'description': "مراجعة وتحليل أداء المحتوى",
                    'days_offset': i * 7 + 6,
                    'duration': 60,
                    'color': '11'
                }
            ]
            
            for event_data in events_schedule:
                event_time = start_date + timedelta(days=event_data['days_offset'])
                
                event = {
                    'summary': event_data['title'],
                    'description': event_data['description'],
                    'start': {
                        'dateTime': event_time.isoformat(),
                        'timeZone': 'Asia/Riyadh',
                    },
                    'end': {
                        'dateTime': (event_time + timedelta(minutes=event_data['duration'])).isoformat(),
                        'timeZone': 'Asia/Riyadh',
                    },
                    'colorId': event_data['color'],
                    'reminders': {
                        'useDefault': False,
                        'overrides': [
                            {'method': 'email', 'minutes': 60},
                            {'method': 'popup', 'minutes': 15},
                        ],
                    }
                }
                
                try:
                    created_event = self.service.events().insert(
                        calendarId=calendar_id, 
                        body=event
                    ).execute()
                    
                    content_calendar['events'].append({
                        'product': product_name,
                        'event_type': event_data['title'],
                        'event_id': created_event['id'],
                        'scheduled_time': event_time.isoformat(),
                        'html_link': created_event['htmlLink']
                    })
                    
                    content_calendar['summary']['total_events'] += 1
                    
                except Exception as e:
                    print(f"خطأ في إنشاء حدث {event_data['title']}: {str(e)}")
                    continue
        
        return content_calendar
    
    async def get_upcoming_events(
        self,
        days_ahead: int = 7,
        calendar_id: str = 'primary'
    ) -> List[Dict]:
        """الحصول على الأحداث القادمة"""
        
        now = datetime.utcnow()
        time_max = now + timedelta(days=days_ahead)
        
        try:
            events_result = self.service.events().list(
                calendarId=calendar_id,
                timeMin=now.isoformat() + 'Z',
                timeMax=time_max.isoformat() + 'Z',
                singleEvents=True,
                orderBy='startTime'
            ).execute()
            
            events = events_result.get('items', [])
            
            upcoming_events = []
            for event in events:
                upcoming_events.append({
                    'id': event['id'],
                    'title': event.get('summary', 'بدون عنوان'),
                    'description': event.get('description', ''),
                    'start_time': event['start'].get('dateTime', event['start'].get('date')),
                    'end_time': event['end'].get('dateTime', event['end'].get('date')),
                    'html_link': event.get('htmlLink', '')
                })
            
            return upcoming_events
            
        except Exception as e:
            raise Exception(f"خطأ في جلب الأحداث: {str(e)}")
    
    async def delete_event(self, event_id: str, calendar_id: str = 'primary') -> bool:
        """حذف حدث من التقويم"""
        try:
            self.service.events().delete(
                calendarId=calendar_id, 
                eventId=event_id
            ).execute()
            return True
        except Exception as e:
            print(f"خطأ في حذف الحدث: {str(e)}")
            return False