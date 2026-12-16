const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const year = document.querySelector("#current-year");
const languageToggle = document.querySelector("#language-toggle");

const arabicTranslations = {
  "Home": "الرئيسية",
  "About": "من نحن",
  "Services": "خدماتنا",
  "Portfolio": "أعمالنا",
  "Contact": "تواصل معنا",
  "Let's talk": "لنتحدث",
  "Your partner in digital growth": "شريكك في النمو الرقمي",
  "We build digital": "نبني تجارب رقمية",
  "experiences that": "تلهمك وتدفعك",
  "move you forward.": "إلى الأمام.",
  "From your first website to the systems that run your business, we turn big ideas into digital products people love to use.": "من موقعك الأول إلى الأنظمة التي تدير أعمالك، نحوّل الأفكار الكبيرة إلى منتجات رقمية يحب الناس استخدامها.",
  "Get a free consultation": "احصل على استشارة مجانية",
  "Explore our work": "اكتشف أعمالنا",
  "Good people. Great work.": "أشخاص رائعون. أعمال متميزة.",
  "A team invested in your success.": "فريق يكرّس جهوده لنجاحك.",
  "Designed to scale": "مصمم للنمو",
  "Ready for what's next": "جاهز لخطوتك التالية",
  "Growth, in motion": "النمو في تطور مستمر",
  "Built around your goals": "مصمم لتحقيق أهدافك",
  "Ideas into impact": "من الأفكار إلى الأثر",
  "BUILT FOR WHAT'S NEXT": "مصمم للمستقبل",
  "WEB · SOFTWARE · GROWTH": "الويب · البرمجيات · النمو",
  "Thoughtful by design": "تصميم مدروس",
  "Built around your business": "مصمم لأعمالك",
  "Here for the long run": "شراكة تدوم",
  "A little about us": "نبذة عنا",
  "Good technology": "التقنية الجيدة",
  "should feel": "ينبغي أن تكون",
  "effortless.": "سهلة وبسيطة.",
  "We’re Novex Digital Solutions. We partner with people who are ready to do more with technology—without making it more complicated.": "نحن Novex Digital Solutions، ونعمل مع من يطمحون إلى الاستفادة أكثر من التقنية دون زيادة التعقيد.",
  "Our team brings strategy, design, and engineering together to solve real business challenges. No one-size-fits-all templates. Just thoughtful digital solutions, made for you and the people you serve.": "يجمع فريقنا بين الاستراتيجية والتصميم والهندسة لمعالجة تحديات الأعمال الحقيقية. لا قوالب جاهزة للجميع، بل حلول رقمية مدروسة صُممت لك ولعملائك.",
  "Get to know our approach": "تعرّف على نهجنا",
  "One team, from idea to launch": "فريق واحد من الفكرة إلى الإطلاق",
  "Solutions tailored to your goals": "حلول مصممة خصيصًا لأهدافك",
  "Support that stays after launch": "دعم مستمر بعد الإطلاق",
  "Built with care.": "صُنع بعناية.",
  "Made to make a difference.": "لإحداث فرق حقيقي.",
  "What we do": "ما نقدمه",
  "Everything you need": "كل ما تحتاج إليه",
  "to": "للمضي",
  "move forward.": "قدمًا.",
  "The right digital tools can change how your business works. We’re here to build them.": "يمكن للأدوات الرقمية المناسبة أن تغيّر طريقة عمل شركتك. ونحن هنا لبنائها.",
  "Websites & landing pages": "المواقع وصفحات الهبوط",
  "Distinctive, easy-to-use websites that tell your story and turn visitors into customers.": "مواقع مميزة وسهلة الاستخدام تروي قصتك وتحول الزوار إلى عملاء.",
  "Business websites": "مواقع الشركات",
  "Landing pages": "صفحات الهبوط",
  "E-commerce": "التجارة الإلكترونية",
  "Business systems": "أنظمة الأعمال",
  "Less busywork, more clarity—with software designed around your day-to-day operations.": "أعمال روتينية أقل ووضوح أكبر، عبر برامج مصممة لتناسب عملياتك اليومية.",
  "Order management": "إدارة الطلبات",
  "Restaurant systems": "أنظمة المطاعم",
  "IT & digital solutions": "تقنية المعلومات والحلول الرقمية",
  "Practical technology advice and dependable digital support as your business grows.": "استشارات تقنية عملية ودعم رقمي موثوق مع نمو أعمالك.",
  "Integrations": "التكاملات",
  "Cloud solutions": "الحلول السحابية",
  "Consulting": "الاستشارات",
  "IDEA → IMPACT": "من الفكرة إلى الأثر",
  "Clear thinking": "تفكير واضح",
  "Human-centered": "محوره الإنسان",
  "Built to last": "مصمم ليدوم",
  "Made for you": "مصمم لك",
  "A better way to build together": "طريقة أفضل للبناء معًا",
  "Why Novex": "لماذا Novex",
  "Not just a vendor.": "لسنا مجرد مزوّد.",
  "Your digital team.": "نحن فريقك الرقمي.",
  "Great work starts with listening. We take time to understand your business, then bring the right people and ideas around the table.": "يبدأ العمل المتميز بالإنصات. نخصص الوقت لفهم أعمالك، ثم نجمع الأشخاص والأفكار المناسبة.",
  "We get to know your business": "نتعرف على أعمالك",
  "Your goals guide every decision, from the first sketch to the final details.": "أهدافك توجه كل قرار، من الرسم الأول إلى أدق التفاصيل.",
  "Small team, real partnership": "فريق صغير وشراكة حقيقية",
  "Work directly with the people designing and building your solution.": "تواصل مباشرة مع من يصممون حلّك ويبنونَه.",
  "Built for today and tomorrow": "مصمم لليوم والغد",
  "Flexible foundations that can grow as your needs change.": "أسس مرنة تتطور مع تغير احتياجاتك.",
  "A few things we've made": "بعض من أعمالنا",
  "Built with purpose.": "بهدف واضح.",
  "Made to matter.": "لأثر يستحق.",
  "Have a project in mind?": "هل لديك مشروع؟",
  "DIGITAL STOREFRONT": "واجهة متجر رقمية",
  "WEB DESIGN · E-COMMERCE": "تصميم مواقع · تجارة إلكترونية",
  "RESTAURANT WEBSITE": "موقع مطعم",
  "WEB DESIGN · HOSPITALITY": "تصميم مواقع · ضيافة",
  "BUSINESS DASHBOARD": "لوحة تحكم للأعمال",
  "SOFTWARE · ORDER MANAGEMENT": "برمجيات · إدارة الطلبات",
  "Concept projects shown to illustrate our approach. Every client project is unique.": "نعرض مشاريع تصورية لتوضيح نهجنا. لكل عميل مشروع فريد.",
  "The right tools for the job": "الأدوات المناسبة لكل مهمة",
  "Thoughtful tech.": "تقنية مدروسة.",
  "Solid foundations.": "أسس متينة.",
  "We choose proven, modern technology to build digital products that are secure, reliable, and ready to grow.": "نختار تقنيات حديثة ومجربة لبناء منتجات رقمية آمنة وموثوقة ومستعدة للنمو.",
  "Web experiences": "تجارب الويب",
  "Backend systems": "أنظمة الخلفية",
  "Data foundations": "بنية البيانات",
  "Reliable web apps": "تطبيقات ويب موثوقة",
  "Cloud platforms": "منصات سحابية",
  "Flexible infrastructure": "بنية تحتية مرنة",
  "Product design": "تصميم المنتجات",
  "Kind words, real partnership": "كلمات طيبة وشراكة حقيقية",
  "“The Novex team took the time to understand how we actually work. What they built feels simple for our team and makes a real difference every day.”": "«خصص فريق Novex الوقت لفهم طريقة عملنا. ما بنوه سهل لفريقنا ويُحدث فرقًا حقيقيًا كل يوم.»",
  "Small business owner": "صاحب شركة صغيرة",
  "A sample testimonial layout — ready for a real client story.": "نموذج تجريبي لشهادة عميل — جاهز لقصة نجاح حقيقية.",
  "Your next chapter starts here": "فصلك التالي يبدأ هنا",
  "Have a good idea?": "هل لديك فكرة رائعة؟",
  "Let's make it real.": "لنحوّلها إلى واقع.",
  "Tell us a little about what you’re working on. We’ll be in touch to talk through the possibilities—no pressure, just a good conversation.": "أخبرنا قليلًا عما تعمل عليه. سنتواصل معك لمناقشة الخيارات—دون أي التزام، مجرد حوار مثمر.",
  "Open for new projects": "متاحون لمشاريع جديدة",
  "01 / START A CONVERSATION": "01 / لنبدأ حوارًا",
  "Your name": "اسمك",
  "Email address": "البريد الإلكتروني",
  "What can we help with?": "كيف يمكننا مساعدتك؟",
  "Choose a service": "اختر خدمة",
  "Website or landing page": "موقع إلكتروني أو صفحة هبوط",
  "Business or order management system": "نظام أعمال أو إدارة طلبات",
  "IT or digital solutions": "تقنية المعلومات أو حلول رقمية",
  "Something else": "شيء آخر",
  "A little about your project": "أخبرنا قليلًا عن مشروعك",
  "Send your enquiry": "أرسل استفسارك",
  "Your enquiry is sent through FormSubmit to our inbox. FormSubmit retains submissions for up to 30 days.": "يُرسل استفسارك عبر FormSubmit إلى بريدنا. تحتفظ FormSubmit بالرسائل لمدة تصل إلى 30 يومًا.",
  "Building your digital future.": "نبني مستقبلك الرقمي.",
  "One thoughtful solution at a time.": "حل رقمي مدروس في كل مرة.",
  "Back to top": "العودة إلى الأعلى",
  "Made with care": "صُنع بعناية",
  "Say hello": "تواصل معنا",
  "Say hello ↗": "تواصل معنا ↗",
};

