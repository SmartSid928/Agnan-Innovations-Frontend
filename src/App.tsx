import { Fragment, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import './App.css'

type Language = 'en' | 'ta'

const translations = {
  en: {
    pageTitle: 'Agnan Innovations | Research, Innovation & Learning',
    metaDescription:
      'Agnan Innovations brings research, science, technology and student-focused STEM learning together in Tamil Nadu.',
    topLine: 'Curiosity into capability, for every generation.',
    callAgnan: 'Call Agnan',
    homeLabel: 'Agnan Innovations home',
    navigationLabel: 'Main navigation',
    nav: {
      about: 'About',
      services: 'Services',
      training: 'Training',
      research: 'Research',
      contact: 'Contact',
    },
    talk: "Let's talk",
    languageButton: 'தமிழ்',
    languageLabel: 'Switch language to Tamil',
    openNavigation: 'Open navigation',
    closeNavigation: 'Close navigation',
    heroEyebrow: 'SCIENCE · RESEARCH · LEARNING',
    heroTitle: 'Big ideas start with',
    heroEmphasis: 'curiosity.',
    heroDescription:
      'From research and innovation to hands-on STEM learning, we help ideas grow into knowledge, skills and possibility.',
    discoverServices: 'Discover what we do',
    meetAgnan: 'Meet Agnan',
    heroProof: 'Research-minded. Student-focused. Future-ready.',
    heroAria: 'Agnan Innovations logo and focus areas',
    heroImageAlt: 'Agnan Innovations emblem',
    heroResearch: 'Research',
    heroRobotics: 'Robotics',
    heroLearning: 'Learning',
    ideasGrow: 'Ideas grow here',
    scrollExplore: 'Scroll to explore',
    basedIn: 'Based in Tamil Nadu, India',
    expertiseAria: 'Our focus',
    expertise: ['Curiosity', 'Research', 'Technology', 'Education'],
    aboutEyebrow: 'A LITTLE ABOUT US',
    aboutTitle: 'Knowledge that moves',
    aboutEmphasis: 'things forward.',
    aboutDescription:
      'Agnan Innovations Private Limited brings research, technology and education together. We support scientific work while helping students discover the joy of learning by doing.',
    knowUs: 'Get to know us',
    visionLabel: '01 / OUR VISION',
    visionTitle: 'A future shaped by knowledge.',
    visionDescription:
      'Encourage ideas, scientific thinking and innovation that can make a meaningful difference.',
    missionLabel: '02 / OUR MISSION',
    missionTitle: 'Make learning tangible.',
    missionDescription:
      'Connect research and practical experiences with accessible, student-centred education.',
    servicesEyebrow: 'WHAT WE DO',
    servicesTitle: 'Curiosity, put to',
    servicesEmphasis: 'work.',
    servicesIntro:
      'Thoughtful support for researchers, institutions and the next generation of makers.',
    enquire: 'Enquire',
    enquireAbout: 'Enquire about',
    services: [
      {
        title: 'Research & R&D',
        description:
          'Research article writing and experimental work across physics, chemistry and nanotechnology.',
      },
      {
        title: 'Publications & technical content',
        description:
          'Clear, rigorous technical writing and publication support for research and industry.',
      },
      {
        title: 'Patent filing support',
        description:
          'Guidance to help organise, document and move innovative ideas towards a patent filing.',
      },
      {
        title: 'Drone technology',
        description:
          'Practical drone training that introduces students to flight, design and real-world applications.',
      },
      {
        title: 'Robotics workshops',
        description:
          'Hands-on robotics sessions where learners build, test and refine their ideas.',
      },
      {
        title: 'Academic coaching & consultancy',
        description:
          'Personalised coaching, STEM learning and academic guidance for school and college students.',
      },
    ],
    academyEyebrow: 'HELLO MASTER ACADEMY',
    academyTitle: 'Learning that goes',
    academyEmphasis: 'beyond the classroom.',
    academyDescription:
      "A unit of Agnan Innovations, Hello Master Academy helps learners build strong foundations and explore what's possible.",
    programs: [
      { title: 'School support', detail: 'Classes 1–12 · All subjects · Multiple boards' },
      { title: 'NEET & JEE foundation', detail: 'Early competitive-exam preparation from Class 6' },
      { title: 'Skills for tomorrow', detail: 'Coding · Robotics · Spoken English' },
      { title: 'Project support', detail: 'School and college projects, with practical guidance' },
    ],
    askAboutClasses: 'Ask about classes',
    academyLabel: 'Academy:',
    academyPosterAlt: 'Hello Master Academy programme poster',
    academyPosterTitle: 'Learn better. Achieve greater.',
    academyPosterNote: 'Learning support & STEM enrichment',
    translatedPoster: {
      kicker: 'புதிய சேர்க்கை',
      heading: 'ஹலோ மாஸ்டர் அகாடமி',
      promise: 'நன்றாகக் கற்போம் · சிறப்பாகச் சாதிப்போம்',
      standards: '1–12ஆம் வகுப்பு · அனைத்துப் பாடங்களும்',
      foundation: '6ஆம் வகுப்பு முதல் NEET / JEE அடித்தளம்',
      skills: 'குறியீட்டாக்கம் · ரோபோட்டிக்ஸ் · ஆங்கிலப் பேச்சுப் பயிற்சி',
      projects: 'பள்ளி மற்றும் கல்லூரித் திட்டங்களுக்கு வழிகாட்டுதல்',
      boards: 'CBSE · மாநில வாரியம் · IGCSE · ICSE',
    },
    researchEyebrow: 'RESEARCH & PUBLICATIONS',
    researchTitle: 'Good questions lead to',
    researchEmphasis: 'new ground.',
    researchIntro:
      'Explore our areas of support and get in touch to discuss a project, publication or potential collaboration.',
    researchAreas: [
      {
        title: 'Publications',
        text: 'Research article writing and technical content support in science and technology.',
      },
      {
        title: 'Ongoing research',
        text: 'Discuss experimental work and R&D ideas in physics, chemistry and nanotechnology.',
      },
      {
        title: 'Patents',
        text: 'Get guidance on documenting your idea and exploring patent filing support.',
      },
      {
        title: 'Collaborations',
        text: 'Connect with us to explore research, education and technology partnerships.',
      },
    ],
    discuss: 'Discuss',
    startConversation: 'Start a conversation',
    researchFootnote:
      "Have a paper, research idea or patent question? Tell us what you're working on.",
    talkToTeam: 'Talk to our team',
    contactEyebrow: "LET'S MAKE A START",
    contactTitle: 'Have a question or an idea?',
    contactIntro:
      "Tell us what you're looking for. We'll help you find the right next step.",
    formTitle: 'Send us a note',
    formIntro: "We'd love to hear from you.",
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    interest: 'What can we help with?',
    interests: [
      'Research & R&D',
      'Publications & technical writing',
      'Patent filing support',
      'Drone or robotics training',
      'Academic coaching',
      'Other enquiry',
    ],
    message: 'Your message',
    messagePlaceholder: 'A little about what you have in mind...',
    continueEmail: 'Continue by email',
    emailNote:
      'Gmail will open with your message ready to send. Sign in to the account you want to use.',
    emailSubject: 'Website enquiry',
    emailName: 'Name',
    emailInterest: 'Interested in',
    address:
      'Plot No. 11, Ground Floor, Kumaran Nagar 1st Street, Chinglepet, Mannivakkam, Kanchipuram – 600048, Tamil Nadu',
    footerTagline: 'Research. Innovation. Learning.',
    footerDescription: 'A brighter idea can start anywhere.',
    copyright: 'Agnan Innovations Private Limited',
    backToTop: 'Back to top',
    pageLanguage: 'en',
  },
  ta: {
    pageTitle: 'அக்னான் இனோவேஷன்ஸ் | ஆராய்ச்சி, புதுமை & கற்றல்',
    metaDescription:
      'தமிழ்நாட்டில் ஆராய்ச்சி, அறிவியல், தொழில்நுட்பம் மற்றும் மாணவர் மைய STEM கற்றலை ஒருங்கிணைக்கும் அக்னான் இனோவேஷன்ஸ்.',
    topLine: 'ஒவ்வொரு தலைமுறையின் ஆர்வத்தையும் திறனாக மாற்றுவோம்.',
    callAgnan: 'அக்னானை அழைக்கவும்',
    homeLabel: 'அக்னான் இனோவேஷன்ஸ் முகப்பு',
    navigationLabel: 'முதன்மை வழிசெலுத்தல்',
    nav: {
      about: 'எங்களைப் பற்றி',
      services: 'சேவைகள்',
      training: 'பயிற்சி',
      research: 'ஆராய்ச்சி',
      contact: 'தொடர்பு',
    },
    talk: 'பேசலாம்',
    languageButton: 'English',
    languageLabel: 'Switch language to English',
    openNavigation: 'வழிசெலுத்தலைத் திற',
    closeNavigation: 'வழிசெலுத்தலை மூடு',
    heroEyebrow: 'அறிவியல் · ஆராய்ச்சி · கற்றல்',
    heroTitle: 'பெரிய எண்ணங்கள் தொடங்குவது',
    heroEmphasis: 'ஆர்வத்தில்தான்.',
    heroDescription:
      'ஆராய்ச்சி, புதுமை மற்றும் செய்முறை STEM கற்றல் வழியாக, எண்ணங்களை அறிவாகவும் திறன்களாகவும் வளர்த்தெடுக்கிறோம்.',
    discoverServices: 'எங்கள் சேவைகளைப் பாருங்கள்',
    meetAgnan: 'அக்னானை அறியுங்கள்',
    heroProof: 'ஆராய்ச்சி சிந்தனை · மாணவர் மையம் · எதிர்காலத் தயாரிப்பு',
    heroAria: 'அக்னான் இனோவேஷன்ஸ் குறியீடும் முக்கியத் துறைகளும்',
    heroImageAlt: 'அக்னான் இனோவேஷன்ஸ் சின்னம்',
    heroResearch: 'ஆராய்ச்சி',
    heroRobotics: 'ரோபோட்டிக்ஸ்',
    heroLearning: 'கற்றல்',
    ideasGrow: 'எண்ணங்கள் இங்கே வளர்கின்றன',
    scrollExplore: 'மேலும் காண கீழே செல்லுங்கள்',
    basedIn: 'தமிழ்நாடு, இந்தியா',
    expertiseAria: 'எங்கள் கவனம்',
    expertise: ['ஆர்வம்', 'ஆராய்ச்சி', 'தொழில்நுட்பம்', 'கல்வி'],
    aboutEyebrow: 'எங்களைப் பற்றி',
    aboutTitle: 'அறிவு முன்னேற்றத்தை',
    aboutEmphasis: 'உருவாக்குகிறது.',
    aboutDescription:
      'அக்னான் இனோவேஷன்ஸ் பிரைவேட் லிமிடெட் ஆராய்ச்சி, தொழில்நுட்பம் மற்றும் கல்வியை ஒருங்கிணைக்கிறது. அறிவியல் பணிகளுக்கு ஆதரவளிப்பதோடு, செய்முறை அனுபவத்தின் மூலம் மாணவர்கள் கற்றலின் மகிழ்ச்சியைக் கண்டறிய உதவுகிறோம்.',
    knowUs: 'எங்களை அறியுங்கள்',
    visionLabel: '01 / எங்கள் தொலைநோக்கு',
    visionTitle: 'அறிவால் வடிவமைக்கப்படும் எதிர்காலம்.',
    visionDescription:
      'அர்த்தமுள்ள மாற்றத்தை உருவாக்கும் எண்ணங்கள், அறிவியல் சிந்தனை மற்றும் புதுமையை ஊக்குவித்தல்.',
    missionLabel: '02 / எங்கள் நோக்கம்',
    missionTitle: 'கற்றலைச் செயல்வடிவமாக்குவோம்.',
    missionDescription:
      'ஆராய்ச்சியையும் செய்முறை அனுபவத்தையும் அனைவரும் அணுகக்கூடிய மாணவர் மையக் கல்வியுடன் இணைத்தல்.',
    servicesEyebrow: 'எங்கள் சேவைகள்',
    servicesTitle: 'ஆர்வத்தைச் செயலாக்குவோம்.',
    servicesEmphasis: '',
    servicesIntro:
      'ஆராய்ச்சியாளர்கள், நிறுவனங்கள் மற்றும் அடுத்த தலைமுறை உருவாக்குநர்களுக்கு அர்த்தமுள்ள ஆதரவு.',
    enquire: 'விசாரிக்கவும்',
    enquireAbout: 'இதுகுறித்து விசாரிக்கவும்:',
    services: [
      {
        title: 'ஆராய்ச்சி & R&D',
        description:
          'இயற்பியல், வேதியியல், நானோ தொழில்நுட்பத் துறைகளில் ஆய்வுக் கட்டுரை எழுதுதல் மற்றும் பரிசோதனைப் பணிகள்.',
      },
      {
        title: 'வெளியீடுகள் & தொழில்நுட்ப உள்ளடக்கம்',
        description:
          'ஆராய்ச்சி மற்றும் தொழில்துறைக்கான தெளிவான தொழில்நுட்ப எழுத்து, வெளியீட்டு ஆதரவு.',
      },
      {
        title: 'காப்புரிமை தாக்கல் ஆதரவு',
        description:
          'புதுமையான யோசனைகளை ஆவணப்படுத்தி, காப்புரிமை தாக்கல் செய்வதற்கான வழிகாட்டுதல்.',
      },
      {
        title: 'ட்ரோன் தொழில்நுட்பம்',
        description:
          'பறத்தல், வடிவமைப்பு மற்றும் நடைமுறைப் பயன்பாடுகளை அறிமுகப்படுத்தும் செய்முறை ட்ரோன் பயிற்சி.',
      },
      {
        title: 'ரோபோட்டிக்ஸ் பயிலரங்குகள்',
        description:
          'கற்றவர்கள் தங்கள் யோசனைகளை உருவாக்கி, சோதித்து மேம்படுத்தும் செய்முறைப் பயிற்சிகள்.',
      },
      {
        title: 'கல்விப் பயிற்சி & ஆலோசனை',
        description:
          'பள்ளி மற்றும் கல்லூரி மாணவர்களுக்கான தனிப்பட்ட கல்வி வழிகாட்டல் மற்றும் STEM கற்றல்.',
      },
    ],
    academyEyebrow: 'ஹலோ மாஸ்டர் அகாடமி',
    academyTitle: 'வகுப்பறையைத் தாண்டும்',
    academyEmphasis: 'கற்றல் அனுபவம்.',
    academyDescription:
      'அக்னான் இனோவேஷன்ஸின் ஒரு பிரிவான ஹலோ மாஸ்டர் அகாடமி, வலுவான அடித்தளத்தை உருவாக்கி புதிய வாய்ப்புகளை ஆராய மாணவர்களுக்கு உதவுகிறது.',
    programs: [
      { title: 'பள்ளிக் கல்வி ஆதரவு', detail: '1–12ஆம் வகுப்பு · அனைத்துப் பாடங்கள் · பல்வேறு பாடத்திட்டங்கள்' },
      { title: 'NEET & JEE அடித்தளப் பயிற்சி', detail: '6ஆம் வகுப்பு முதல் போட்டித் தேர்வுகளுக்கான தயாரிப்பு' },
      { title: 'எதிர்காலத் திறன்கள்', detail: 'குறியீட்டாக்கம் · ரோபோட்டிக்ஸ் · ஆங்கிலப் பேச்சுப் பயிற்சி' },
      { title: 'திட்டப் பணிகளுக்கு ஆதரவு', detail: 'பள்ளி மற்றும் கல்லூரித் திட்டங்களுக்கு செய்முறை வழிகாட்டுதல்' },
    ],
    askAboutClasses: 'வகுப்புகள் குறித்து கேளுங்கள்',
    academyLabel: 'அகாடமி:',
    academyPosterAlt: 'ஹலோ மாஸ்டர் அகாடமி பயிற்சித் தகவல்',
    academyPosterTitle: 'நன்றாகக் கற்போம். சிறப்பாகச் சாதிப்போம்.',
    academyPosterNote: 'கற்றல் ஆதரவு & STEM திறன் வளர்ப்பு',
    translatedPoster: {
      kicker: 'புதிய சேர்க்கை',
      heading: 'ஹலோ மாஸ்டர் அகாடமி',
      promise: 'நன்றாகக் கற்போம் · சிறப்பாகச் சாதிப்போம்',
      standards: '1–12ஆம் வகுப்பு · அனைத்துப் பாடங்களும்',
      foundation: '6ஆம் வகுப்பு முதல் NEET / JEE அடித்தளம்',
      skills: 'குறியீட்டாக்கம் · ரோபோட்டிக்ஸ் · ஆங்கிலப் பேச்சுப் பயிற்சி',
      projects: 'பள்ளி மற்றும் கல்லூரித் திட்டங்களுக்கு வழிகாட்டுதல்',
      boards: 'CBSE · மாநில வாரியம் · IGCSE · ICSE',
    },
    researchEyebrow: 'ஆராய்ச்சி & வெளியீடுகள்',
    researchTitle: 'நல்ல கேள்விகள் திறப்பது',
    researchEmphasis: 'புதிய வழிகள்.',
    researchIntro:
      'எங்கள் ஆதரவுத் துறைகளைப் பாருங்கள். திட்டம், வெளியீடு அல்லது கூட்டாண்மை குறித்து பேச எங்களைத் தொடர்புகொள்ளுங்கள்.',
    researchAreas: [
      {
        title: 'வெளியீடுகள்',
        text: 'அறிவியல் மற்றும் தொழில்நுட்ப ஆய்வுக் கட்டுரை, தொழில்நுட்ப உள்ளடக்க எழுத்து ஆதரவு.',
      },
      {
        title: 'நடைபெற்று வரும் ஆராய்ச்சி',
        text: 'இயற்பியல், வேதியியல், நானோ தொழில்நுட்பப் பரிசோதனைகள் மற்றும் R&D யோசனைகள் குறித்து பேசுங்கள்.',
      },
      {
        title: 'காப்புரிமைகள்',
        text: 'உங்கள் யோசனையை ஆவணப்படுத்தவும், காப்புரிமை தாக்கல் ஆதரவைப் பெறவும் வழிகாட்டுதல்.',
      },
      {
        title: 'கூட்டாண்மைகள்',
        text: 'ஆராய்ச்சி, கல்வி மற்றும் தொழில்நுட்பக் கூட்டாண்மைகளை ஆராய எங்களுடன் இணையுங்கள்.',
      },
    ],
    discuss: 'பேசுங்கள்',
    startConversation: 'உரையாடலைத் தொடங்குங்கள்',
    researchFootnote:
      'ஆய்வுக் கட்டுரை, ஆராய்ச்சி யோசனை அல்லது காப்புரிமை தொடர்பான கேள்வி உள்ளதா? எங்களிடம் பகிருங்கள்.',
    talkToTeam: 'எங்கள் குழுவுடன் பேசுங்கள்',
    contactEyebrow: 'தொடங்கலாம்',
    contactTitle: 'கேள்வி அல்லது யோசனை உள்ளதா?',
    contactIntro:
      'உங்களுக்கு என்ன தேவை என்பதைச் சொல்லுங்கள். அடுத்த சரியான படியைத் தேர்ந்தெடுக்க உதவுகிறோம்.',
    formTitle: 'எங்களுக்கு எழுதுங்கள்',
    formIntro: 'உங்களிடமிருந்து கேட்க ஆவலாக உள்ளோம்.',
    name: 'பெயர்',
    namePlaceholder: 'உங்கள் பெயர்',
    email: 'மின்னஞ்சல்',
    emailPlaceholder: 'you@example.com',
    interest: 'எந்த உதவி தேவை?',
    interests: [
      'ஆராய்ச்சி & R&D',
      'வெளியீடுகள் & தொழில்நுட்ப எழுத்து',
      'காப்புரிமை தாக்கல் ஆதரவு',
      'ட்ரோன் அல்லது ரோபோட்டிக்ஸ் பயிற்சி',
      'கல்விப் பயிற்சி',
      'பிற விசாரணை',
    ],
    message: 'உங்கள் செய்தி',
    messagePlaceholder: 'உங்கள் யோசனையைப் பற்றி சுருக்கமாக எழுதுங்கள்...',
    continueEmail: 'மின்னஞ்சல் மூலம் தொடரவும்',
    emailNote:
      'Gmail-இல் உங்கள் செய்தி அனுப்பத் தயாராகத் திறக்கும். பயன்படுத்த விரும்பும் கணக்கில் உள்நுழைந்திருப்பதை உறுதிசெய்யவும்.',
    emailSubject: 'இணையதள விசாரணை',
    emailName: 'பெயர்',
    emailInterest: 'விருப்பம்',
    address:
      'பிளாட் எண் 11, தரைத்தளம், குமரன் நகர் 1வது தெரு, சிங்கிள்பேட், மண்ணிவாக்கம், காஞ்சிபுரம் – 600048, தமிழ்நாடு',
    footerTagline: 'ஆராய்ச்சி. புதுமை. கற்றல்.',
    footerDescription: 'ஒளிமயமான யோசனை எங்கிருந்தும் தொடங்கலாம்.',
    copyright: 'அக்னான் இனோவேஷன்ஸ் பிரைவேட் லிமிடெட்',
    backToTop: 'மேலே செல்லுங்கள்',
    pageLanguage: 'ta',
  },
} as const

const serviceIcons = [
  'research',
  'writing',
  'patent',
  'drone',
  'robot',
  'learning',
] as const

const researchIcons = ['writing', 'research', 'patent', 'collaboration'] as const

const navItems = [
  ['about', '#about'],
  ['services', '#services'],
  ['training', '#training'],
  ['research', '#research'],
  ['contact', '#contact'],
] as const

type IconName =
  | 'research'
  | 'writing'
  | 'patent'
  | 'drone'
  | 'robot'
  | 'learning'
  | 'collaboration'
  | 'arrow'
  | 'menu'
  | 'close'
  | 'pin'
  | 'phone'
  | 'mail'

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const shared = {
    'aria-hidden': true as const,
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.7,
    viewBox: '0 0 24 24',
  }

  const drawings: Record<IconName, ReactNode> = {
    research: (
      <>
        <path d="M9 3h6M10 3v6.2L5.5 17a2.6 2.6 0 0 0 2.2 4h8.6a2.6 2.6 0 0 0 2.2-4L14 9.2V3" />
        <path d="M8 15h8M9 18h6" />
        <circle cx="12" cy="12" r=".7" fill="currentColor" />
      </>
    ),
    writing: (
      <>
        <path d="M13.5 5H5v15h12v-8" />
        <path d="M8 9h5M8 12h4M8 16h3" />
        <path d="m14 14 5.7-5.7a1.6 1.6 0 0 1 2.3 2.3L16.3 17.3 13 18z" />
      </>
    ),
    patent: (
      <>
        <path d="M6 3.5h9l4 4V14" />
        <path d="M15 3.5v4h4M8.5 11h7M8.5 14h5" />
        <circle cx="16.5" cy="17" r="3.5" />
        <path d="m14.7 20.1-.6 2.4 2.4-1.1 2.4 1.1-.6-2.4" />
      </>
    ),
    drone: (
      <>
        <path d="M12 12 6 8M12 12l6-4M12 12v7M4 7l2-2 2 2-2 2zM16 7l2-2 2 2-2 2z" />
        <path d="M9.5 19h5M10 12h4M11 19l-1 2M13 19l1 2" />
        <circle cx="12" cy="12" r="1.5" />
      </>
    ),
    robot: (
      <>
        <rect x="5" y="7" width="14" height="12" rx="3" />
        <path d="M12 4v3M9 12h.01M15 12h.01M9 16h6M3 11v4M21 11v4" />
        <circle cx="12" cy="3" r="1" />
      </>
    ),
    learning: (
      <>
        <path d="m3 8 9-5 9 5-9 5zM7 10.2V15c2.8 2.4 7.2 2.4 10 0v-4.8M21 8v6" />
        <path d="M9 20h6" />
      </>
    ),
    collaboration: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.3" />
        <path d="M3.5 20a5.5 5.5 0 0 1 11 0M15 14a4.5 4.5 0 0 1 5.5 4.4" />
      </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    phone: (
      <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-5Z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
  }

  return <svg {...shared}>{drawings[name]}</svg>
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = t.pageLanguage
    document.title = t.pageTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.metaDescription)
  }, [t])

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `${t.emailSubject}: ${String(formData.get('interest'))}`
    const body = [
      `${t.emailName}: ${String(formData.get('name'))}`,
      `${t.email}: ${String(formData.get('email'))}`,
      `${t.emailInterest}: ${String(formData.get('interest'))}`,
      '',
      String(formData.get('message')),
    ].join('\n')
    const gmailUrl = new URL('https://mail.google.com/mail/')
    gmailUrl.search = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: 'info@agnaninnovations.com',
      su: subject,
      body,
    }).toString()
    window.location.assign(gmailUrl)
  }

  function changeLanguage() {
    setLanguage((current) => (current === 'en' ? 'ta' : 'en'))
    setMenuOpen(false)
  }

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span>{t.topLine}</span>
          <a href="tel:+919786300919">{t.callAgnan} <span>+91 97863 00919</span></a>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label={t.homeLabel}>
            <img src="/images/agnan-logo.png" alt="" />
            <span className="brand-copy">
              <strong>AGNAN</strong>
              <small>INNOVATIONS PVT. LTD.</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? t.closeNavigation : t.openNavigation}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>

          <nav
            className={menuOpen ? 'main-nav is-open' : 'main-nav'}
            aria-label={t.navigationLabel}
          >
            {navItems.map(([key, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {t.nav[key]}
              </a>
            ))}
            <div className="nav-actions">
              <button
                className="language-toggle"
                type="button"
                onClick={changeLanguage}
                aria-label={t.languageLabel}
                title={t.languageLabel}
              >
                {t.languageButton}
              </button>
              <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
                {t.talk} <Icon name="arrow" />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow"><span /> {t.heroEyebrow}</p>
              <h1>{t.heroTitle} <em>{t.heroEmphasis}</em></h1>
              <p className="hero-description">{t.heroDescription}</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#services">
                  {t.discoverServices} <Icon name="arrow" />
                </a>
                <a className="text-link light-link" href="#about">{t.meetAgnan}</a>
              </div>
              <div className="hero-proof">
                <span className="proof-mark">✳</span>
                <span>{t.heroProof}</span>
              </div>
            </div>

            <div className="hero-art" aria-label={t.heroAria}>
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit-dot dot-one" />
              <div className="orbit-dot dot-two" />
              <div className="hero-logo-wrap">
                <img src="/images/agnan-logo.png" alt={t.heroImageAlt} />
              </div>
              <div className="float-label label-research"><span>✦</span> {t.heroResearch}</div>
              <div className="float-label label-robotics"><span>✳</span> {t.heroRobotics}</div>
              <div className="float-label label-learning"><span>⌁</span> {t.heroLearning}</div>
              <div className="art-caption">
                <span>{t.ideasGrow}</span>
                <span className="caption-line" />
              </div>
            </div>
          </div>
          <div className="container hero-bottom">
            <a href="#about">{t.scrollExplore} <span className="scroll-arrow">↓</span></a>
            <span>{t.basedIn}</span>
          </div>
        </section>

        <section className="expertise-strip" aria-label={t.expertiseAria}>
          <div className="container expertise-inner">
            {t.expertise.map((item, index) => (
              <Fragment key={item}>
                {index > 0 && <i />}
                <span>{item}</span>
              </Fragment>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <div className="section-intro">
              <p className="eyebrow"><span /> {t.aboutEyebrow}</p>
              <h2>{t.aboutTitle} <em>{t.aboutEmphasis}</em></h2>
              <p>{t.aboutDescription}</p>
              <a className="text-link" href="#contact">{t.knowUs} <Icon name="arrow" /></a>
            </div>
            <div className="about-values">
              <div className="value-card value-card-dark">
                <span className="value-index">{t.visionLabel}</span>
                <div className="value-symbol">✳</div>
                <h3>{t.visionTitle}</h3>
                <p>{t.visionDescription}</p>
              </div>
              <div className="value-card value-card-gold">
                <span className="value-index">{t.missionLabel}</span>
                <div className="value-symbol">↗</div>
                <h3>{t.missionTitle}</h3>
                <p>{t.missionDescription}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span /> {t.servicesEyebrow}</p>
                <h2>{t.servicesTitle} {t.servicesEmphasis && <em>{t.servicesEmphasis}</em>}</h2>
              </div>
              <p>{t.servicesIntro}</p>
            </div>
            <div className="services-grid">
              {t.services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="service-icon"><Icon name={serviceIcons[index]} /></span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" aria-label={`${t.enquireAbout} ${service.title}`}>
                    {t.enquire} <Icon name="arrow" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section training-section" id="training">
          <div className="container training-layout">
            <div className="training-copy">
              <p className="eyebrow academy-eyebrow"><span /> {t.academyEyebrow}</p>
              <h2>{t.academyTitle} <em>{t.academyEmphasis}</em></h2>
              <p className="training-lede">{t.academyDescription}</p>
              <div className="program-list">
                {t.programs.map((program) => (
                  <div key={program.title}>
                    <span className="program-check">✓</span>
                    <span><strong>{program.title}</strong><small>{program.detail}</small></span>
                  </div>
                ))}
              </div>
              <a className="button button-navy" href="tel:+918807834652">
                {t.askAboutClasses} <Icon name="arrow" />
              </a>
              <p className="academy-phones">
                {t.academyLabel} <a href="tel:+918807834652">+91 88078 34652</a>
                <span>·</span> <a href="tel:+918098605007">+91 80986 05007</a>
              </p>
            </div>
            <div className={`academy-poster${language === 'ta' ? ' academy-poster-tamil' : ''}`}>
              <div className="poster-frame">
                {language === 'en' ? (
                  <img src="/images/Hello%20master.jpeg" alt={t.academyPosterAlt} />
                ) : (
                  <div className="translated-poster" lang="ta">
                    <span className="translated-poster-kicker">{t.translatedPoster.kicker}</span>
                    <h3>{t.translatedPoster.heading}</h3>
                    <strong>{t.translatedPoster.promise}</strong>
                    <div className="translated-poster-highlight">{t.translatedPoster.standards}</div>
                    <div className="translated-poster-highlight">{t.translatedPoster.foundation}</div>
                    <p>{t.translatedPoster.skills}</p>
                    <p>{t.translatedPoster.projects}</p>
                    <small>{t.translatedPoster.boards}</small>
                  </div>
                )}
              </div>
              <div className="poster-note">
                <span className="note-star">✳</span>
                <span><strong>{t.academyPosterTitle}</strong><small>{t.academyPosterNote}</small></span>
              </div>
            </div>
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="container">
            <div className="research-heading">
              <div>
                <p className="eyebrow"><span /> {t.researchEyebrow}</p>
                <h2>{t.researchTitle} <em>{t.researchEmphasis}</em></h2>
              </div>
              <p>{t.researchIntro}</p>
            </div>
            <div className="research-grid">
              {t.researchAreas.map((area, index) => (
                <article className="research-card" key={area.title}>
                  <span className="research-icon"><Icon name={researchIcons[index]} /></span>
                  <h3>{area.title}</h3>
                  <p>{area.text}</p>
                  <a href="#contact" aria-label={`${t.discuss} ${area.title.toLowerCase()}`}>
                    {t.startConversation} <Icon name="arrow" />
                  </a>
                </article>
              ))}
            </div>
            <div className="research-footnote">
              <span className="footnote-mark">i</span>
              <p>{t.researchFootnote}</p>
              <a href="#contact">{t.talkToTeam} <Icon name="arrow" /></a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light"><span /> {t.contactEyebrow}</p>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactIntro}</p>
              <div className="contact-details">
                <a href="mailto:info@agnaninnovations.com"><span><Icon name="mail" /></span>info@agnaninnovations.com</a>
                <a href="tel:+919786300919"><span><Icon name="phone" /></span>+91 97863 00919</a>
                <div className="address-line">
                  <span><Icon name="pin" /></span>
                  <span>{t.address}</span>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-heading">
                <h3>{t.formTitle}</h3>
                <span>{t.formIntro}</span>
              </div>
              <div className="form-row">
                <label>{t.name}<input name="name" autoComplete="name" placeholder={t.namePlaceholder} required /></label>
                <label>{t.email}<input name="email" type="email" autoComplete="email" placeholder={t.emailPlaceholder} required /></label>
              </div>
              <label>{t.interest}
                <select key={language} name="interest" defaultValue={t.interests[0]}>
                  {t.interests.map((interest) => <option key={interest}>{interest}</option>)}
                </select>
              </label>
              <label>{t.message}<textarea name="message" rows={3} placeholder={t.messagePlaceholder} required /></label>
              <button className="button button-gold form-submit" type="submit">
                {t.continueEmail} <Icon name="arrow" />
              </button>
              <p className="form-note">{t.emailNote}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home" aria-label={t.homeLabel}>
            <img src="/images/agnan-logo.png" alt="" />
            <span className="brand-copy"><strong>AGNAN</strong><small>INNOVATIONS PVT. LTD.</small></span>
          </a>
          <p>{t.footerTagline}<br />{t.footerDescription}</p>
          <div className="footer-links">
            {navItems.map(([key, href]) => <a key={href} href={href}>{t.nav[key]}</a>)}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {t.copyright}</span>
          <a href="#home">{t.backToTop} ↑</a>
        </div>
      </footer>
    </>
  )
}

export default App
