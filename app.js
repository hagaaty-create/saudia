/* ==========================================================================
   SAUDI SERVICES OFFICE - DYNAMIC JAVASCRIPT LOGIC & INTERACTIVITY
   Phone / WhatsApp: +966580744803
   ========================================================================== */

const WHATSAPP_PHONE = "966580744803";

// SERVICES DATABASE
const servicesData = [
    {
        id: "s1",
        number: "01",
        title: "فحص طبي جوازات",
        category: "residence",
        icon: "fa-hospital-user",
        desc: "تسهيل تنظيم ونقل الفحوصات الطبية المعتمدة ونقل العمالة بين الكفلاء، مع الربط المباشر بمركز المعلومات والجوازات لضمان حقوق العامل ورفع الكفاءة.",
        time: "إنجاز خلال 24 ساعة",
        price: "سعر رمزي ومنافس",
        details: "خدمة الفحص الطبي للجوازات تضمن توثيق اللياقة الصحية للعمالة الوافدة والربط المباشر مع منصة أبشر ومقيم لإكمال إجراءات نقل الخدمة أو إصدار الإقامة."
    },
    {
        id: "s2",
        number: "02",
        title: "نقل سيارة وإسقاط المركبات",
        category: "vehicles",
        icon: "fa-car-side",
        desc: "تحويل ملكية المركبات وإسقاط السيارات التالفة والمهملة فورياً من نظام أبشر والمرور دون أي تعقيدات وبوثائق قانونية آمنة.",
        time: "إنجاز فوري خلال ساعات",
        price: "حسب نوع المركبة",
        details: "تشمل هذه الخدمة إنهاء كافة مبايعات المركبات وإسقاط لوحات السيارات القديمة أو التالفة عبر مراكز التشليح المعتمدة وإسقاطها فورياً من سجل أبشر."
    },
    {
        id: "s3",
        number: "03",
        title: "إقرار ضريبي وتخفيض الضريبة",
        category: "tax",
        icon: "fa-receipt",
        desc: "تقديم الإقرارات الضريبية للشركات والمؤسسات، وإعداد الخطابات القانونية المعتمدة لخفض المقابل المالي والضريبة وفق أنظمة الزكاة (ZATCA).",
        time: "خلال 48 ساعة",
        price: "استشارة مجانية",
        details: "نساعد الشركات والمؤسسات على تقليل الالتزامات الضريبية والمالية بأساليب نظامية وقانونية 100% مع هيئة الزكاة والضريبة والجمارك."
    },
    {
        id: "s4",
        number: "04",
        title: "تقديم وإلغاء بلاغات التغيب (بلاغ تغييب)",
        category: "other",
        icon: "fa-user-slash",
        desc: "تقديم وتوثيق بلاغات الانقطاع عن العمل أو إلغاؤها وفق ضوابط وزارة الموارد البشرية، لحماية حقوق صاحب العمل والمنشأة.",
        time: "24 ساعة",
        price: "أسعار رمزية",
        details: "معالجة وإلغاء بلاغات التغيب عن العمل وتعديل المهن بما يتوافق مع لائحة العمل والعمال في المملكة العربية السعودية."
    },
    {
        id: "s5",
        number: "05",
        title: "تفويض تأشيرة (مساند وقوى)",
        category: "residence",
        icon: "fa-passport",
        desc: "إجراءات تفويض التأشيرات المهنية والمنزلية عبر منصة مساند وقوى للأفراد والشركات لإتمام استقدام العمالة بنجاح.",
        time: "فوري",
        price: "رمزية جداً",
        details: "تتيح الخدمة تفويض المكاتب الخارجية أو الأفراد لإكمال إجراءات السفر واستخراج التأشيرة الرسمية بالنيابة عنكم."
    },
    {
        id: "s6",
        number: "06",
        title: "إصدار وفحص طبي الإقامة",
        category: "residence",
        icon: "fa-id-card",
        desc: "تنظيم وتسهيل الفحوصات الطبية اللازمة لإصدار الإقامات الجديدة للمقيمين وتوثيق نتائج المستشفيات في منصة صحتي ولائق.",
        time: "24 ساعة",
        price: "أسعار رمزية",
        details: "متابعة الفحص الطبي وإرساله لمنصة أبشر ومقيم مباشرة فور صدوره لتسهيل استخراج بطاقة المقيم."
    },
    {
        id: "s7",
        number: "07",
        title: "تجديد الإقامة المنتهية",
        category: "residence",
        icon: "fa-rotate",
        desc: "تحديث وتجديد تصاريح الإقامة للعمالة والمقيمين لتفادي الغرامات والمشاكل القانونية الناتجة عن تأخير التجديد.",
        time: "إنجاز فوري",
        price: "منافس",
        details: "خدمة تجديد الإقامة لسنة أو سنتين للمؤسسات والأفراد وتصفية المخالفات السابقة."
    },
    {
        id: "s8",
        number: "08",
        title: "إصدار تأشيرات العمل والزيارة",
        category: "residence",
        icon: "fa-plane-departure",
        desc: "استخراج وتوفير كافة تأشيرات الاستقدام والزيارات العائلية والشخصية وتأشيرات العمل الفورية عبر المنصات المعتمدة.",
        time: "48 - 72 ساعة",
        price: "رمزية",
        details: "تقديم الطلبات لموقع وزارة الخارجية واستخراج التأشيرات العائلية والمهنية بكل سهولة."
    },
    {
        id: "s9",
        number: "09",
        title: "تجديد جواز سفر منتهي",
        category: "residence",
        icon: "fa-book-bookmark",
        desc: "متابعة وتجديد جوازات السفر المنتهية للأجانب والمقيمين والمواطنين وتسريع عمليات التحديث في المديرية العامة للجوازات.",
        time: "24 ساعة",
        price: "رمزية",
        details: "تأكيد بيانات السفر وتجديد الجواز المنتهي وربطه بالمنظومة الإلكترونية فوراً."
    },
    {
        id: "s10",
        number: "10",
        title: "نقل كفالة العمالة المهنية والمنزلية",
        category: "residence",
        icon: "fa-users-gear",
        desc: "تسيير إجراءات نقل الخدمات بين أصحاب العمل والمنشآت عبر منصة قوى ومساند بسرعة وسلس دون عوائق.",
        time: "24 - 48 ساعة",
        price: "سعر رمزي",
        details: "متابعة موافقة صاحب العمل الحالي والجديد وإنهاء كافة الرسوم والاشتراطات الرسمية."
    },
    {
        id: "s11",
        number: "11",
        title: "تحويل الزوار إلى إقامة",
        category: "residence",
        icon: "fa-arrow-right-arrow-left",
        desc: "معاملة خاصة لتحويل تأشيرات الزيارة العائلية أو السياحية للأبناء والزوجات إلى إقامة نظامية بالكامل.",
        time: "حسب الاشتراطات",
        price: "تنافسية",
        details: "إعداد المستندات والشروط القانونية لتحويل الزائر إلى مقيم نظامي وفق التعليمات الرسمية."
    },
    {
        id: "s12",
        number: "12",
        title: "إجازة مرضية أونلاين معتمدة",
        category: "other",
        icon: "fa-file-medical",
        desc: "توثيق واستخراج الإجازات المرضية المعتمدة من المستشفيات والربط المباشر مع منصة صحتي للتقديم للمستفيدين.",
        time: "خلال ساعات",
        price: "رمزية جداً",
        details: "ربط الإجازة المرضية برقم الهوية أو الإقامة واعتمادها رسمي لتقديمها لجهة العمل."
    },
    {
        id: "s13",
        number: "13",
        title: "استخراج تصريح زواج سعودي من أجنبية (الرياض - جدة - كافة المناطق)",
        category: "marriage",
        icon: "fa-ring",
        desc: "متابعة واستخراج تصاريح الزواج الرسمية للمواطنين من مقيمات أو أجنبيات خارج المملكة وتسهيل الموافقة من الإمارة والوزارة.",
        time: "متابعة فورية",
        price: "استشارة مجانية",
        details: "خدمة متخصصة في تجهيز ملفات تصريح الزواج ومتابعة الموافقة في إمارة المنطقة والداخلية وتذليل كافة العقبات النظامية."
    },
    {
        id: "s14",
        number: "14",
        title: "تجنيس زوجة المواطن السعودي",
        category: "marriage",
        icon: "fa-award",
        desc: "متابعة ملفات طلب منح الجنسية السعودية لزوجة المواطن السعودي واستيفاء كافة الشروط والنقاط المعتمدة.",
        time: "حسب نظام الأحوال",
        price: "تواصل للمعاينة",
        details: "متابعة ملف التجنيس لدى الأحوال المدنية والوزارة والتأكد من استكمال النقاط المطلوبة للموافقة."
    }
];

