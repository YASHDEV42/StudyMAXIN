import type { Locale } from "@/lib/i18n";

type CourseQuiz = {
  id: string;
  title: Record<Locale, string>;
  link: Record<Locale, string>;
};

// Course quizzes served under /[locale]/quiz/[courseId]/. The Operating
// Systems trainer keeps its original /[locale]/quiz/ address.
export const courseQuizzes: CourseQuiz[] = [
  {
    id: "database-management",
    title: {
      tr: "Veritabanı Yönetim Sistemleri Soru Bankası",
      ar: "بنك أسئلة نظم إدارة قواعد البيانات",
    },
    link: { tr: "Veritabanı testi", ar: "اختبار قواعد البيانات" },
  },
  {
    id: "software-design",
    title: {
      tr: "Yazılım Tasarımı ve Mimarisi Soru Bankası",
      ar: "بنك أسئلة تصميم البرمجيات ومعماريتها",
    },
    link: { tr: "Yazılım Tasarımı testi", ar: "اختبار تصميم البرمجيات" },
  },
  {
    id: "information-systems-security",
    title: {
      tr: "Bilgi Sistemleri ve Güvenliği Soru Bankası",
      ar: "بنك أسئلة نظم المعلومات وأمنها",
    },
    link: { tr: "Bilgi Güvenliği testi", ar: "اختبار أمن المعلومات" },
  },
];

export const findCourseQuiz = (courseId: string) =>
  courseQuizzes.find(({ id }) => id === courseId);