const languageAttributes = [
  { selector: ".navigation", attribute: "aria-label", english: "Main navigation", arabic: "القائمة الرئيسية" },
  { selector: ".trust-strip", attribute: "aria-label", english: "Our approach", arabic: "نهجنا" },
  { selector: ".hero-art", attribute: "aria-label", english: "Digital product design illustration", arabic: "رسم توضيحي لتصميم منتج رقمي" },
  { selector: ".brand", attribute: "aria-label", english: "Novex Digital Solutions home", arabic: "الصفحة الرئيسية لـ Novex Digital Solutions" },
  { selector: ".art-core img", attribute: "alt", english: "Novex blue gradient N mark", arabic: "شعار Novex بحرف N وتدرج أزرق" },
  { selector: ".project-art-one .project-photo", attribute: "alt", english: "Harbor & Pine project team collaborating", arabic: "فريق مشروع Harbor & Pine يتعاون" },
  { selector: ".project-art-two .project-photo", attribute: "alt", english: "Juniper Kitchen app development concept", arabic: "تصور لتطوير تطبيق Juniper Kitchen" },
  { selector: ".project-art-three .project-photo", attribute: "alt", english: "Fieldwork Operations asset management dashboard concept", arabic: "تصور لوحة إدارة الأصول لمشروع Fieldwork Operations" },
  { selector: ".tech-list", attribute: "aria-label", english: "Technologies we work with", arabic: "التقنيات التي نستخدمها" },
  { selector: ".service-card:nth-of-type(1) .card-arrow", attribute: "aria-label", english: "Discuss websites and landing pages", arabic: "ناقش المواقع وصفحات الهبوط" },
  { selector: ".service-card:nth-of-type(2) .card-arrow", attribute: "aria-label", english: "Discuss business systems", arabic: "ناقش أنظمة الأعمال" },
  { selector: ".service-card:nth-of-type(3) .card-arrow", attribute: "aria-label", english: "Discuss IT and digital solutions", arabic: "ناقش تقنية المعلومات والحلول الرقمية" },
  { selector: ".project-card:nth-of-type(1) .project-info a", attribute: "aria-label", english: "Ask about the Harbor and Pine project", arabic: "استفسر عن مشروع Harbor and Pine" },
  { selector: ".project-card:nth-of-type(2) .project-info a", attribute: "aria-label", english: "Ask about the Juniper Kitchen project", arabic: "استفسر عن مشروع Juniper Kitchen" },
  { selector: ".project-card:nth-of-type(3) .project-info a", attribute: "aria-label", english: "Ask about the Fieldwork Operations project", arabic: "استفسر عن مشروع Fieldwork Operations" },
  { selector: "#name", attribute: "placeholder", english: "How should we address you?", arabic: "بماذا نناديك؟" },
  { selector: "#email", attribute: "placeholder", english: "you@company.com", arabic: "you@company.com" },
  { selector: "#message", attribute: "placeholder", english: "What's on your mind?", arabic: "ما الذي يدور في ذهنك؟" },
];

const translatableTextNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  if (node.nodeValue.trim()) translatableTextNodes.push({ node, english: node.nodeValue });
}

let isArabic = false;

function setLanguage(useArabic) {
  isArabic = useArabic;
  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = isArabic
    ? "Novex للحلول الرقمية — نبني المستقبل"
    : "Novex Digital Solutions — Build what's next";
  document.querySelector('meta[name="description"]').content = isArabic
    ? "تبتكر Novex للحلول الرقمية مواقع وأنظمة برمجية مدروسة تساعد الشركات الطموحة على النمو."
    : "Novex Digital Solutions builds thoughtful websites and software systems that help ambitious businesses grow.";

  translatableTextNodes.forEach(({ node, english }) => {
    if (!node.isConnected) return;
    if (!isArabic) {
      node.nodeValue = english;
      return;
    }

    const text = english.trim().replace(/\s+/g, " ");
    const translation = arabicTranslations[text];
    if (translation) {
      const leadingWhitespace = english.match(/^\s*/)[0];
      const trailingWhitespace = english.match(/\s*$/)[0];
      node.nodeValue = `${leadingWhitespace}${translation}${trailingWhitespace}`;
    }
  });

  languageAttributes.forEach(({ selector, attribute, english, arabic }) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.setAttribute(attribute, isArabic ? arabic : english);
    });
  });

  if (languageToggle) {
    languageToggle.textContent = isArabic ? "English" : "العربية";
    languageToggle.setAttribute("aria-label", isArabic ? "التبديل إلى الإنجليزية" : "Switch to Arabic");
    languageToggle.setAttribute("lang", isArabic ? "en" : "ar");
  }
  if (menuToggle) {
    const menuIsOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute(
      "aria-label",
      isArabic
        ? menuIsOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل"
        : menuIsOpen ? "Close navigation menu" : "Open navigation menu",
    );
  }
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => setLanguage(!isArabic));
}