// BLOG DATABASE
const blogPosts = [
    {
        id: "b1",
        title: "تجنيس زوجة المواطن السعودي | الشروط الإجراءات والنقاط المطلوبة 🇸🇦",
        category: "الأحوال المدنية",
        date: "2026-07-28",
        excerpt: "يعتبر موضوع تجنيس زوجة المواطن من أهم القضايا التي تحظى باهتمام واسع. تعرف على الشروط واللوائح التنفيذية لمنح الجنسية السعودية.",
        content: `
            <h3>شروط وضوابط تجنيس زوجة المواطن السعودي 2026</h3>
            <p>وفقاً لنظام الجنسية العربية السعودية، تمنح الزوجة الأجنبية للمواطن السعودي الجنسية وفق ضوابط محددة تشمل جمع نقاط التقييم المعتمدة من الأحوال المدنية.</p>
            <h4>الشروط الأساسية:</h4>
            <ul>
                <li>أن يكون الزواج نظامياً وموثقاً بتصريح رسمي.</li>
                <li>تخلي الزوجة عن جنسيتها الأصلية أمام القاضي.</li>
                <li>انقضاء فترة الزواج المقررة نظاماً وإنجاب الأطفال.</li>
                <li>سلامة السجل الجنائي وعدم وجود سوابق.</li>
            </ul>
            <p>مكتبنا يقدم الدعم الكامل لمتابعة ملف التجنيس واستكمال كافة الأوراق المطلوبة بأسرع وقت.</p>
        `
    },
    {
        id: "b2",
        title: "استخراج تصريح زواج سعودي من أجنبية جدة والرياض | دليل الإجراءات",
        category: "تصاريح الزواج",
        date: "2026-07-25",
        excerpt: "خطوات وخطابات تقديم طلب تصريح زواج للمواطنين في إمارة الرياض وجدة ومكة من مقيمة أو أجنبية خارج المملكة.",
        content: `
            <h3>كيفية التقديم على تصريح زواج في إمارة المنطقة</h3>
            <p>تطلب إجراءات الزواج من أجنبية تقديم طلب رسمي عبر منصة إمارة المنطقة أو منصة أبشر وإرفاق الشروط والمستندات المطلوبة مثل المسح الطبي وضريبة الدخل أو شهادة الراتب.</p>
            <h4>المستندات المطلوبة:</h4>
            <ul>
                <li>صورة الهوية الوطنية للمواطن.</li>
                <li>صورة إقامة أو جواز سفر الزوجة.</li>
                <li>مشهد براتب الزوج من جهة العمل.</li>
                <li>تقرير الفحص الطبي قبل الزواج.</li>
            </ul>
            <p>نعمل في مكتب إنجاز على متابعة الطلب من الإمارة وحتى صدور الموافقة الرسمية من المحكمة وتوثيق العقد.</p>
        `
    },
    {
        id: "b3",
        title: "إجراءات الزواج من أجنبية مواليد السعودية 🧾",
        category: "تصاريح الزواج",
        date: "2026-07-20",
        excerpt: "التسهيلات والتعليمات الخاصة بالمواطنين الراغبين بالزواج من أجنبية من مواليد المملكة العربية السعودية.",
        content: `
            <h3>مميزات واستثناءات زواج المواطن من مواليد السعودية</h3>
            <p>تحظى الأجنبية المولودة في السعودية بتسهيلات إضافية عند التقديم على تصريح الزواج، حيث تختلف الاشتراطات والعمر المطلوب بالمقارنة مع القادمين من الخارج.</p>
            <h4>الشروط:</h4>
            <ul>
                <li>أن تكون شهادة الميلاد صادرة من المملكة.</li>
                <li>سريان إقامة الزوجة وولايتها.</li>
                <li>تقديم الطلب عبر منصة أبشر أو المحكمة مباشرة.</li>
            </ul>
        `
    },
    {
        id: "b4",
        title: "طريقة إسقاط السيارات التالفة والمهملة عبر منصة أبشر 🚗",
        category: "المركبات",
        date: "2026-07-15",
        excerpt: "تعرف على مهلة إسقاط المركبات القديمة المعفاة من الرسوم والمخالفات، ورسوم تسيير المبايعات التالفة.",
        content: `
            <h3>إسقاط السيارات القديمة والتالفة فورياً</h3>
            <p>يمكن لكافة ملاك المركبات التالفة إكمال عملية الإسقاط عبر تشاليح معتمدة وتوثيق رمز التحقق الفوري في منصة أبشر لإلغاء السيارة من السجل بشكل نهائي.</p>
        `
    }
];

