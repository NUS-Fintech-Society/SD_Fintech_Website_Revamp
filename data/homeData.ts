import { HomeData } from '@data/interface/homeData';

export enum WingType {
  Technical,
  Operations,
}

const homeData: HomeData = {
  departments: [
    {
      name: 'Machine Learning',
      path: 'machine-learning',
      wingType: WingType.Technical,
      coverImage: {
        src: '/images/departments/departmentCovers/ML.jpg',
        alt: 'Illustration of an AI head surrounded by neural network and data charts',
      },
      cardDescription:
        'To foster a community of data-savvy members who are comfortable with wrangling and deriving insights from data.',
      popupDescription:
        'This is a lengthier description that appears in the popup',
      rolesOffered: [
        'Training Head',
        'Tech Leads (Research, Project, Algo Trading)',
        'Tech Analysts (Research, Project, Algo Trading)',
      ],
      learnMoreLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      roleInfoLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      applyNowLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      faq: [
        {
          question:
            'What skillsets do I need to have to apply to Machine Learning? Can I still apply if I am new to machine learning? ',
          answer:
            ' Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
        {
          question: 'What is the workload like?',
          answer:
            'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
      ],
    },
    {
      name: 'Software Development',
      path: 'software',
      notice: 'Opens in Semester 2',
      wingType: WingType.Technical,
      coverImage: {
        src: '/images/departments/departmentCovers/SD.jpg',
        alt: 'NUS Fintech Society members in society T-shirts in front of the #NUS sign',
      },
      cardDescription:
        'To create a community of fintech enthusiast developers who are passionate about learning and building fintech applications and products.',
      popupDescription:
        'This is a lengthier description that appears in the popup',
      rolesOffered: [
        'Training Head',
        'Tech Leads (Research, Project, Algo Trading)',
        'Tech Analysts (Research, Project, Algo Trading)',
      ],
      learnMoreLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      roleInfoLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      applyNowLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      faq: [
        {
          question:
            'What skillsets do I need to have to apply to Machine Learning? Can I still apply if I am new to machine learning? ',
          answer:
            ' Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
        {
          question: 'What is the workload like?',
          answer:
            'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
      ],
    },
    {
      name: 'Quantitative',
      path: 'quant',
      wingType: WingType.Technical,
      coverImage: {
        src: '/images/departments/departmentCovers/QNT.jpg',
        alt: 'Quant members at a WorldQuant BRAIN research session',
      },
      cardDescription:
        'To cultivate a community of members with a strong foundation in quantitative methods and a deep understanding of their application in the financial industry, navigating complexities of financial modelling, algorithmic trading, data-driven decision-making and more.',
      popupDescription:
        'This is a lengthier description that appears in the popup',
      rolesOffered: [],
      learnMoreLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      roleInfoLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      applyNowLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      faq: [],
    },
    {
      name: 'Blockchain',
      path: 'blockchain',
      wingType: WingType.Technical,
      coverImage: {
        src: '/images/departments/departmentCovers/BC.jpg',
        alt: 'Illustration of linked blocks in a blockchain',
      },
      cardDescription:
        'To organise programmes and workshops to introduce FinTech to the wider community.',
      popupDescription:
        'This is a lengthier description that appears in the popup',
      rolesOffered: [
        'Training Head',
        'Tech Leads (Research, Project, Algo Trading)',
        'Tech Analysts (Research, Project, Algo Trading)',
      ],
      learnMoreLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      roleInfoLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      applyNowLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      faq: [
        {
          question:
            'What skillsets do I need to have to apply to Machine Learning? Can I still apply if I am new to machine learning? ',
          answer:
            ' Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
        {
          question: 'What is the workload like?',
          answer:
            'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
      ],
    },
    {
      name: 'External Relations',
      path: 'external',
      wingType: WingType.Operations,
      coverImage: {
        src: '/images/departments/departmentCovers/ER.jpg',
        alt: 'Business partners shaking hands across a meeting table',
      },
      cardDescription:
        'To widen the outreach and expand FinTech Society’s network both within the NUS community and with industry partners.',
      popupDescription:
        'This is a lengthier description that appears in the popup',
      rolesOffered: [
        'Training Head',
        'Tech Leads (Research, Project, Algo Trading)',
        'Tech Analysts (Research, Project, Algo Trading)',
      ],
      learnMoreLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      roleInfoLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      applyNowLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      faq: [
        {
          question:
            'What skillsets do I need to have to apply to Machine Learning? Can I still apply if I am new to machine learning? ',
          answer:
            ' Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
        {
          question: 'What is the workload like?',
          answer:
            'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
      ],
    },
    {
      name: 'Internal Affairs',
      path: 'internal',
      wingType: WingType.Operations,
      coverImage: {
        src: '/images/departments/departmentCovers/IA.jpg',
        alt: 'Hand sketching business ideas and charts on paper beside a laptop',
      },
      cardDescription:
        'To grow our outreach in the industry and expose our members to the best expertise and help with their career opportunities.',
      popupDescription:
        'This is a lengthier description that appears in the popup',
      rolesOffered: [
        'Training Head',
        'Tech Leads (Research, Project, Algo Trading)',
        'Tech Analysts (Research, Project, Algo Trading)',
      ],
      learnMoreLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      roleInfoLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      applyNowLink: 'https://fintechsociety.comp.nus.edu.sg/#contact',
      faq: [
        {
          question:
            'What skillsets do I need to have to apply to Machine Learning? Can I still apply if I am new to machine learning? ',
          answer:
            ' Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
        {
          question: 'What is the workload like?',
          answer:
            'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus asperiores eius aperiam suscipit quia tempora reprehenderit, laudantium eveniet ullam ipsam.',
        },
      ],
    },
  ],
  partnersImages: [
    {
      alt: 'AlphaLab Logo',
      src: '/images/home/partnerLogos/alphalab.png',
      url: 'https://www.alphalab.capital/',
    },
    {
      alt: 'Bybit Logo',
      src: '/images/home/partnerLogos/bybit.png',
      url: 'https://www.bybit.com/en-US/',
    },
    {
      alt: 'DeFiance Capital Logo',
      src: '/images/home/partnerLogos/defiancecap.png',
      url: 'https://defiance.capital/',
    },
    {
      alt: 'Futu Logo',
      src: '/images/home/partnerLogos/futu.png',
      url: 'https://www.futuholdings.com/en-us/',
    },
    {
      alt: 'Helicap Logo',
      src: '/images/home/partnerLogos/helicap.png',
      url: 'https://helicap.com/',
    },
    {
      alt: 'Hg Exchange Logo',
      src: '/images/home/partnerLogos/hgexchange.png',
      url: 'https://hg.exchange/',
    },
    {
      alt: 'Messari Logo',
      src: '/images/home/partnerLogos/messari.png',
      url: 'https://messari.io/',
    },
    {
      alt: 'moledao Logo',
      src: '/images/home/partnerLogos/moledao.png',
      url: 'https://www.moledao.io/#/',
    },
    {
      alt: 'Octava Logo',
      src: '/images/home/partnerLogos/octava.png',
      url: 'https://www.octava.sg/',
    },
    {
      alt: 'OIO Logo',
      src: '/images/home/partnerLogos/oio.png',
      url: 'https://oio.holdings/',
    },
    {
      alt: 'Revolut Logo',
      src: '/images/home/partnerLogos/revolut.png',
      url: 'https://www.revolut.com/en-SG',
    },
    {
      alt: 'Ripple Logo',
      src: '/images/home/partnerLogos/ripple.png',
      url: 'https://ripple.com/',
    },
    {
      alt: 'SeaMoney Logo',
      src: '/images/home/partnerLogos/seamoney.png',
      url: 'https://www.seamoney.com/',
    },
    {
      alt: 'Spenmo Logo',
      src: '/images/home/partnerLogos/spenmo.png',
      url: 'https://spenmo.com/',
    },
    {
      alt: 'Startbahn Logo',
      src: '/images/home/partnerLogos/startbahn.png',
      url: 'https://startbahn.io/',
    },
    {
      alt: 'StashAway Logo',
      src: '/images/home/partnerLogos/stashaway.png',
      url: 'https://www.stashaway.sg/',
    },
    {
      alt: 'Stellar Logo',
      src: '/images/home/partnerLogos/stellar.png',
      url: 'https://www.stellar.org/?locale=en',
    },
  ],
  // COMMENTED OUT TEMPORARILY UNTIL THIS DATA IS USED IN ANOTHER PAGE (NOT ON HOME PAGE)
  // featuredProjects: [
  //   {
  //     img: {
  //       src: '/images/departments/projectImages/blockchain/xfers1.jpg',
  //       alt: 'project picture',
  //     },
  //     title: 'Xfers NUS Transaction Risk Detection Website',
  //     description:
  //       'This project is a collaboration between NUS Fintech Society and Xfers, aimed to quantify the risks involved in transactions on the Blockchain. Our team hope to improve standard regulations on identifying suspicious transactions and addresses and increase access to fraud detection tools',
  //   },
  //   {
  //     img: {
  //       src: '/images/departments/projectImages/softwareDevelopment/insurtech1.jpg',
  //       alt: 'project picture',
  //     },
  //     title: 'Insurtech Computer Vision',
  //     description:
  //       ' Our team sought to train a computer vision model to detect the location and severity of car damages in order to give an estimate of the cost of repairs, which could help insurance firms process claims faster and detect fraudulent claims',
  //   },
  //   {
  //     img: {
  //       src: '/images/departments/projectImages/machineLearning/algo-trading1.jpg',
  //       alt: 'project picture',
  //     },
  //     title: 'FX Algorithmic Trading',
  //     description:
  //       'Our team was able to incorporated multiple variations of models to investigate performances for different specifications of models. We managed to execute profitable automated forex trading using signals generated from ML Models',
  //   },
  //   {
  //     img: {
  //       src: '/images/departments/projectImages/machineLearning/nlp2.jpg',
  //       alt: 'project picture',
  //     },
  //     title: 'NLP on FOMC meetings',
  //     description:
  //       'Through Topic Modelling and Sentimental Analysis, our team was able to analyse FOMC minutes to tracks topics discussed by the Federal Reserve committee and determine hawkish / bullish sentiment, to generate predictions on federal funds rate',
  //   },
  // ],
};

export default homeData;
