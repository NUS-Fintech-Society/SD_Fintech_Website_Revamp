import DepartmentsData from '@data/interface/departmentsData';

const departmentsData: DepartmentsData = {
  departments: [
    {
      name: 'Machine Learning',
      path: 'machine-learning',
      logo: {
        src: '/images/departments/departmentLogos/ML-main-icon.jpg',
        alt: 'ML logo',
      },
      purpose:
        'We aim to bridge the gap between theory and practice in applied AI for finance. We empower students to explore, design, and implement cutting-edge machine learning models that address real-world financial challenges',
      vision:
        'To become a leading student-driven hub for applied machine learning in fintech by leading research and development of machine learning applications tailored for financial systems and cultivating talent by equipping students with hands-on projects, mentorship, and industry exposure.',
      directors: [
        {
          src: '/images/about/ay2627/karan-ravisankar.jpg',
          alt: 'Photo of Karan Ravisankar',
          directorName: 'Karan Ravisankar',
          linkedin: 'https://www.linkedin.com/in/karan-ravi-b28b4a378/',
        },
        {
          src: '/images/about/ay2627/lee-sean-joe.jpg',
          alt: 'Photo of Lee Sean Joe',
          directorName: 'Lee Sean Joe',
          linkedin: 'https://www.linkedin.com/in/leeseanjoe/',
        },
      ],
      roles: [
        'Technical Lead',
        'Training Heads',
        'Machine Learning Analyst',
        'Machine Learning Trainee',
      ],
      structure: [
        {
          name: 'Project Branch',
          description: 'Four project teams building applied AI for finance.',
          teams: [
            { name: 'MarketVerse', leads: ['Arshelle'] },
            { name: 'AI Treasury', leads: ['Aanya', 'Danvern'] },
            {
              name: 'Instant Checkout Credit Engine',
              leads: ['Ariel', 'Evan'],
            },
            { name: 'The Desk', leads: ['Karan'] },
          ],
        },
        {
          name: 'Training Branch',
          description:
            'Machine learning workshops, assignments and a capstone.',
          teams: [
            { name: 'Training Heads', leads: ['Edbert', 'Jeremiah'] },
            { name: 'Machine Learning Trainees', leads: [] },
          ],
        },
      ],
      projects: [
        {
          projectName: 'MarketVerse',
          year: '26/27',
          summary:
            'A research-grade multi-agent simulator where users, creators, sellers, advertisers and the platform interact over 30-day episodes, so that ecosystem-level policies can be stress-tested before deployment.',
          htmlContent:
            '<p>A research-grade multi-agent simulator where users, creators, sellers, advertisers and the platform interact over 30-day episodes, so that ecosystem-level policies can be stress-tested before deployment.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/marketverse.png',
              alt: 'Illustrated cover for MarketVerse',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },
        {
          projectName: 'AI Treasury',
          year: '26/27',
          summary:
            'Decision support for businesses with recurring cross-border payments. It estimates short-term USD/SGD risk and helps them choose to pay now, wait, split the payment or hedge.',
          htmlContent:
            '<p>Decision support for businesses with recurring cross-border payments. It estimates short-term USD/SGD risk and helps them choose to pay now, wait, split the payment or hedge.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/ai-treasury.png',
              alt: 'Illustrated cover for AI Treasury',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },
        {
          projectName: 'Instant Checkout Credit Engine',
          year: '26/27',
          summary:
            'A real-time, multimodal credit-risk engine that fuses structured cash-flow features with transaction-text signals to score thin-file borrowers at checkout, with an explanation for every decision.',
          htmlContent:
            '<p>A real-time, multimodal credit-risk engine that fuses structured cash-flow features with transaction-text signals to score thin-file borrowers at checkout, with an explanation for every decision.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/instant-checkout-credit-engine.png',
              alt: 'Illustrated cover for Instant Checkout Credit Engine',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },
        {
          projectName: 'The Desk',
          year: '26/27',
          summary:
            'A live quantamental research system combining audited earnings-call NLP, human fundamental models and price-implied expectations, to ask what a stock price already assumes.',
          htmlContent:
            '<p>A live quantamental research system combining audited earnings-call NLP, human fundamental models and price-implied expectations, to ask what a stock price already assumes.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/the-desk.png',
              alt: 'Illustrated cover for The Desk',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },

        {
          projectName: 'Asset Recommendation',
          year: '25/26',
          summary:
            'The goal is to generate tailored asset recommendations using inputs such as investment goals, risk appetite, demographics, and transaction history. There will be exploration on collaborative filtering, sequential modeling, and possibly large language models, to deliver more informed, asset recommendations that align with each investor’s unique needs.',
          htmlContent: '',
          // "<p>The forex market has very high volatility. It is the largest financial market in the world with a daily volume of up to 6.6 trillion. This gives more way to algorithmic trading, which identifies patterns in the market and learns from the patterns to obtain profitable trades</p><p>The team was able to incorporated multiple variations of models to investigate the different performances for different specifications of models. They managed to execute profitable automated forex trading using signals generated from ML Models.</p><ul > <li>Number of Trades: 4311</li><li>Number of Win Trades: 2909</li><li>Number of Lose Trades: 1402</li><li>Total Profit: 14740.84SGD</li></ul><b>Article: </b><a class='underline' href='https://medium.com/@nusfintech.ml/fx-algorithmic-trading-with-machine-learning-models-7d6821fa7e67'>https://medium.com/@nusfintech.ml/fx-algorithmic-trading-with-machine-learning-models-7d6821fa7e67</a><b>Members:</b><p>Huaian, Siqi, Gu Geng, Jia Xuan, Hong Po</p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/asset-recommendation1.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            {
              src: '/images/departments/projectImages/machineLearning/algo-trading2.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Jia Hao',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Zhengyang',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Kavin',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'Agentic Research Analyst ',
          year: '25/26',
          summary:
            'Agentic Investment Research Analyst is an AI-powered multi-agent system designed to automate equity research process, collecting real-time financial news, extracting key metrics and sentiment, and compiling actionable, sector-specific investment reports and trade ideas. Built on advanced NLP and LLM technologies, this platform aims to give retail investors access to timely insights without the time intensive research process.',
          htmlContent: '',
          // "<p>In 2006, Joel Greenblatt published his now-famous book, The Little Book that Beats the Market. In it, he describes a value investing strategy that he calls the Magic Formula. The unique feature of Magic Formula Investing is that it uses only two financial metrics, Return on Capital (ROC) and Earnings Yield (EY) to select a portfolio of stocks. Amazingly, according to Greenblatt, his Magic Formula Investing strategy could achieve an average of 30.8% in annual returns over 17 years when tested on the US market, far exceeding the market index — the S&P 500 — which returned 12.4% each year on average over that same 17-year time period.</p><p> Taking inspiration from Greenblatt’s Magic Formula, we decided to use ROC and EY as the only two features when training our machine learning models. Furthermore, since we found that the Magic Formula has yet to be extensively studied in our local (Singapore) context, we decided to apply this value investing strategy to SGX stocks and framed it as a machine learning problem. In this project, we explored using a variety of models including SVMs, KNNs, Neural Networks, and Gradient Boosted Models. Our best performing model achieved an accuracy of 86% in predicting outperformance of SGX stocks against the market index STI.</p><b>Article:</b><a href='https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d'> https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d</a> <b>Members:</b> <p>Kleon Ang, Vinod ,Hans Neddyanto Tandjung, Nixon Widjaja</p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/agentic-investment1.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            // {
            //   src: '/images/departments/projectImages/machineLearning/magic-formula2.jpg',
            //   alt: 'Project Image',
            //   height: '500',
            //   width: '440',
            // },
          ],
          members: [
            {
              memberName: 'Jaehyeok Choi',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'Oil Price Prediction ',
          year: '25/26',
          summary:
            'Using GDELT’s news-based signals, we will build a graph of country interactions and feed it into a GNN to understand how conflicts, alliances, and economic shifts ripple through global oil markets. The output then passed to a Gradient Boosted Tree to forecast price changes with more interpretability (and hopefully accuracy) than traditional models.',
          htmlContent: '',
          // "<p>In 2006, Joel Greenblatt published his now-famous book, The Little Book that Beats the Market. In it, he describes a value investing strategy that he calls the Magic Formula. The unique feature of Magic Formula Investing is that it uses only two financial metrics, Return on Capital (ROC) and Earnings Yield (EY) to select a portfolio of stocks. Amazingly, according to Greenblatt, his Magic Formula Investing strategy could achieve an average of 30.8% in annual returns over 17 years when tested on the US market, far exceeding the market index — the S&P 500 — which returned 12.4% each year on average over that same 17-year time period.</p><p> Taking inspiration from Greenblatt’s Magic Formula, we decided to use ROC and EY as the only two features when training our machine learning models. Furthermore, since we found that the Magic Formula has yet to be extensively studied in our local (Singapore) context, we decided to apply this value investing strategy to SGX stocks and framed it as a machine learning problem. In this project, we explored using a variety of models including SVMs, KNNs, Neural Networks, and Gradient Boosted Models. Our best performing model achieved an accuracy of 86% in predicting outperformance of SGX stocks against the market index STI.</p><b>Article:</b><a href='https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d'> https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d</a> <b>Members:</b> <p>Kleon Ang, Vinod ,Hans Neddyanto Tandjung, Nixon Widjaja</p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/oil-price-prediction1.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            // {
            //   memberName: 'Jaehyeok Choi',
            //   src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
            //   alt: 'Member Image',
            // },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'Crowd-Based Trading',
          year: '25/26',
          summary:
            'Experiment processing and engineering textual data from Social media platforms (Reddit, Facebook) into useful features that improves ML time series prediction when trading Crypto.',
          htmlContent: '',
          // "<p>In 2006, Joel Greenblatt published his now-famous book, The Little Book that Beats the Market. In it, he describes a value investing strategy that he calls the Magic Formula. The unique feature of Magic Formula Investing is that it uses only two financial metrics, Return on Capital (ROC) and Earnings Yield (EY) to select a portfolio of stocks. Amazingly, according to Greenblatt, his Magic Formula Investing strategy could achieve an average of 30.8% in annual returns over 17 years when tested on the US market, far exceeding the market index — the S&P 500 — which returned 12.4% each year on average over that same 17-year time period.</p><p> Taking inspiration from Greenblatt’s Magic Formula, we decided to use ROC and EY as the only two features when training our machine learning models. Furthermore, since we found that the Magic Formula has yet to be extensively studied in our local (Singapore) context, we decided to apply this value investing strategy to SGX stocks and framed it as a machine learning problem. In this project, we explored using a variety of models including SVMs, KNNs, Neural Networks, and Gradient Boosted Models. Our best performing model achieved an accuracy of 86% in predicting outperformance of SGX stocks against the market index STI.</p><b>Article:</b><a href='https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d'> https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d</a> <b>Members:</b> <p>Kleon Ang, Vinod ,Hans Neddyanto Tandjung, Nixon Widjaja</p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/crowd-based-trading1.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Roydon Tay',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Mario Henzel',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Wayne Tan',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Mya Thet Chai',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'FX Algorithmic Trading with Machine Learning Models',
          year: '21/22',
          summary:
            'The team was able to incorporated multiple variations of models to investigate the different performances for different specifications of models. They managed to execute profitable automated forex trading using signals generated from ML Models.',
          htmlContent:
            "<p>The forex market has very high volatility. It is the largest financial market in the world with a daily volume of up to 6.6 trillion. This gives more way to algorithmic trading, which identifies patterns in the market and learns from the patterns to obtain profitable trades</p><p>The team was able to incorporated multiple variations of models to investigate the different performances for different specifications of models. They managed to execute profitable automated forex trading using signals generated from ML Models.</p><ul > <li>Number of Trades: 4311</li><li>Number of Win Trades: 2909</li><li>Number of Lose Trades: 1402</li><li>Total Profit: 14740.84SGD</li></ul><b>Article: </b><a class='underline' href='https://medium.com/@nusfintech.ml/fx-algorithmic-trading-with-machine-learning-models-7d6821fa7e67'>https://medium.com/@nusfintech.ml/fx-algorithmic-trading-with-machine-learning-models-7d6821fa7e67</a><b>Members:</b><p>Huaian, Siqi, Gu Geng, Jia Xuan, Hong Po</p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/algo-trading1.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            {
              src: '/images/departments/projectImages/machineLearning/algo-trading2.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'Magic Formula Investing',
          year: '21/22',
          summary:
            'Taking inspiration from Greenblatt’s Magic Formula, we decided to use ROC and EY as the only two features when training our machine learning models. We decided to apply this value investing strategy to SGX stocks and framed it as a machine learning problem. ',
          htmlContent:
            " <p>In 2006, Joel Greenblatt published his now-famous book, The Little Book that Beats the Market. In it, he describes a value investing strategy that he calls the Magic Formula. The unique feature of Magic Formula Investing is that it uses only two financial metrics, Return on Capital (ROC) and Earnings Yield (EY) to select a portfolio of stocks. Amazingly, according to Greenblatt, his Magic Formula Investing strategy could achieve an average of 30.8% in annual returns over 17 years when tested on the US market, far exceeding the market index — the S&P 500 — which returned 12.4% each year on average over that same 17-year time period.</p><p> Taking inspiration from Greenblatt’s Magic Formula, we decided to use ROC and EY as the only two features when training our machine learning models. Furthermore, since we found that the Magic Formula has yet to be extensively studied in our local (Singapore) context, we decided to apply this value investing strategy to SGX stocks and framed it as a machine learning problem. In this project, we explored using a variety of models including SVMs, KNNs, Neural Networks, and Gradient Boosted Models. Our best performing model achieved an accuracy of 86% in predicting outperformance of SGX stocks against the market index STI.</p><b>Article:</b><a href='https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d'> https://medium.com/@nusfintech.ml/beating-the-singapore-stock-market-with-the-magic-formula-aa62989fda7d</a> <b>Members:</b> <p>Kleon Ang, Vinod ,Hans Neddyanto Tandjung, Nixon Widjaja</p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/magic-formula1.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            {
              src: '/images/departments/projectImages/machineLearning/magic-formula2.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'NLP on FOMC Meetings',
          year: '21/22',
          summary:
            'To aid the analysis of the minutes and minimise potential inaccuracies, our team employed 2 models that satisfy different objectives. (i.e Top Modelling and Sentiment Analysis.',
          htmlContent:
            '<p>The US Federal Reserve meets roughly 8 times a year to discuss issues involving the economy. During these meetings, topics such as economic growth, inflation and unemployment are discussed. As such, analysts have taken a strong interest in Federal Open Market Committee(FOMC) minutes. Insights derived from the meeting can be utilised for applications such as portfolio optimisation and investment. However, such analyses can take time and are subject to personal biases. </p><p>To aid the analysis of the minutes and minimise potential inaccuracies, our team employed 2 models that satisfy different objectives. </p><ul> <li>Topic modelling is done by employing Latent Dirichlet Allocation (LDA). This tracks the topics discussed by the Federal Reserve committee over time, which provides new information for fresh insights.</li><li>Sentiment Analysis is done by employing the BERT model in order to determine hawkish / bullish sentiment, to generate predictions on federal funds rate.</li></ul> <b>Article:</b><a href="https://medium.com/@nusfintech.ml/nlp-on-fomc-meetings-50b48c447fe1">https://medium.com/@nusfintech.ml/nlp-on-fomc-meetings-50b48c447fe1</a><b>Members:</b><p>Keane, Andrew Walker, Ho Yan Qi, Dhruv Shah, Pang Jiarong Jacob</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/machineLearning/nlp1.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            {
              src: '/images/departments/projectImages/machineLearning/nlp2.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
      ],
    },
    {
      name: 'Blockchain',
      path: 'blockchain',
      logo: {
        src: '/images/departments/departmentLogos/BC-main-icon.jpg',
        alt: 'Blockchain logo',
      },
      purpose:
        'Research the blockchain technology and develop partner company projects and participate in crypto hackathons and events around the world',
      vision: 'To build a community of blockchain enthusiasts within NUS',
      directors: [
        {
          src: '/images/about/ay2627/lim-jing-yuan.jpg',
          alt: 'Photo of Lim Jing Yuan',
          directorName: 'Lim Jing Yuan',
          linkedin: 'https://www.linkedin.com/in/lim-jing-yuan-5769a4226/',
        },
        {
          src: '/images/about/ay2627/khang-sian.jpg',
          alt: 'Photo of Yeoh Khang Sian',
          directorName: 'Yeoh Khang Sian',
        },
      ],
      roles: ['Research Analyst', 'Blockchain Developer'],
      structure: [
        {
          name: 'Research Analyst',
          description:
            'Researches blockchain protocols and publishes regular protocol coverage.',
          teams: [],
        },
        {
          name: 'Blockchain Developer',
          description:
            'Gets hands-on with blockchain protocols to build projects and take part in cross-university hackathons.',
          teams: [],
        },
      ],
      projects: [
        {
          projectName: 'Xfers NUS Transaction Risk Detection Website',
          year: '21/22',
          summary:
            'This project is a collaboration between NUS Fintech Society and Xfers where we aimed to quantify the risks involved in transactions on the Blockchain, making use of CryptoScamDB and CoinGecko.',
          htmlContent:
            "<p>This project is a collaboration between NUS Fintech Society and Xfers where we aimed to quantify the risks involved in transactions on the Blockchain, making use of CryptoScamDB and CoinGecko. This was done to address two main problems facing the industry: lack of standard regulations on identifying suspicious transactions and addresses and the lack of access to fraud detection tools. </p><p>Consequently, the team came up with a 'risk score' metric to evaluate transactions and the likelihood that an account is involved in scams. The calculation is based off the following parameters: </p><ul> <li>Type of Transaction</li><li>Transaction Volume</li><li>Token Risk</li><li>Sender History</li><li>Sender Risk</li></ul><p>The application allows you to evaluate a transaction or address on the blockchain and returns a general risk rating. A questionnaire was also created to determine a token’s level of risk and the likelihood of the token being classified as a security. </p><b>News Article:</b><a href='https://www.straitsx.com/sg-blog/nus-fintech-society-partners-with-xfers-on-industry-project'>https://www.straitsx.com/sg-blog/nus-fintech-society-partners-with-xfers-on-industry-project</a><b>Members:</b><p>Yin Ruohang, Keith Chan, Megan Yee, Simon Teo, Lai Yuen, Nicole Leong, Ezra Daniel</p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/blockchain/xfers1.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            {
              src: '/images/departments/projectImages/blockchain/xfers2.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            {
              src: '/images/departments/projectImages/blockchain/xfers3.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [
            {
              src: '/images/departments/projectImages/blockchain/xfers-logo.svg',
              alt: 'xfers logo',
              companyName: 'xfers',
            },
          ],
          category: 'Past',
        },
        // {
        //   projectName: 'ABCDao',
        //   year: '21/22',
        //   summary:
        //     'The ABCDao acts as an internal tracking system to encourage members of the NUS FinTech Society Blockchain Department to contribute more and meaningfully towards the organisation.',
        //   htmlContent:
        //     "<p> ABCDao is a BlockChain DAO built for members of the Blockchain Department within the NUS Fintech Society </p><p>The ABCDao acts as an internal tracking system to encourage members of the NUS Fintech Society Blockchain Department to contribute more and meaningfully towards the organisation. The tokens are used as a form of proof and incentive, where members earn tokens for every contribution that they make towards the society (e.g. attendance for department and society meetings, project participation, leadership roles, articles written on Medium, months of stay within the society). The higher the contribution, the more tokens they earn. </p><p>The ABCDao is also used to democratise voting processes relating to the functioning of the department (e.g. selection of blockchain projects, selection of technical leads in projects, etc), where voting rights for DAO proposals are based on the members' tokens. If a particular individual has more tokens, usually as a result of excellent performance in the society, they will get a higher voting preference over another.</p><b>Members:</b><p> Jun Xiong, Bryan Woo, Vimuth Mendis </p>",
        //   projectImage: [
        //     {
        //       src: '/images/departments/projectImages/blockchain/abcdao.jpg',
        //       alt: 'Project Image',
        //       height: '500',
        //       width: '440',
        //     },
        //   ],
        //   members: [
        //     {
        //       memberName: 'Alicia Wong',
        //       src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
        //       alt: 'Member Image',
        //     },
        //     {
        //       memberName: 'Brandon Tan',
        //       src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
        //       alt: 'Member Image',
        //     },
        //   ],
        //   collaborations: [],
        //   category: '',
        // },
        // {
        //   projectName: 'Potamus Loan - Real-time Loan and Instalment',
        //   year: '21/22',
        //   summary:
        //     'On Potamus Loan, users can take a loan from a fund pool (fund contract) and repay it slowly using money streaming. Similarly, users can also create fund pools by supplying the address and some quantity of the token.',
        //   htmlContent:
        //     '<p>On Potamus Loan, users can take a loan from a fund pool (fund contract) and repay it slowly using money streaming. Similarly, users can also create fund pools by supplying the address and some quantity of the token. These tokens will generate interest automatically for users, and enable others to loan from their pools. </p><b>Members:</b> <p>Ngo Phuc Cuong, Marcus Tan, James Yak, Seungryeol, Louis</p>',
        //   projectImage: [
        //     {
        //       src: '/images/departments/projectImages/blockchain/potamus.jpg',
        //       alt: 'Project Image',
        //       height: '500',
        //       width: '440',
        //     },
        //   ],
        //   members: [
        //     {
        //       memberName: 'Alicia Wong',
        //       src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
        //       alt: 'Member Image',
        //     },
        //     {
        //       memberName: 'Brandon Tan',
        //       src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
        //       alt: 'Member Image',
        //     },
        //   ],
        //   collaborations: [],
        //   category: '',
        // },
        // {
        //   projectName: 'Multi-Signature Wallet',
        //   year: '21/22',
        //   summary:
        //     'Multi-signature wallet is created through a smart contract, to require more than one private key to sign and authorise a crypto transaction, or to generate a signature.',
        //   htmlContent:
        //     '<p>Multi-signature wallet is created through a smart contract, to require more than one private key to sign and authorise a crypto transaction, or to generate a signature. </p><p>On this MultiSig wallet, users can add or delete their wallets, assign or remove owners, read all owners, submit transactions, multi-sign, and execute a transaction after enough signatures have been authorised.</p><p>On the frontend application, users can peform a Metamask login or logout, view past transactions, view all wallets they own or have been shared with them, send or receive tokens, and deploy their multiSig wallet onto a Ropsten test network</p><b>Members:</b><p>Marcus Pang, Foo Siqi, Ernest Chan</p>',
        //   projectImage: [
        //     {
        //       src: '/images/departments/projectImages/blockchain/wallet.jpg',
        //       alt: 'Project Image',
        //       height: '500',
        //       width: '440',
        //     },
        //   ],
        //   members: [
        //     {
        //       memberName: 'Alicia Wong',
        //       src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
        //       alt: 'Member Image',
        //     },
        //     {
        //       memberName: 'Brandon Tan',
        //       src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
        //       alt: 'Member Image',
        //     },
        //   ],
        //   collaborations: [],
        //   category: '',
        // },
        {
          projectName: 'Superfluid',
          year: '',
          summary:
            'We act as a service provider, providing companies/ projects that requires a subscription mechanism accepting crypto. Our service acts as a Factory for deployment of smart contracts that can handle these subscription services for said companies.',
          htmlContent:
            '<p>We act as a service provider, providing companies/ projects that requires a subscription mechanism accepting crypto. Our service acts as a Factory for deployment of smart contracts that can handle these subscription services for said companies. </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/blockchain/wallet.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: '',
              src: '',
              alt: '',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'NFT Synthetic Market',
          year: '',
          summary:
            'NFT Synthetic Markets serves as a way to increase liquidity for NFTs as NFTs are illiquid due to the nature of marketplaces such as OpenSea. Someone will put up the NFT for sale and someone else will buy it, which means it is mostly a one to one exchange. We intend to create tradable synthetic tokens with NFTs as the underlying asset, making NFTs more liquid.',
          htmlContent:
            '<p>NFT Synthetic Markets serves as a way to increase liquidity for NFTs as NFTs are illiquid due to the nature of marketplaces such as OpenSea. Someone will put up the NFT for sale and someone else will buy it, which means it is mostly a one to one exchange. We intend to create tradable synthetic tokens with NFTs as the underlying asset, making NFTs more liquid. </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/blockchain/wallet.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: '',
              src: '',
              alt: '',
            },
          ],
          collaborations: [],
          category: 'Past',
        },

        {
          projectName: 'Decentralised Ticket Marketplace',
          year: '23/24',
          summary:
            'We can improve and foster talent in performing arts in Singapore by tokenizing concert tickets. This can provide unique experiences for consumers while reducing the problem of scalping.',
          htmlContent:
            '<p>We can improve and foster talent in performing arts in Singapore by tokenizing concert tickets. This can provide unique experiences for consumers while reducing the problem of scalping.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/blockchain/wallet.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: '',
              src: '',
              alt: '',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        // {
        //   projectName: 'NFT Collection for Charity',
        //   year: '23/24',
        //   summary:
        //     'Having NFTs as proof of charitable contributions provides another avenue for donations to the charity. Users  will have public and immutable records of their donation. This can encourage more individuals and companies to donate.',
        //   htmlContent:
        //     '<p>Having NFTs as proof of charitable contributions provides another avenue for donations to the charity. Users  will have public and immutable records of their donation. This can encourage more individuals and companies to donate.</p>',
        //   projectImage: [
        //     {
        //       src: '/images/departments/projectImages/blockchain/wallet.jpg',
        //       alt: 'Project Image',
        //       height: '500',
        //       width: '440',
        //     },
        //   ],
        //   members: [
        //     {
        //       memberName: '',
        //       src: '',
        //       alt: '',
        //     },
        //   ],
        //   collaborations: [],
        //   category: 'Ongoing',
        // },
        // {
        //   projectName: 'On-Chain Referral System',
        //   year: '23/24',
        //   summary:
        //     'An On-Chain referral system through a deployed smart contract where users can be referred and generate a proof of invitation to verify users. Reward / referral fees can also be claimed directly. ',
        //   htmlContent:
        //     '<p>An On-Chain referral system through a deployed smart contract where users can be referred and generate a proof of invitation to verify users. Reward / referral fees can also be claimed directly. </p>',
        //   projectImage: [
        //     {
        //       src: '/images/departments/projectImages/blockchain/wallet.jpg',
        //       alt: 'Project Image',
        //       height: '500',
        //       width: '440',
        //     },
        //   ],
        //   members: [
        //     {
        //       memberName: '',
        //       src: '',
        //       alt: '',
        //     },
        //   ],
        //   collaborations: [],
        //   category: 'Ongoing',
        // },
      ],
    },
    {
      name: 'Software Development',
      path: 'software',
      notice: 'Opens in Semester 2',
      logo: {
        src: '/images/departments/departmentLogos/SD-main-icon.jpg',
        alt: 'SD logo',
      },
      purpose:
        'Provide opportunities for members to collaborate with external firms on fintech software projects and maintain production applications',
      vision:
        'To create a community of enthusiast developers who are passionate about learning and building fintech applications and products',
      // Opens in Semester 2; add the AY26/27 co-directors then.
      directors: [],
      roles: [
        'Product Manager',
        'Technical Lead',
        'Software Engineer',
        'UI/UX Designer',
      ],
      projects: [
        {
          projectName: 'NUS FinTech Dashboard',
          year: '25/26',
          summary:
            'A centralized fintech data platform designed to provide clean, ready-to-use datasets and analytical tools for society members working on fintech-related projects. The system exposes data through a REST/GraphQL API and includes an interactive dashboard for visualizing financial trends and insights. It saves time, improves project quality, and accelerates innovation across multiple teams.',
          htmlContent:
            '<p>A centralized fintech data platform designed to provide clean, ready-to-use datasets and analytical tools for society members working on fintech-related projects. The system exposes data through a REST/GraphQL API and includes an interactive dashboard for visualizing financial trends and insights. It saves time, improves project quality, and accelerates innovation across multiple teams.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/softwareDevelopment/nfs-dashboard.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'Heymax Telebot',
          year: '25/26',
          summary:
            'Build an AI-powered Telegram bot that helps users optimise travel expenses by analyzing travel content (Instagram posts, destinations) and providing currency exchange recommendations, budget planning, and expense tracking for international travel.',
          htmlContent:
            '<p>Build an AI-powered Telegram bot that helps users optimise travel expenses by analyzing travel content (Instagram posts, destinations) and providing currency exchange recommendations, budget planning, and expense tracking for international travel. </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/softwareDevelopment/heymax-telebot.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'ELEOS: An E-Commerce Platform',
          year: '25/26',
          summary:
            'ELEOS is a full-stack e-commerce platform developed to streamline merchandise sales and operations. Built with React, Node.js, and MongoDB, it features secure JWT authentication, Stripe payment integration, and an intuitive web interface for both customers and administrators. The project enhances the society’s digital presence by enabling a scalable, user-friendly system for online transactions while showcasing modern fintech and web development practices.',
          htmlContent:
            '<p>Centralised platform that can be utilised to sell merch</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/softwareDevelopment/eleos1.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: '',
              src: '',
              alt: '',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'Fintech Summit Website',
          year: '24/25',
          summary:
            'Central platform for NUS Fintech Society’s annual summit, featuring event details, speaker highlights, registration, and sponsor visibility to drive outreach and engagement.',
          htmlContent:
            '<p>Central platform for NUS Fintech Society’s annual summit, featuring event details, speaker highlights, registration, and sponsor visibility to drive outreach and engagement.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/softwareDevelopment/nfs-summit1.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: '',
              src: '',
              alt: '',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'NFS Website',
          year: '24/25',
          summary:
            "NUS Fintech Society's flagship website showcasing our departments, projects, events, and recruitment information.",
          htmlContent:
            "<p>NUS Fintech Society's flagship website showcasing our departments, projects, events, and recruitment information. </p>",
          projectImage: [
            {
              src: '/images/departments/projectImages/softwareDevelopment/nfs-website1.png',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: '',
              src: '',
              alt: '',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'Insurtech Computer Vision',
          year: '21/22',
          summary:
            'In this project, we sought to train a computer vision model to detect the location and severity of car damages in order to give an estimate of the cost of repairs, which could help insurance firms process claims faster and detect fraudulent claims.',
          htmlContent:
            '<p>In this project, we sought to train a computer vision model to detect the location and severity of car damages in order to give an estimate of the cost of repairs, which could help insurance firms process claims faster and detect fraudulent claims. For the model training, we gathered around 140 images of damaged cars with either scratches or dents. To train the damage detection model, we identified scratches and dents in images and labeled them with VGG Image Annotator. </p><p>For the training of the model, we fine-tuned a Mask R-CNN Model that was trained on the MS COCO object detection problem as a starting point to finetune the model with our dataset of damaged cars. With a very small dataset at around 140 images, we decided to augment our images to add more variety to the dataset. This helps the model in capturing some of the patterns under different angles, different lighting conditions and different image resolutions. </p><p>For the location detection, we trained another Yolov5 model on 3 classes, namely front, back and side. We did not train location detection using Mask R-CNN as we only needed to know whether the damages are front, side or back and hence instance segmentation was not really necessary. </p><p>Using Flask and REST API, we integrated the MaskRCNN and YOLOv5 models into a web application that enables end users to upload car images and receive model inference results. </p><b>Article:</b><a href="https://medium.com/@nusfintech.ml/car-claims-insurance-technology-insurtech-4ffbe2c948c5">https://medium.com/@nusfintech.ml/car-claims-insurance-technology-insurtech-4ffbe2c948c5</a><b>Members:</b><p>Daniel, Amateus, Chester, Nielsen, Zhili</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/softwareDevelopment/insurtech1.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
            {
              src: '/images/departments/projectImages/softwareDevelopment/insurtech2.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        {
          projectName: 'PropertyRecommender',
          year: '21/22',
          summary:
            "The PropertyRecommender application is a web application that aims to recommend properties that are most suited to the user's preferences. In the application, users are able to select filters such as type, size, price per square feet, age and planning area.",
          htmlContent:
            '<p>The PropertyRecommender application is a web application that aims to recommend properties that are most suited to the user"s preferences. In the application, users are able to select filters such as type, size, price per square feet, age and planning area. </p><p>With the results, users are also able to view detailed information of the properties and predicted future prices. An affordability calculator is also available for users to calculate the maximum property price they can afford and maximum bank loan that they can take based on information such as marital status and age. </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/softwareDevelopment/property.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
        // {
        //   projectName: 'ATLAS: HR Management System',
        //   year: '23/24',
        //   summary:
        //     'Internal tool to manage NUS Fintech Society’s members and applicants.',
        //   htmlContent:
        //     '<p>Internal tool to manage NUS Fintech Society’s members and applicants. </p>',
        //   projectImage: [
        //     {
        //       src: '/images/departments/projectImages/softwareDevelopment/property.jpg',
        //       alt: 'Project Image',
        //       height: '500',
        //       width: '440',
        //     },
        //   ],
        //   members: [
        //     {
        //       memberName: '',
        //       src: '',
        //       alt: '',
        //     },
        //   ],
        //   collaborations: [],
        //   category: 'Past',
        // },
        // {
        //   projectName: 'MEDUSA: ML Microservices',
        //   year: '23/24',
        //   summary:
        //     "Centralised platform to demonstrate the capabilities of ML department's models",
        //   htmlContent:
        //     "<p>Centralised platform to demonstrate the capabilities of ML department's models </p>",
        //   projectImage: [
        //     {
        //       src: '/images/departments/projectImages/softwareDevelopment/property.jpg',
        //       alt: 'Project Image',
        //       height: '500',
        //       width: '440',
        //     },
        //   ],
        //   members: [
        //     {
        //       memberName: '',
        //       src: '',
        //       alt: '',
        //     },
        //   ],
        //   collaborations: [],
        //   category: 'Ongoing',
        // },
      ],
    },
    {
      name: 'External Relations',
      path: 'external',
      logo: {
        src: '/images/departments/departmentLogos/External-main-icon.jpg',
        alt: 'External Logo',
      },
      purpose:
        'Reach out to external stakeholders and industry partners, strengthening FinTech Society’s network and presence.',
      vision:
        'Widen the outreach and expand FinTech Society’s network both within the NUS community and with industry partners.',
      directors: [
        {
          src: '/images/about/ay2627/chin-yong-wei.jpg',
          alt: 'Photo of Chin Yong Wei',
          directorName: 'Chin Yong Wei',
          linkedin: 'https://www.linkedin.com/in/chin-yong-wei/',
        },
        {
          src: '/images/about/ay2627/yu-tingan.jpg',
          alt: 'Photo of Yu Tingan',
          directorName: 'Yu Tingan',
          linkedin: 'https://www.linkedin.com/in/tingan-yu/',
        },
      ],
      roles: [
        'Business Development Lead/\u200BExecutive',
        'Publicity Lead/\u200BExecutive',
      ],
      structure: [
        {
          name: 'Business Development',
          description:
            'Builds and manages partnerships with companies, and plans collaborations, workshops and talks for members.',
          teams: [],
        },
        {
          name: 'Publicity',
          description:
            'Creates content across Instagram and LinkedIn, and covers the society’s events, projects and milestones.',
          teams: [],
        },
      ],
      projects: [
        {
          projectName: 'Singapore FinTech Festival',
          year: '21/22',
          summary:
            'NUS FinTech Society was actively involved in planning and execution of the FinTech Literacy in Heartlands programme and the Round Table Discussions from 7 December, 2020 to 10th December 2020 as part of Talent Pavilion and SFF 2020.',
          htmlContent:
            '<p>For the Singapore Fintech Festival (SFF) event 2020, our society collaborated with Monetary Authority of Singapore and the other institutes of higher learning for the Talent Pavilion Segment (TP). TP is a one-stop-shop for jobs and skills focusing on Professionals, Managers, Executives and Technicians (PMETs), career switchers, students and fresh graduates to meet their talent-related needs. It is a partnership involving government agencies, labour movement, institutes of higher learning and industry collaborating to reimagine and redefine the future of work in the growing Technology space. </p><p>The FinTech Society was actively involved in planning and execution of the FinTech Literacy in Heartlands programme and the Round Table Discussions from 7 December, 2020 to 10th December 2020 as part of Talent Pavilion and SFF 2020. Our society is proud to have been able to collaborate with the Monetary Authority of Singapore for the third time this year. </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/ops/fintech-festival.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [
            {
              src: '/images/departments/projectImages/ops/mas-logo.jpg',
              alt: 'MAS logo',
              companyName: 'MAS',
            },
          ],
          category: 'Past',
        },
        {
          projectName: 'NUS FinTech Month',
          year: '21/22',
          summary:
            'NUS FinTech Month is a series of workshops and hackathon designed to give tertiary students an insight into the world of FinTech. We aimed to create an inclusive environment and encourage more people to explore this emerging field.',
          htmlContent:
            '<p>FinTech Month is a series of workshops and hackathon designed to give tertiary students an insight into the world of FinTech. Through this one month of engaging activities catered to all tertiary students regardless of their background, we aimed to create an inclusive environment and encourage more people to explore this emerging field. </p><p>Despite this being our very first iteration of FinTech Month, we’re extremely proud and thankful to have received an overwhelming response of over 800 sign-ups. Please continue to look forward to our subsequent iterations in future years! </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/ops/finmonth.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
      ],
    },
    {
      name: 'Internal Affairs',
      path: 'internal',
      logo: {
        src: '/images/departments/departmentLogos/Internal-main-icon.jpg',
        alt: 'Internal Logo',
      },
      purpose:
        'Provide programmes and workshops for members of FinTech Society to build relationships and develop a love for FinTech.',
      vision:
        'Organise programmes and workshops to introduce FinTech to the wider community.',
      directors: [
        {
          src: '/images/about/ay2627/diego-leong.jpg',
          alt: 'Photo of Diego Leong Chun Hao',
          directorName: 'Diego Leong Chun Hao',
          linkedin: 'https://www.linkedin.com/in/leongchunhao/',
        },
        {
          src: '/images/about/ay2627/bryan-lim.jpg',
          alt: 'Photo of Bryan Lim Wei Ming',
          directorName: 'Bryan Lim Wei Ming',
          linkedin: 'https://www.linkedin.com/in/bryan-lwm/',
        },
      ],
      roles: [
        'Finance Lead/Executives',
        'Logistics Lead/Executives',
        'Project Management Executive',
      ],
      structure: [
        {
          name: 'Finance',
          description:
            'Looks after the society’s budget, spending and financial documentation.',
          teams: [],
        },
        {
          name: 'Logistics',
          description:
            'Secures venues, equipment and everything else our events need to run smoothly.',
          teams: [],
        },
        {
          name: 'Project Management',
          description:
            'Plans and delivers society events, including the NUS Fintech Summit.',
          teams: [],
        },
      ],
      projects: [
        {
          projectName: 'Singapore FinTech Festival',
          year: '21/22',
          summary:
            'NUS FinTech Society was actively involved in planning and execution of the FinTech Literacy in Heartlands programme and the Round Table Discussions from 7 December, 2020 to 10th December 2020 as part of Talent Pavilion and SFF 2020.',
          htmlContent:
            '<p>For the Singapore Fintech Festival (SFF) event 2020, our society collaborated with Monetary Authority of Singapore and the other institutes of higher learning for the Talent Pavilion Segment (TP). TP is a one-stop-shop for jobs and skills focusing on Professionals, Managers, Executives and Technicians (PMETs), career switchers, students and fresh graduates to meet their talent-related needs. It is a partnership involving government agencies, labour movement, institutes of higher learning and industry collaborating to reimagine and redefine the future of work in the growing Technology space. </p><p>The FinTech Society was actively involved in planning and execution of the FinTech Literacy in Heartlands programme and the Round Table Discussions from 7 December, 2020 to 10th December 2020 as part of Talent Pavilion and SFF 2020. Our society is proud to have been able to collaborate with the Monetary Authority of Singapore for the third time this year. </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/ops/fintech-festival.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [
            {
              src: '/images/departments/projectImages/ops/mas-logo.jpg',
              alt: 'MAS logo',
              companyName: 'MAS',
            },
          ],
          category: 'Past',
        },
        {
          projectName: 'NUS FinTech Month',
          year: '21/22',
          summary:
            'NUS FinTech Month is a series of workshops and hackathon designed to give tertiary students an insight into the world of FinTech. We aimed to create an inclusive environment and encourage more people to explore this emerging field.',
          htmlContent:
            '<p>FinTech Month is a series of workshops and hackathon designed to give tertiary students an insight into the world of FinTech. Through this one month of engaging activities catered to all tertiary students regardless of their background, we aimed to create an inclusive environment and encourage more people to explore this emerging field. </p><p>Despite this being our very first iteration of FinTech Month, we’re extremely proud and thankful to have received an overwhelming response of over 800 sign-ups. Please continue to look forward to our subsequent iterations in future years! </p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/ops/finmonth.jpg',
              alt: 'Project Image',
              height: '500',
              width: '440',
            },
          ],
          members: [
            {
              memberName: 'Alicia Wong',
              src: 'https://images.unsplash.com/photo-1499887142886-791eca5918cd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW58ZW58MHwyfDB8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
            {
              memberName: 'Brandon Tan',
              src: 'https://images.unsplash.com/photo-1627161684458-a62da52b51c3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Nnx8bWFufGVufDB8MnwwfHw%3D&auto=format&fit=crop&w=600&q=60',
              alt: 'Member Image',
            },
          ],
          collaborations: [],
          category: 'Past',
        },
      ],
    },
    {
      name: 'Quant',
      path: 'quant',
      logo: {
        src: '/images/departments/departmentLogos/Internal-main-icon.jpg',
        alt: 'Internal Logo',
      },
      purpose:
        'To cultivate a supportive environment for members to develop quantitative finance skills and foster connections.',
      vision:
        'To be the foremost student-led quantitative finance group, advancing knowledge and practical application in FinTech.',
      directors: [
        {
          src: '/images/about/ay2627/wang-jun-feng.jpg',
          alt: 'Photo of Wang Jun Feng',
          directorName: 'Wang Jun Feng',
          linkedin: 'https://www.linkedin.com/in/jun-feng-wang-20235a168/',
        },
        {
          src: '/images/about/ay2627/to-bao-chau.jpg',
          alt: 'Photo of To Bao Chau',
          directorName: 'To Bao Chau',
          linkedin: 'https://www.linkedin.com/in/baochau-to/',
        },
        {
          src: '/images/about/ay2627/gwenyth-tan.jpg',
          alt: 'Photo of Gwenyth Tan Yang Min',
          directorName: 'Gwenyth Tan Yang Min',
          linkedin: 'https://www.linkedin.com/in/gwenyth-tan/',
        },
      ],
      roles: ['Quant Leads', 'Quant Developer'],
      structure: [
        {
          name: 'Project Branch',
          description:
            'Four project teams in quantitative research and trading.',
          teams: [
            {
              name: 'Machine Learning for Equity Selection',
              leads: ['Toby', 'Kieran'],
            },
            {
              name: 'Factor-Based Statistical Arbitrage',
              leads: ['Xu Siyi', 'Choubey'],
            },
            { name: 'Tokenised Stock Arbitrage', leads: ['Emma'] },
            {
              name: 'Capturing the Variance Risk Premium',
              leads: ['Rohit', 'Joshua'],
            },
          ],
        },
        {
          name: 'Training Branch',
          description:
            'Quantitative finance workshops and competition training.',
          teams: [],
        },
      ],
      projects: [
        {
          projectName: 'Machine Learning for Equity Selection',
          year: '26/27',
          summary:
            'Ranks equities using momentum, value, volatility, liquidity and sentiment features, then tests a long-short strategy that buys higher-ranked and shorts lower-ranked stocks.',
          htmlContent:
            '<p>Ranks equities using momentum, value, volatility, liquidity and sentiment features, then tests a long-short strategy that buys higher-ranked and shorts lower-ranked stocks.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/quant/ml-equity-selection.png',
              alt: 'Illustrated cover for Machine Learning for Equity Selection',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },
        {
          projectName: 'Factor-Based Statistical Arbitrage',
          year: '26/27',
          summary:
            'Applies PCA to equity returns to isolate common factors, then models the residuals for mean reversion and generates z-score-based long-short signals.',
          htmlContent:
            '<p>Applies PCA to equity returns to isolate common factors, then models the residuals for mean reversion and generates z-score-based long-short signals.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/quant/factor-based-statistical-arbitrage.png',
              alt: 'Illustrated cover for Factor-Based Statistical Arbitrage',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },
        {
          projectName: 'Tokenised Stock Arbitrage',
          year: '26/27',
          summary:
            'Compares tokenised-stock prices with their underlying equities to investigate basis convergence, hedged exposure and inventory-aware market making.',
          htmlContent:
            '<p>Compares tokenised-stock prices with their underlying equities to investigate basis convergence, hedged exposure and inventory-aware market making.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/quant/tokenised-stock-arbitrage.png',
              alt: 'Illustrated cover for Tokenised Stock Arbitrage',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },
        {
          projectName: 'Capturing the Variance Risk Premium',
          year: '26/27',
          summary:
            'Investigates systematic option-selling strategies and dynamic delta hedging on CME futures, beginning with a short straddle.',
          htmlContent:
            '<p>Investigates systematic option-selling strategies and dynamic delta hedging on CME futures, beginning with a short straddle.</p>',
          projectImage: [
            {
              src: '/images/departments/projectImages/quant/variance-risk-premium.png',
              alt: 'Illustrated cover for Capturing the Variance Risk Premium',
              height: '500',
              width: '440',
            },
          ],
          members: [],
          collaborations: [],
          category: 'Ongoing',
        },
      ],
    },
  ],
};

export default departmentsData;