if (year) {
  year.textContent = new Date().getFullYear();
}

function closeMenu() {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", isArabic ? "فتح قائمة التنقل" : "Open navigation menu");
  navMenu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isArabic
        ? isOpen ? "فتح قائمة التنقل" : "إغلاق قائمة التنقل"
        : isOpen ? "Open navigation menu" : "Close navigation menu",
    );
    navMenu.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const formData = Object.fromEntries(new FormData(contactForm).entries());
    const pageUrl = new URL(window.location.href);
    pageUrl.hash = "";
    pageUrl.search = "";
    formData._url = pageUrl.href;
    if (submitButton) submitButton.disabled = true;
    formFeedback.classList.remove("is-error");
    formFeedback.textContent = "Sending your enquiry…";
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch("https://formsubmit.co/ajax/novexdigital@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });
      const responseBody = await response.text();
      let result;
      try {
        result = JSON.parse(responseBody);
      } catch {
        throw new Error(
          response.status >= 500
            ? `The email service is temporarily unavailable (HTTP ${response.status}).`
            : "The email service returned an unreadable response. Please try again.",
        );
      }

      if (!response.ok || String(result.success).toLowerCase() !== "true") {
        throw new Error(
          response.status >= 500
            ? `The email service is temporarily unavailable (HTTP ${response.status}).`
            : result.message || `The email service returned status ${response.status}.`,
        );
      }

      formFeedback.textContent = "Thanks—your enquiry has been sent. We’ll be in touch soon.";
      contactForm.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      formFeedback.classList.add("is-error");
      const reason = error instanceof DOMException && error.name === "AbortError"
        ? "The email service did not respond in time."
        : error instanceof Error
          ? error.message
          : "An unexpected error occurred.";
      formFeedback.textContent = `Unable to send: ${reason} Please email novexdigital@gmail.com if you need help.`;
    } finally {
      window.clearTimeout(timeoutId);
      if (submitButton) submitButton.disabled = false;
    }
  });
}
