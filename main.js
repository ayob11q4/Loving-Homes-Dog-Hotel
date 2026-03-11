// ============================================
// تعليق: هذا الملف يحتوي على وظائف التفاعل في موقع Loving Homes Dog Hotel
// النسخة المحسنة V2.0 - مع تحسينات الأداء والتوافق
// ============================================

// تعليق: انتظار تحميل الصفحة بالكامل قبل تنفيذ الأكواد
document.addEventListener('DOMContentLoaded', function() {
    
    // تعليق: التحقق من صحة نموذج الاتصال قبل الإرسال
    initContactForm();
    
    // تعليق: إضافة تأثير التمرير السلس عند النقر على الروابط
    initSmoothScroll();
    
    // تعليق: تهيئة قائمة الجوال
    initMobileMenu();
    
    // تعليق: تهيئة نماذج التصفية (إذا وجدت)
    initFilterForms();
    
    // تعليق: رسالة ترحيب للمطورين (اختياري)
    console.log('مرحباً بكم في موقع Loving Homes Dog Hotel - النسخة المحسنة V2.0');
});

/**
 * تعليق: تهيئة نموذج الاتصال والتحقق من صحة المدخلات
 */
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // منع الإرسال الفوري للتحقق
        
        // تعليق: الحصول على قيم الحقول
        const name = document.getElementById('name')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const phone = document.getElementById('phone')?.value.trim();
        const message = document.getElementById('message')?.value.trim();
        
        // تعليق: التحقق من أن جميع الحقول المطلوبة مليئة
        if (!name || !email || !message) {
            showFormError('الرجاء ملء جميع الحقول المطلوبة');
            return;
        }
        
        // تعليق: التحقق من صيغة البريد الإلكتروني
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormError('الرجاء إدخال بريد إلكتروني صحيح');
            return;
        }
        
        // تعليق: التحقق من رقم الهاتف إذا تم إدخاله
        if (phone && !/^[\d\s\+\-]+$/.test(phone)) {
            showFormError('الرجاء إدخال رقم هاتف صحيح (أرقام فقط)');
            return;
        }
        
        // تعليق: إذا كان كل شيء صحيحاً، نرسل النموذج
        showFormSuccess('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
        contactForm.reset(); // تفريغ الحقول
    });
}

/**
 * تعليق: إظهار رسالة خطأ في النموذج
 */
function showFormError(message) {
    alert(message);
}

/**
 * تعليق: إظهار رسالة نجاح في النموذج
 */
function showFormSuccess(message) {
    alert(message);
}

/**
 * تعليق: إضافة تأثير التمرير السلس للروابط الداخلية
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * تعليق: تهيئة قائمة الجوال
 */
function initMobileMenu() {
    const navbar = document.querySelector('.navbar');
    const logo = document.querySelector('.logo');
    const navLinks = document.querySelector('.nav-links');
    
    if (!navbar || !logo || !navLinks) return;
    
    // تعليق: إنشاء زر القائمة للجوال
    function createMobileMenu() {
        if (window.innerWidth > 768) return;
        
        let menuToggle = document.querySelector('.menu-toggle');
        if (menuToggle) return;
        
        menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '☰';
        menuToggle.setAttribute('aria-label', 'القائمة');
        
        // إضافة الزر بعد الشعار
        logo.appendChild(menuToggle);
        
        // إخفاء القائمة في البداية
        navLinks.classList.remove('show');
        
        // حدث النقر على الزر
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navLinks.classList.toggle('show');
            this.innerHTML = navLinks.classList.contains('show') ? '✕' : '☰';
        });
        
        // إغلاق القائمة عند النقر على أي رابط
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(event) {
            if (!navbar.contains(event.target) && navLinks.classList.contains('show')) {
                closeMenu();
            }
        });
    }
    
    function closeMenu() {
        navLinks.classList.remove('show');
        const toggle = document.querySelector('.menu-toggle');
        if (toggle) toggle.innerHTML = '☰';
    }
    
    // إنشاء القائمة عند التحميل
    createMobileMenu();
    
    // إعادة إنشاء القائمة عند تغيير حجم الشاشة
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            const existingToggle = document.querySelector('.menu-toggle');
            
            if (window.innerWidth > 768) {
                navLinks.classList.remove('show');
                if (existingToggle) existingToggle.remove();
            } else {
                if (!document.querySelector('.menu-toggle')) {
                    createMobileMenu();
                }
            }
        }, 250); // تحسين الأداء باستخدام debounce
    });
}

/**
 * تعليق: تهيئة نماذج التصفية
 */
function initFilterForms() {
    const filterForm = document.getElementById('filterForm');
    if (!filterForm) return;
    
    filterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showFilterMessage('تم تطبيق التصفية - سيتم عرض النتائج المطابقة من Loving Homes');
    });
    
    const resetBtn = filterForm.querySelector('button[type="reset"]');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            setTimeout(() => {
                showFilterMessage('تم إعادة ضبط خيارات البحث');
            }, 50);
        });
    }
}

/**
 * تعليق: إظهار رسالة التصفية
 */
function showFilterMessage(message) {
    alert(message);
}

/**
 * تعليق: تهيئة معرض الصور (إذا وجد)
 */
function initGallery() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            const src = this.getAttribute('src');
            const alt = this.getAttribute('alt');
            
            // يمكن إضافة نافذة منبثقة للصورة هنا
            console.log('تم النقر على الصورة:', src);
        });
    });
}