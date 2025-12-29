export interface ManifestoPillar {
  id: string;
  title: {
    hi: string;
    en: string;
  };
  description: {
    hi: string;
    en: string;
  };
  icon: string; // Lucide icon name
  color: 'red' | 'green';
  metric?: {
    value: number;
    unit: string;
    label: {
      hi: string;
      en: string;
    };
  };
  gridSpan: {
    col: number;
    row: number;
  };
  keyPoints?: {
    hi: string[];
    en: string[];
  };
}

export const manifestoData: ManifestoPillar[] = [
  {
    id: 'pda',
    title: {
      hi: 'PDA',
      en: 'PDA',
    },
    description: {
      hi: 'पिछड़े, दलित और अल्पसंख्यकों का सम्मान',
      en: 'Respect for Backwards, Dalits, and Minorities',
    },
    icon: 'Users',
    color: 'red',
    gridSpan: {
      col: 2,
      row: 2,
    },
    keyPoints: {
      hi: [
        'सामाजिक न्याय और समानता सुनिश्चित करना',
        'पिछड़े वर्गों के लिए आरक्षण और अवसर',
        'दलित समुदाय के अधिकारों की रक्षा',
        'अल्पसंख्यकों के लिए शिक्षा और रोजगार',
      ],
      en: [
        'Ensuring social justice and equality',
        'Reservation and opportunities for backward classes',
        'Protecting the rights of Dalit community',
        'Education and employment for minorities',
      ],
    },
  },
  {
    id: 'infrastructure',
    title: {
      hi: 'एक्सप्रेस-वे की रफ़्तार',
      en: 'The Speed of Expressways',
    },
    description: {
      hi: 'विकास पर ध्यान',
      en: 'Focused on Development',
    },
    icon: 'Route',
    color: 'green',
    metric: {
      value: 302,
      unit: 'KM',
      label: {
        hi: 'आगरा-लखनऊ एक्सप्रेस-वे',
        en: 'Agra-Lucknow Expressway',
      },
    },
    gridSpan: {
      col: 2,
      row: 1,
    },
    keyPoints: {
      hi: [
        '302 किमी आगरा-लखनऊ एक्सप्रेस-वे',
        'लखनऊ मेट्रो का निर्माण',
        'सड़कों और पुलों का विकास',
        'शहरी और ग्रामीण कनेक्टिविटी में सुधार',
      ],
      en: [
        '302 KM Agra-Lucknow Expressway',
        'Construction of Lucknow Metro',
        'Development of roads and bridges',
        'Improved urban and rural connectivity',
      ],
    },
  },
  {
    id: 'digital',
    title: {
      hi: 'युवाओं को स्मार्ट भविष्य',
      en: 'Smart Future for Youth',
    },
    description: {
      hi: 'लैपटॉप और आईटी',
      en: 'Laptops and IT',
    },
    icon: 'Cpu',
    color: 'red',
    gridSpan: {
      col: 1,
      row: 2,
    },
    keyPoints: {
      hi: [
        'युवाओं को मुफ्त लैपटॉप वितरण',
        'आईटी शिक्षा और कौशल विकास',
        'डिजिटल साक्षरता कार्यक्रम',
        'स्टार्टअप और नवाचार को बढ़ावा',
      ],
      en: [
        'Free laptop distribution to youth',
        'IT education and skill development',
        'Digital literacy programs',
        'Promoting startups and innovation',
      ],
    },
  },
  {
    id: 'agriculture',
    title: {
      hi: 'अन्नदाता की खुशहाली',
      en: 'Prosperity of Farmers',
    },
    description: {
      hi: 'किसानों के लिए समृद्धि',
      en: 'Prosperity for Farmers',
    },
    icon: 'Wheat',
    color: 'green',
    gridSpan: {
      col: 1,
      row: 1,
    },
    keyPoints: {
      hi: [
        'किसानों को बेहतर मूल्य सुनिश्चित करना',
        'कृषि ऋण और सब्सिडी',
        'आधुनिक कृषि तकनीक',
        'फसल बीमा और सुरक्षा',
      ],
      en: [
        'Ensuring better prices for farmers',
        'Agricultural loans and subsidies',
        'Modern farming techniques',
        'Crop insurance and security',
      ],
    },
  },
];












