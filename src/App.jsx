import React, { useState } from "react";
import img from "../src/img/showimg.png";
import {
  QueryClient,
  QueryClientProvider,
  useInfiniteQuery,
} from "@tanstack/react-query";
import {
  Globe,
  ChevronDown,
  BookOpen,
  Mic,
  Headphones,
  PenTool,
  User,
  Mail,
  Phone,
  MapPin,
  Check,
  Loader2,
} from "lucide-react";

const queryClient = new QueryClient();

const translations = {
  uz: {
    nav: "Bosh sahifa",
    getStarted: "Boshlash",
    hero: {
      title: "Istalgan Chet Tilini",
      subtitle: "O'rganing",
      description:
        "Zamonaviy usullar bilan ingliz, rus va boshqa tillarni professional o'rganing",
      button: "Boshlash",
    },
    courses: {
      title: "Kurslar",
      loadMore: "Ko'proq yuklash",
      loading: "Yuklanmoqda...",
      noMore: "Barcha kurslar yuklandi",
    },
    skills: {
      title: "Ko'nikmalar",
      speaking: "Gapirish",
      speakingDesc: "Jonli suhbatlarda gapirish ko'nikmasini rivojlantiring",
      writing: "Yozish",
      writingDesc: "Yozish ko'nikmalaringizni mukammallashtiring",
      reading: "O'qish",
      readingDesc: "O'qish tezligingizni oshiring",
      listening: "Tinglash",
      listeningDesc: "Tinglash qobiliyatingizni yaxshilang",
      learnMore: "Batafsil",
    },
    about: {
      title: "Biz Haqimizda",
      description:
        "Biz 2020-yildan beri til o'rgatish sohasida faoliyat yuritamiz. Zamonaviy metodikalar va tajribali o'qituvchilar bilan minglab talabaga til bilimini beramiz.",
      students: "Talabalar",
      teachers: "O'qituvchilar",
      courses: "Kurslar",
    },
    pricing: {
      title: "Narxlar",
      perMonth: "/oy",
      selectPlan: "Rejani tanlash",
      basic: "Oddiy",
      basicFeatures: [
        "Haftada 2 dars",
        "Guruh darslari",
        "Asosiy materiallar",
        "Online platforma",
      ],
      standard: "Standart",
      standardFeatures: [
        "Haftada 4 dars",
        "Kichik guruhlar",
        "Barcha materiallar",
        "Speaking club",
        "Sertifikat",
      ],
      premium: "Premium",
      premiumFeatures: [
        "Individual darslar",
        "Cheksiz resurslar",
        "Shaxsiy mentor",
        "Speaking club",
        "Xalqaro sertifikat",
      ],
    },
    contact: {
      title: "Bog'laning",
      description: "Savol-javoblar uchun biz bilan bog'laning",
      submit: "Yuborish",
    },
  },
  ru: {
    nav: "Главная",
    getStarted: "Начать",
    hero: {
      title: "Изучайте Любой",
      subtitle: "Иностранный Язык",
      description:
        "Изучайте английский, русский и другие языки профессионально с современными методами",
      button: "Начать",
    },
    courses: {
      title: "Курсы",
      loadMore: "Загрузить ещё",
      loading: "Загрузка...",
      noMore: "Все курсы загружены",
    },
    skills: {
      title: "Навыки",
      speaking: "Говорение",
      speakingDesc: "Развивайте навыки в живых беседах",
      writing: "Письмо",
      writingDesc: "Совершенствуйте навыки письма",
      reading: "Чтение",
      readingDesc: "Увеличьте скорость чтения",
      listening: "Аудирование",
      listeningDesc: "Улучшите способность слушать",
      learnMore: "Подробнее",
    },
    about: {
      title: "О Нас",
      description:
        "Мы работаем в обучении языкам с 2020 года. С современными методиками и опытными преподавателями обучаем тысячи студентов.",
      students: "Студентов",
      teachers: "Преподавателей",
      courses: "Курсов",
    },
    pricing: {
      title: "Цены",
      perMonth: "/мес",
      selectPlan: "Выбрать план",
      basic: "Базовый",
      basicFeatures: [
        "2 урока в неделю",
        "Групповые занятия",
        "Основные материалы",
        "Онлайн платформа",
      ],
      standard: "Стандарт",
      standardFeatures: [
        "4 урока в неделю",
        "Малые группы",
        "Все материалы",
        "Speaking club",
        "Сертификат",
      ],
      premium: "Премиум",
      premiumFeatures: [
        "Индивидуальные уроки",
        "Безлимитные ресурсы",
        "Личный ментор",
        "Speaking club",
        "Международный сертификат",
      ],
    },
    contact: {
      title: "Связаться",
      description: "Свяжитесь с нами для вопросов",
      submit: "Отправить",
    },
  },
  en: {
    nav: "Home",
    getStarted: "Get Started",
    hero: {
      title: "Learn Any",
      subtitle: "Foreign Language",
      description:
        "Learn English, Russian and other languages professionally with modern methods",
      button: "Get Started",
    },
    courses: {
      title: "Courses",
      loadMore: "Load More",
      loading: "Loading...",
      noMore: "All courses loaded",
    },
    skills: {
      title: "Skills",
      speaking: "Speaking",
      speakingDesc: "Develop speaking skills in conversations",
      writing: "Writing",
      writingDesc: "Perfect your writing skills",
      reading: "Reading",
      readingDesc: "Increase your reading speed",
      listening: "Listening",
      listeningDesc: "Improve listening ability",
      learnMore: "Learn More",
    },
    about: {
      title: "About Us",
      description:
        "We work in language education since 2020. With modern methods and experienced teachers we teach thousands of students.",
      students: "Students",
      teachers: "Teachers",
      courses: "Courses",
    },
    pricing: {
      title: "Pricing",
      perMonth: "/month",
      selectPlan: "Select Plan",
      basic: "Basic",
      basicFeatures: [
        "2 lessons per week",
        "Group classes",
        "Basic materials",
        "Online platform",
      ],
      standard: "Standard",
      standardFeatures: [
        "4 lessons per week",
        "Small groups",
        "All materials",
        "Speaking club",
        "Certificate",
      ],
      premium: "Premium",
      premiumFeatures: [
        "Individual lessons",
        "Unlimited resources",
        "Personal mentor",
        "Speaking club",
        "International certificate",
      ],
    },
    contact: {
      title: "Contact",
      description: "Contact us for questions",
      submit: "Submit",
    },
  },
};

