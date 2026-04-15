export const languages = {
  en: 'EN',
  vi: 'VI',
};

export const defaultLang = 'en' as const;

export const ui = {
  en: {
    // Nav
    'nav.essays':     'Essays',
    'nav.archive':    'Archive',
    'nav.collection': 'Collection',
    'nav.about':      'About',
    // Hero
    'hero.title':   "The Archivist's Journal",
    'hero.tagline': 'A digital sanctuary for long-form narrative, creative strategy, and the quiet pursuit of intentional growth.',
    // Sections
    'section.professional':     'Professional Insights',
    'section.professional.sub': 'Marketing & Strategy',
    'section.growth.label':     'Notes on Becoming',
    'section.growth.title':     'Personal Growth',
    'section.library.title':    'The Library',
    'section.library.desc':     "An ongoing curation of the volumes that have shaped the Archivist's worldview.",
    'section.library.browse':   'Browse all books →',
    // Newsletter
    'newsletter.title':       'Weekly Inklings in Your Inbox',
    'newsletter.desc':        "A curated dispatch of what I'm reading, writing, and pondering. Sent every Sunday morning at dawn.",
    'newsletter.placeholder': 'email@example.com',
    'newsletter.cta':         'Subscribe',
    // Posts
    'post.read':       'Read narrative',
    'post.readReview': 'Read review →',
    'post.minuteRead': 'minute read',
    // Article
    'article.essay':              'Essay',
    'article.reflection':         'Personal Reflection',
    'article.shareThoughts':      'Share these thoughts',
    'article.dialogue':           'Dialogue',
    'article.dialoguePlaceholder':'Offer a reflection…',
    'article.submit':             'Submit thought',
    // Footer
    'footer.copyright':  "The Archivist's Journal. Crafted for the Ethereal.",
    'footer.newsletter': 'Newsletter',
    'footer.privacy':    'Privacy',
    'footer.contact':    'Contact',
  },
  vi: {
    // Nav
    'nav.essays':     'Bài Viết',
    'nav.archive':    'Lưu Trữ',
    'nav.collection': 'Bộ Sưu Tập',
    'nav.about':      'Giới Thiệu',
    // Hero
    'hero.title':   'Nhật Ký Người Lưu Trữ',
    'hero.tagline': 'Không gian số dành cho những tự sự dài kỳ, chiến lược sáng tạo và hành trình lặng lẽ theo đuổi sự trưởng thành có chủ đích.',
    // Sections
    'section.professional':     'Góc Chuyên Môn',
    'section.professional.sub': 'Marketing & Chiến Lược',
    'section.growth.label':     'Những Ghi Chép Trưởng Thành',
    'section.growth.title':     'Phát Triển Bản Thân',
    'section.library.title':    'Thư Viện',
    'section.library.desc':     'Tuyển chọn những cuốn sách đã định hình thế giới quan của người lưu trữ.',
    'section.library.browse':   'Xem tất cả sách →',
    // Newsletter
    'newsletter.title':       'Những Dòng Mực Hằng Tuần',
    'newsletter.desc':        'Bản tin tuyển chọn về những gì tôi đang đọc, viết và suy ngẫm. Gửi mỗi sáng Chủ Nhật.',
    'newsletter.placeholder': 'email@example.com',
    'newsletter.cta':         'Đăng Ký',
    // Posts
    'post.read':       'Đọc bài viết',
    'post.readReview': 'Đọc đánh giá →',
    'post.minuteRead': 'phút đọc',
    // Article
    'article.essay':              'Bài Luận',
    'article.reflection':         'Suy Ngẫm Cá Nhân',
    'article.shareThoughts':      'Chia sẻ suy nghĩ',
    'article.dialogue':           'Đối Thoại',
    'article.dialoguePlaceholder':'Gửi một suy ngẫm…',
    'article.submit':             'Gửi suy nghĩ',
    // Footer
    'footer.copyright':  'Nhật Ký Người Lưu Trữ. Dành cho những tâm hồn lãng đãng.',
    'footer.newsletter': 'Bản Tin',
    'footer.privacy':    'Quyền Riêng Tư',
    'footer.contact':    'Liên Hệ',
  },
} as const;

export type Lang = keyof typeof ui;
export type TranslationKey = keyof typeof ui[typeof defaultLang];

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key];
  };
}
