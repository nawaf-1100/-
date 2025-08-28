import openai
from typing import Dict, List, Optional
from app.core.config import settings
import json

class AIContentGenerator:
    def __init__(self):
        openai.api_key = settings.openai_api_key
    
    async def generate_product_description(
        self,
        product_name: str,
        category: str,
        features: List[str],
        target_audience: str = "عام",
        tone: str = "professional",
        language: str = "ar"
    ) -> Dict[str, str]:
        """توليد وصف شامل للمنتج"""
        
        prompt = self._create_description_prompt(
            product_name, category, features, target_audience, tone, language
        )
        
        try:
            response = await openai.ChatCompletion.acreate(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "أنت خبير في كتابة المحتوى التسويقي والأوصاف التجارية باللغة العربية"},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=1000,
                temperature=0.7
            )
            
            content = response.choices[0].message.content
            return self._parse_description_response(content)
            
        except Exception as e:
            raise Exception(f"خطأ في توليد الوصف: {str(e)}")
    
    async def generate_social_media_post(
        self,
        product_name: str,
        description: str,
        platform: str = "facebook",
        tone: str = "engaging",
        language: str = "ar"
    ) -> str:
        """توليد منشور لوسائل التواصل الاجتماعي"""
        
        platform_specs = {
            "facebook": "منشور فيسبوك (280 حرف كحد أقصى)",
            "instagram": "منشور إنستغرام مع هاشتاغز",
            "twitter": "تغريدة (280 حرف)",
            "linkedin": "منشور لينكد إن مهني"
        }
        
        prompt = f"""
        اكتب منشور {platform_specs.get(platform, 'وسائل التواصل الاجتماعي')} 
        للمنتج: {product_name}
        الوصف: {description}
        النبرة: {tone}
        اللغة: {language}
        
        يجب أن يكون المنشور جذاب ومحفز للشراء مع استخدام الإيموجي المناسب.
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "أنت خبير في التسويق الرقمي وكتابة المحتوى لوسائل التواصل الاجتماعي"},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=500,
                temperature=0.8
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            raise Exception(f"خطأ في توليد المنشور: {str(e)}")
    
    async def generate_email_campaign(
        self,
        product_name: str,
        description: str,
        campaign_type: str = "promotional",
        language: str = "ar"
    ) -> Dict[str, str]:
        """توليد حملة بريد إلكتروني"""
        
        campaign_types = {
            "promotional": "ترويجية",
            "welcome": "ترحيبية", 
            "follow_up": "متابعة",
            "abandoned_cart": "سلة مهجورة"
        }
        
        prompt = f"""
        اكتب حملة بريد إلكتروني {campaign_types.get(campaign_type, 'ترويجية')}
        للمنتج: {product_name}
        الوصف: {description}
        اللغة: {language}
        
        يجب أن تتضمن:
        1. عنوان جذاب للرسالة
        2. محتوى الرسالة
        3. دعوة للعمل واضحة
        
        اكتب الإجابة في شكل JSON مع المفاتيح: subject, body, cta
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "أنت خبير في التسويق عبر البريد الإلكتروني"},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=800,
                temperature=0.7
            )
            
            content = response.choices[0].message.content
            return json.loads(content)
            
        except Exception as e:
            raise Exception(f"خطأ في توليد حملة البريد الإلكتروني: {str(e)}")
    
    async def generate_seo_keywords(
        self,
        product_name: str,
        category: str,
        language: str = "ar"
    ) -> List[str]:
        """توليد كلمات مفتاحية لتحسين محركات البحث"""
        
        prompt = f"""
        اقترح 15-20 كلمة مفتاحية لتحسين محركات البحث (SEO)
        للمنتج: {product_name}
        الفئة: {category}
        اللغة: {language}
        
        اكتب الكلمات المفتاحية كقائمة مفصولة بفواصل.
        """
        
        try:
            response = await openai.ChatCompletion.acreate(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "أنت خبير في تحسين محركات البحث (SEO)"},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=300,
                temperature=0.6
            )
            
            keywords_text = response.choices[0].message.content
            keywords = [kw.strip() for kw in keywords_text.split(',')]
            return keywords
            
        except Exception as e:
            raise Exception(f"خطأ في توليد الكلمات المفتاحية: {str(e)}")
    
    def _create_description_prompt(
        self,
        product_name: str,
        category: str,
        features: List[str],
        target_audience: str,
        tone: str,
        language: str
    ) -> str:
        """إنشاء prompt لتوليد وصف المنتج"""
        
        features_text = "، ".join(features) if features else "غير محدد"
        
        return f"""
        اكتب وصف شامل ومقنع للمنتج التالي:
        
        اسم المنتج: {product_name}
        الفئة: {category}
        المميزات: {features_text}
        الجمهور المستهدف: {target_audience}
        النبرة المطلوبة: {tone}
        اللغة: {language}
        
        يجب أن يتضمن الوصف:
        1. وصف قصير (50-80 كلمة)
        2. وصف مفصل (150-250 كلمة)
        3. النقاط الرئيسية والمميزات
        4. فوائد المنتج للعميل
        
        اكتب الإجابة في شكل JSON مع المفاتيح:
        short_description, long_description, key_features, benefits
        """
    
    def _parse_description_response(self, content: str) -> Dict[str, str]:
        """تحليل استجابة توليد الوصف"""
        try:
            return json.loads(content)
        except json.JSONDecodeError:
            # في حالة عدم إرجاع JSON صحيح، نعيد الوصف كما هو
            return {
                "short_description": content[:200],
                "long_description": content,
                "key_features": [],
                "benefits": []
            }