تعليمات إضافة إشعارات Firebase لموقع مزمل أورغن
================================================

1. انسخ الملفين التاليين إلى داخل مجلد الموقع الرئيسي (mozamel-orgen-website-main/):
   - firebase-messaging-sw.js
   - fcm-notifications.js

2. افتح الملفين واستبدل القيم التالية ببيانات مشروعك من لوحة تحكم Firebase:
   - YOUR_API_KEY
   - YOUR_AUTH_DOMAIN
   - YOUR_PROJECT_ID
   - YOUR_STORAGE_BUCKET
   - YOUR_MESSAGING_SENDER_ID
   - YOUR_APP_ID
   - YOUR_PUBLIC_VAPID_KEY (في ملف fcm-notifications.js فقط)

3. أضف السطر التالي داخل ملف index.html قبل إغلاق وسم </body>:
   <script type="module" src="./fcm-notifications.js"></script>

4. لتفعيل الإشعارات عند ضغط المستخدم على زر في موقعك، استدعِ:
   window.MozamelFCM.enableNotifications((token) => {
     console.log('FCM Token:', token);
   });

ملاحظة: تعمل إشعارات الويب وService Workers عبر HTTPS أو localhost فقط.