function LanguageSwitcher({ currentLang, onLanguageChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "uz", name: "O'zbek", flag: "🇺🇿" },
    { code: "ru", name: "Русский", flag: "🇷🇺" },
    { code: "en", name: "English", flag: "🇬🇧" },
  ];

  const currentLanguage = languages.find((lang) => lang.code === currentLang);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 transition-colors rounded"
      >
        <Globe className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">
          {currentLanguage.name}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-gray-600 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-1 right-0 bg-white border border-gray-200 rounded shadow-lg overflow-hidden z-50 min-w-[140px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                onLanguageChange(lang.code);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                lang.code === currentLang ? "bg-gray-100" : ""
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const fetchCourses = async ({ pageParam = 0 }) => {
  const limit = 6;
  const skip = pageParam * limit;

  const response = await fetch(
    `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) throw new Error("Network error");

  return response.json();
};

function CoursesSection({ t }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["courses"],
      queryFn: fetchCourses,
      getNextPageParam: (lastPage, allPages) => {
        const totalFetched = allPages.length * 6;
        return totalFetched < 30 ? allPages.length : undefined;
      },
      initialPageParam: 0,
    });

  if (isLoading) {
    return (
      <section className="w-full py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            {t.courses.title}
          </h2>
          <div className="flex justify-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-gray-400" />
          </div>
        </div>
      </section>
    );
  }

  const allCourses = data?.pages.flatMap((page) => page.products) ?? [];

  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          {t.courses.title}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {allCourses.map((course, idx) => (
            <div
              key={`${course.id}-${idx}`}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <div className="h-48 bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
                <img src={img} alt="" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {course.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibol">
                    {course.category}
                  </span>
                  <span className="text-lg font-bold text-gray-900">
                    ${course.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {hasNextPage && (
          <div className="flex justify-center">
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="px-8 py-3 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isFetchingNextPage ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t.courses.loading}
                </>
              ) : (
                <>
                  {t.courses.loadMore}
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {!hasNextPage && allCourses.length > 0 && (
          <div className="text-center py-6">
            <p className="text-sm text-gray-600 font-medium">
              {t.courses.noMore} ✓
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function IllustrationPerson({ className }) {
  return <img src={img} alt="" />;
}

function MainSite() {
  const [lang, setLang] = useState("uz");
  const t = translations[lang];

  return (
    <div className="w-full min-h-screen bg-white">
      <nav className="w-full border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-gray-900">Bri<span className="text-[#949494]">tlex</span></div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
              {t.nav}
            </a>
            <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />
            <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded hover:bg-gray-800 transition-colors">
              {t.getStarted}
            </button>
          </div>
        </div>
      </nav>

      <section className="w-full bg-purple-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <div className="inline-block px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-700">
              100 DAYS OF CODE
            </div>
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              {t.hero.title}
              <br />
              <span >{t.hero.subtitle}</span>
            </h1>
            <p className="text-gray-600 text-base leading-relaxed">
              {t.hero.description}
            </p>
            <button className="px-6 py-3 bg-black text-white text-sm font-medium rounded hover:bg-gray-800 transition-colors">
              {t.hero.button}
            </button>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-full max-w-sm">
              <img src={img} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            {t.skills.title}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Mic,
                title: t.skills.speaking,
                desc: t.skills.speakingDesc,
              },
              {
                icon: PenTool,
                title: t.skills.writing,
                desc: t.skills.writingDesc,
              },
              {
                icon: BookOpen,
                title: t.skills.reading,
                desc: t.skills.readingDesc,
              },
              {
                icon: Headphones,
                title: t.skills.listening,
                desc: t.skills.listeningDesc,
              },
            ].map((skill, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                  <img src={img} alt="" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {skill.title}
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  {skill.desc}
                </p>
                <button className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
                  {t.skills.learnMore}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CoursesSection t={t} />

      <section className="w-full py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.about.title}
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              {t.about.description}
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">800</div>
                <div className="text-sm text-gray-600">{t.about.students}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">18</div>
                <div className="text-sm text-gray-600">{t.about.teachers}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">6</div>
                <div className="text-sm text-gray-600">{t.about.courses}</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img src={img} alt="" />
          </div>
        </div>
      </section>

      <section className="w-full py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            {t.pricing.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: t.pricing.basic,
                price: "100,000",
                features: t.pricing.basicFeatures,
              },
              {
                title: t.pricing.standard,
                price: "200,000",
                features: t.pricing.standardFeatures,
                popular: true,
              },
              {
                title: t.pricing.premium,
                price: "350,000",
                features: t.pricing.premiumFeatures,
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`border rounded-lg p-6 bg-white ${
                  plan.popular
                    ? "border-purple-500 border-2 shadow-lg"
                    : "border-gray-200"
                }`}
              >
                <div className="text-center mb-6">
                  <img src={img} alt="" />

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {plan.title}
                  </h3>
                  <div className="text-3xl font-bold text-gray-900">
                    {plan.price}
                    <span className="text-base font-normal text-gray-600">
                      {t.pricing.perMonth}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-2.5 text-sm font-medium rounded transition-colors ${
                    plan.popular
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {t.pricing.selectPlan}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="flex items-center justify-center">
            <img src={img} alt="" />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.contact.title}
            </h2>
            <p className="text-gray-600 text-base mb-6">
              {t.contact.description}
            </p>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-3 border border-gray-300 rounded text-sm focus:outline-none focus:border-gray-900"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border border-gray-300 rounded text-sm focus:outline-none focus:border-gray-900"
              />
              <textarea
                rows="4"
                placeholder="Message"
                className="w-full px-4 py-3 border border-gray-300 rounded text-sm focus:outline-none focus:border-gray-900 resize-none"
              />
              <button className="px-6 py-3 bg-black text-white text-sm font-medium rounded hover:bg-gray-800 transition-colors">
                {t.contact.submit}
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full bg-white border-t border-gray-200 py-6">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-600">
            © 2024 Blogo. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainSite />
    </QueryClientProvider>
  );
}
