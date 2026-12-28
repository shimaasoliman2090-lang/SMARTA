# Smart Assist: طريقة استخراج الـ APK
1. اعمل حساب على github.com ثم Repository جديد (Private).
2. Add file > Upload files وارفع smart-assist-project.zip كما هو (بدون فك الضغط).
3. Add file > Create new file، اكتب الاسم: .github/workflows/build-apk.yml والصق محتوى ملف build-apk.yml ثم Commit.
4. افتح تبويب Actions وانتظر العلامة الخضراء، ثم نزّل smart-assist-apk من أسفل الصفحة، فك الضغط وثبّت app-debug.apk.

ملاحظة: كل بناء جديد موقّع بمفتاح تجريبي مختلف، فالتحديث يتطلب حذف النسخة القديمة (وبياناتها).
