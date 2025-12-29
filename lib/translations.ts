export type Language = 'hi' | 'en';

export interface Translations {
  nav: {
    home: string;
    about: string;
    leadership: string;
    manifesto: string;
    news: string;
    join: string;
    media: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
  };
  about: {
    title: string;
    content: string;
  };
  legacy: {
    title: string;
    subtitle: string;
    pdaTitle: string;
    pdaDesc: string;
  };
}

export const translations: Record<Language, Translations> = {
  hi: {
    nav: {
      home: 'मुख्य',
      about: 'विचारधारा',
      leadership: 'नेतृत्व',
      manifesto: 'संकल्प',
      news: 'समाचार',
      join: 'जुड़ें',
      media: 'मीडिया',
      contact: 'संपर्क',
    },
    hero: {
      title: 'प्रगति का पथ',
      subtitle: 'PDA: प्रगति का आधार',
    },
    about: {
      title: 'विचारधारा और विरासत',
      content: 'विकास और सामाजिक न्याय का संगम। लोहिया जी के विचार, नेताजी का संघर्ष और अखिलेश यादव का विजन।',
    },
    legacy: {
      title: 'मजबूत विरासत',
      subtitle: 'नेताजी के आदर्श, अखिलेश का विजन',
      pdaTitle: 'PDA: सामाजिक न्याय का पथ',
      pdaDesc: 'पिछड़े, दलित, अल्पसंख्यक - एक साथ, एक आवाज।',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      leadership: 'Leadership',
      manifesto: 'Manifesto',
      news: 'News',
      join: 'Join',
      media: 'Media',
      contact: 'Contact',
    },
    hero: {
      title: 'Path of Progress',
      subtitle: 'PDA: Foundation of Progress',
    },
    about: {
      title: 'Ideology & Legacy',
      content: "The fusion of Development and Social Justice. Lohia's thoughts, Netaji's struggle, and Akhilesh Yadav's vision.",
    },
    legacy: {
      title: 'Strong Legacy',
      subtitle: "Netaji's Values, Akhilesh's Vision",
      pdaTitle: 'PDA: The Path of Justice',
      pdaDesc: 'Backwards, Dalits, Minorities - One Strength, One Voice.',
    },
  },
};

