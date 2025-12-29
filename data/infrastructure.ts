export interface InfrastructureMilestone {
  id: string;
  name: {
    hi: string;
    en: string;
  };
  description: {
    hi: string;
    en: string;
  };
  image: string;
  stats?: {
    label: {
      hi: string;
      en: string;
    };
    value: string;
  };
}

export const infrastructureData: InfrastructureMilestone[] = [
  {
    id: 'expressway',
    name: {
      hi: 'आगरा-लखनऊ एक्सप्रेस-वे',
      en: 'Agra-Lucknow Expressway',
    },
    description: {
      hi: 'उत्तर प्रदेश की रीढ़',
      en: 'The Backbone of UP',
    },
    image: '/images/agra-lucknow-expressway.jpg',
    stats: {
      label: {
        hi: 'लंबाई',
        en: 'Length',
      },
      value: '302 KM',
    },
  },
  {
    id: 'metro',
    name: {
      hi: 'लखनऊ मेट्रो',
      en: 'Lucknow Metro',
    },
    description: {
      hi: 'शहरी क्रांति',
      en: 'Urban Revolution',
    },
    image: '/images/lucknow-metro.jpg',
    stats: {
      label: {
        hi: 'लाइनें',
        en: 'Lines',
      },
      value: '2',
    },
  },
  {
    id: 'stadium',
    name: {
      hi: 'एकाना स्टेडियम',
      en: 'Ekana Stadium',
    },
    description: {
      hi: 'वैश्विक खेल केंद्र',
      en: 'Global Sports Hub',
    },
    image: '/images/ekana-stadium.jpg',
    stats: {
      label: {
        hi: 'क्षमता',
        en: 'Capacity',
      },
      value: '50,000',
    },
  },
  {
    id: 'it-city',
    name: {
      hi: 'आईटी सिटी लखनऊ',
      en: 'IT City Lucknow',
    },
    description: {
      hi: 'नौकरियों का भविष्य',
      en: 'The Future of Jobs',
    },
    image: '/images/it-city-lucknow.jpg',
    stats: {
      label: {
        hi: 'निवेश',
        en: 'Investment',
      },
      value: '₹500 Cr',
    },
  },
];