// DOM INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderServices("all");
    renderBlog();
    initEventListeners();
});

// THEME TOGGLE (DARK / LIGHT)
function initTheme() {
    const themeBtn = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme") || "dark";
    
    if (savedTheme === "light") {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.add("dark");
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    themeBtn.addEventListener("click", () => {
        if (document.documentElement.classList.contains("dark")) {
            document.documentElement.classList.remove("dark");
            document.documentElement.classList.add("light");
            localStorage.setItem("theme", "light");
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            document.documentElement.classList.remove("light");
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    });
}

// RENDER SERVICES GRID
function renderServices(filter = "all", keyword = "") {
    const grid = document.getElementById("servicesGrid");
    grid.innerHTML = "";

    let filtered = servicesData;

    if (filter !== "all") {
        filtered = filtered.filter(s => s.category === filter);
    }

    if (keyword.trim() !== "") {
        const k = keyword.toLowerCase();
        filtered = filtered.filter(s => 
            s.title.toLowerCase().includes(k) || 
            s.desc.toLowerCase().includes(k)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-sub);">
                <i class="fa-solid fa-folder-open" style="font-size: 3rem; margin-bottom: 15px; color: var(--accent-gold);"></i>
                <p>عذراً، لم نجد خدمات تطابق بحثك حالياً. يمكنك التواصل معنا مباشرة على الواتساب للاستفسار عن أي خدمة!</p>
                <a href="https://wa.me/${WHATSAPP_PHONE}" target="_blank" class="btn btn-emerald mt-3">تواصل معنا واتساب</a>
            </div>
        `;
        return;
    }

    filtered.forEach(service => {
        const card = document.createElement("div");
        card.className = "service-card glass-card";
        card.innerHTML = `
            <div>
                <div class="sc-header">
                    <div class="sc-icon-box">
                        <i class="fa-solid ${service.icon}"></i>
                    </div>
                    <span class="sc-num">${service.number}</span>
                </div>
                <h3 class="sc-title">${service.title}</h3>
                <p class="sc-desc">${service.desc}</p>
            </div>
            <div>
                <div class="sc-meta">
                    <span><i class="fa-solid fa-clock"></i> ${service.time}</span>
                    <span><i class="fa-solid fa-tag"></i> ${service.price}</span>
                </div>
                <div class="sc-actions">
                    <button class="btn btn-gold" onclick="openServiceModal('${service.id}')">
                        <i class="fa-solid fa-circle-info"></i> التفاصيل
                    </button>
                    <button class="btn btn-emerald" onclick="orderViaWhatsApp('${service.title}')">
                        <i class="fa-brands fa-whatsapp"></i> طلب
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// FILTER SERVICE BY KEYWORD FROM QUICK TAGS / HERO
function filterServiceByKeyword(keyword) {
    const searchInput = document.getElementById("heroSearchInput");
    searchInput.value = keyword;
    
    // Switch to services section smoothly
    const servicesSection = document.getElementById("services");
    servicesSection.scrollIntoView({ behavior: 'smooth' });

    renderServices("all", keyword);
}

// RENDER BLOG GRID
function renderBlog() {
    const grid = document.getElementById("blogGrid");
    grid.innerHTML = "";

    blogPosts.forEach(post => {
        const card = document.createElement("div");
        card.className = "blog-card glass-card";
        card.innerHTML = `
            <div>
                <span class="blog-tag"><i class="fa-solid fa-tag"></i> ${post.category}</span>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
            </div>
            <div class="blog-footer">
                <span style="font-size:0.8rem; color:var(--text-sub);"><i class="fa-regular fa-calendar"></i> ${post.date}</span>
                <span class="blog-read-btn" onclick="openBlogModal('${post.id}')">اقرأ التفاصيل الكاملة <i class="fa-solid fa-arrow-left"></i></span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// OPEN SERVICE MODAL
function openServiceModal(serviceId) {
    const service = servicesData.find(s => s.id === serviceId);
    if (!service) return;

    const modalBody = document.getElementById("serviceModalBody");
    modalBody.innerHTML = `
        <div style="text-align:center; margin-bottom:20px;">
            <div class="sc-icon-box" style="margin: 0 auto 15px; width:70px; height:70px; font-size:2rem;">
                <i class="fa-solid ${service.icon}"></i>
            </div>
            <h2 style="font-size:1.8rem; color:var(--accent-gold);">${service.title}</h2>
        </div>
        <div style="margin-bottom:25px; line-height:1.8;">
            <p style="font-size:1.1rem; margin-bottom:15px;">${service.desc}</p>
            <div style="background:rgba(0,108,53,0.15); border:1px solid var(--accent-gold); padding:15px; border-radius:12px; margin-bottom:20px;">
                <h4 style="color:var(--accent-gold); margin-bottom:6px;"><i class="fa-solid fa-circle-check"></i> التفاصيل والإجراءات:</h4>
                <p style="font-size:0.95rem;">${service.details}</p>
            </div>
            <div style="display:flex; justify-content:space-between; font-weight:700; color:var(--text-main);">
                <span><i class="fa-solid fa-clock text-gold"></i> الزمن التقديري: ${service.time}</span>
                <span><i class="fa-solid fa-hand-holding-dollar text-gold"></i> التكلفة: ${service.price}</span>
            </div>
        </div>
        <button class="btn btn-emerald btn-block" onclick="orderViaWhatsApp('${service.title}')">
            <i class="fa-brands fa-whatsapp"></i> اطلب الخدمة مباشرة عبر الواتساب (0580744803)
        </button>
    `;

    openModal("serviceModal");
}

// OPEN BLOG MODAL
function openBlogModal(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;

    const modalBody = document.getElementById("blogModalBody");
    modalBody.innerHTML = `
        <span class="blog-tag" style="margin-bottom:15px;"><i class="fa-solid fa-tag"></i> ${post.category}</span>
        <h1 style="font-size:2rem; margin-bottom:15px; color:var(--accent-gold);">${post.title}</h1>
        <div style="font-size:0.85rem; color:var(--text-sub); margin-bottom:25px;">
            <span><i class="fa-regular fa-calendar"></i> تاريخ النشر: ${post.date}</span> | 
            <span><i class="fa-solid fa-user-pen"></i> قسم التوجيه المعرفي - مكتب إنجاز</span>
        </div>
        <div style="line-height:1.9; font-size:1.05rem; margin-bottom:30px;" class="blog-full-text">
            ${post.content}
        </div>
        <div style="border-top:1px solid var(--bg-card-border); padding-top:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:15px;">
            <span style="font-weight:700;">هل تحتاج مساعدة في تنفيذ هذه الإجراءات؟</span>
            <button class="btn btn-emerald" onclick="orderViaWhatsApp('${post.title}')">
                <i class="fa-brands fa-whatsapp"></i> اطلب استشارة الواتساب المباشرة
            </button>
        </div>
    `;

    openModal("blogModal");
}

// GENERIC MODAL CONTROLLER
function openModal(modalId) {
    document.getElementById(modalId).classList.add("active");
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
}

// WHATSAPP REDIRECT BUILDER
function orderViaWhatsApp(serviceTitle) {
    const msg = `السلام عليكم ورحمة الله وبركاته.. أرغب في طلب ومتابعة خدمة: *${serviceTitle}* من مكتب إنجاز. يرجى تزويدي بالتفاصيل والطلبات.`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
}

// CALCULATOR LOGIC
function updateCalculator() {
    const select = document.getElementById("calcServiceSelect");
    const [price, time] = select.value.split("|");
    
    const speedOption = document.querySelector('input[name="speedOption"]:checked').value;

    let finalPrice = parseInt(price);
    let finalTime = time;

    if (speedOption === "express") {
        finalPrice = Math.round(finalPrice * 1.3);
        finalTime = "فوري خلال 6 - 12 ساعة";
    }

    document.getElementById("calcPriceResult").innerText = `${finalPrice} ر.س`;
    document.getElementById("calcTimeResult").innerText = finalTime;
}

function requestCalculatedService() {
    const select = document.getElementById("calcServiceSelect");
    const serviceName = select.options[select.selectedIndex].text;
    const price = document.getElementById("calcPriceResult").innerText;
    const time = document.getElementById("calcTimeResult").innerText;

    const msg = `السلام عليكم ورحمة الله وبركاته.. قمت بحساب تكلفة خدمة *${serviceName}* بالتكلفة التقديرية (${price}) وزمن الإنجاز (${time}). أرغب في البدء فوراً.`;
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
}

// TRANSACTION TRACKER SIMULATOR
function trackOrder() {
    const input = document.getElementById("trackInput").value.trim();
    const resultBox = document.getElementById("trackerResult");

    if (!input) {
        showToast("يرجى إدخال رقم الطلب أو رقم الجوال للاستعلام!");
        return;
    }

    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `
        <div style="text-align:center; margin-bottom:20px;">
            <span style="color:var(--accent-gold); font-weight:700;">نتيجة الاستعلام عن المعاملة: #${input}</span>
            <h4 style="margin-top:5px;">حالة الطلب: <span class="text-emerald">قيد الإنجاز النهائي 🚀</span></h4>
        </div>
        <div class="timeline">
            <div class="t-step completed">
                <div class="t-icon"><i class="fa-solid fa-check"></i></div>
                <span class="t-label">تم استلام الطلب</span>
            </div>
            <div class="t-step completed">
                <div class="t-icon"><i class="fa-solid fa-check"></i></div>
                <span class="t-label">تدقيق المستندات</span>
            </div>
            <div class="t-step active">
                <div class="t-icon"><i class="fa-solid fa-gear fa-spin"></i></div>
                <span class="t-label">التسيير الإلكتروني</span>
            </div>
            <div class="t-step">
                <div class="t-icon"><i class="fa-solid fa-award"></i></div>
                <span class="t-label">إصدار التوثيق النهائي</span>
            </div>
        </div>
        <div style="text-align:center; margin-top:25px;">
            <a href="https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(`استفسار عن حالة المعاملة رقم ${input}`)}" target="_blank" class="btn btn-gold">
                <i class="fa-brands fa-whatsapp"></i> استفسر مباشرة من الموظف المختص
            </a>
        </div>
    `;
}

// EVENT LISTENERS
function initEventListeners() {
    // Mobile Nav Toggle
    const mobileToggle = document.getElementById("mobileToggle");
    const navMenu = document.getElementById("navMenu");
    mobileToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    // Filter Tabs
    const tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderServices(tab.dataset.filter);
        });
    });

    // Hero Live Search
    const searchInput = document.getElementById("heroSearchInput");
    const searchBtn = document.getElementById("heroSearchBtn");
    
    searchBtn.addEventListener("click", () => {
        filterServiceByKeyword(searchInput.value);
    });

    searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
            filterServiceByKeyword(searchInput.value);
        }
    });

    // Quick Form Submission
    document.getElementById("heroQuickForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("quickName").value;
        const phone = document.getElementById("quickPhone").value;
        const service = document.getElementById("quickService").value;
        const city = document.getElementById("quickCity").value;

        const text = `السلام عليكم ورحمة الله وبركاته..
طلب خدمة جديد من الموقع:
*الاسم:* ${name}
*رقم الجوال:* ${phone}
*الخدمة المطلوبة:* ${service}
*المدينة:* ${city}`;

        const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    });

    // Full Contact Form Submission
    document.getElementById("contactFullForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("cName").value;
        const phone = document.getElementById("cPhone").value;
        const service = document.getElementById("cService").value;
        const city = document.getElementById("cCity").value;
        const notes = document.getElementById("cNotes").value;

        const text = `السلام عليكم ورحمة الله وبركاته..
طلب تفصيلي من نموذج الاتصال:
*الاسم:* ${name}
*الجوال:* ${phone}
*الخدمة:* ${service}
*المدينة:* ${city}
*ملاحظات إضافية:* ${notes}`;

        const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    });

    // Calculator Radio & Select Change
    document.getElementById("calcServiceSelect").addEventListener("change", updateCalculator);
    document.querySelectorAll('input[name="speedOption"]').forEach(r => r.addEventListener("change", updateCalculator));
}

// TOAST NOTIFICATIONS
function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3500);
}

// LEGAL MODALS HANDLER
function openLegalModal(type) {
    const title = document.getElementById("legalModalTitle");
    const body = document.getElementById("legalModalBody");

    if (type === 'disclaimerModal') {
        title.innerText = "إخلاء المسؤولية القانونية";
        body.innerHTML = "<p>مكتب إنجاز للخدمات العامة والتعقيب هو مكتب مستنصري وإداري يعمل كواسطة ومقدم خدمات مرخص للتسهيل وتسيير للمعاملات الحكومية الرسمية عبر المنصات المعتمدة قانوناً بالمملكة. لسنا جهة حكومية أصيلة بل مكتب تعقيب معتمد يقدم خدماته بمرونة وشفافية تامتين.</p>";
    } else if (type === 'termsModal') {
        title.innerText = "الشروط والأحكام";
        body.innerHTML = "<p>التزام العميل بتوفير المستندات والأوراق الثبوتية الصحيحة والنظامية 100%. يتحمل العميل المسؤولية القانونية عن أي مستندات غير صحيحة يتم تقديمها. يتم الاتفاق على الاتعاب فور مراجعة المستندات وقبول المعاملة.</p>";
    } else if (type === 'privacyModal') {
        title.innerText = "سياسة الخصوصية وحماية البيانات";
        body.innerHTML = "<p>نحن نلتزم بسلامة وسرية كافة بيانات عملائنا الكرام. لا يتم مشاركة أو استخدام أي من مستندات المعاملات إلا للأغراض المخصصة لإنجاز المعاملة لدى الجهات المعنية فقط.</p>";
    } else if (type === 'howItWorksModal') {
        title.innerText = "آلية تنفيذ الخدمات في مكتب إنجاز";
        body.innerHTML = "<ol style='padding-right:20px; line-height:2;'><li>تلقي واستلام طلب المعاملة عبر الواتساب أو الموقع.</li><li>مراجعة المستندات من قبل المستشار المختص.</li><li>تحديد التكلفة والزمن القياسي للإنجاز.</li><li>البدء في التسيير الإلكتروني أو الميداني وتزويد العميل بالتحديثات حتى التوثيق النهائي.</li></ol>";
    }

    openModal("legalModal");
}
