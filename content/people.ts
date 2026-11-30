export type Member = {
  slug: string;
  name: string;
  role: string;
  profileRole: string;
  bio: string;
  portrait: string;
  email?: string;
  research: string;
  education: { program: string; institution: string }[];
};

export const members: Member[] = [
  {
    "name": "Prof. Hanyu Gao",
    "role": "Principal investigator",
    "bio": "Hanyu is joining HKUST as an assistant professor in the Spring term 2021. Hanyu obtained his Bachelor’s degree in chemical engineering from Tsinghua University, China, where he was Magna Cum Laude in 2012. He then went to the U.S. and completed his PhD in the Department of Chemical and Biological Engineering at Northwestern University with Prof. Linda Broadbelt in 2017. After that he worked as a postdoctoral associate at MIT in Prof. Klavs Jensen’s group. Hanyu’s research interest lies in using modeling techniques, including simulation, optimization and machine learning, to solve chemical engineering problems ranging from polymer reaction engineering to organic synthesis design.",
    "portrait": "https://hanyugao.com/wp-content/uploads/%E9%AB%98%E5%AF%92%E5%AE%87-1024x1024.jpeg",
    "slug": "hanyu-gao",
    "email": "hanyugao@ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biological Engineering",
        "institution": "Northwestern University"
      },
      {
        "program": "BS in Chemical Engineering",
        "institution": "Tsinghua University"
      }
    ],
    "profileRole": "Principal Investigator",
    "research": "Hanyu uses simulation, optimization and machine learning to study how polymer chains grow and to plan routes for making organic molecules."
  },
  {
    "name": "Puqing Deng",
    "role": "Alumni",
    "bio": "Puqing Deng, HKUST redbird PhD scholarship recipient. His research work focuses on using deep learning to discover and design protein entangling motifs so as to guide the synthesis of topological proteins.",
    "portrait": "https://hanyugao.com/wp-content/uploads/%E9%82%93%E5%9F%94%E6%B8%85-1024x1024.jpeg",
    "slug": "puqing-deng",
    "email": "pdengad@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Puqing uses deep learning to identify how protein chains intertwine. He designs new proteins with these arrangements to tune how protein gels respond to stress."
  },
  {
    "name": "Haifan Zhou",
    "role": "PhD students",
    "bio": "Haifan received his B.S. in Applied Chemistry(Elites) from Dalian University of Technology in 2022. He previously worked on machine learning for chemical reaction condition design, and now focuses on reaction reactivity prediction based on deep learning.",
    "portrait": "https://hanyugao.com/wp-content/uploads/haifan-1-1024x1024.jpeg",
    "slug": "haifan-zhou",
    "email": "hzhoubz@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "B.S. in Applied Chemistry",
        "institution": "Dalian University of Technology"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Haifan uses deep learning to predict the reactivity of molecules. His earlier work explored how to choose conditions for chemical reactions."
  },
  {
    "name": "Fungho Hung",
    "role": "PhD students",
    "bio": "Fung Ho graduated from Hong Kong University of Science and Technology with a B.Sc. in Chemistry and MPhil in Chemical and Biological Engineering, where he worked on total synthesis. He is now pursuing his Ph.D. in Chemical and Biological Engineering at HKUST as a co-supervised student with Prof.Fei Sun, where his research focuses on using machine learning for reaction mechanism prediction.",
    "portrait": "https://hanyugao.com/wp-content/uploads/%E6%B4%AA%E5%B3%B0%E7%9A%93-1024x1024.jpeg",
    "slug": "fungho-hung",
    "email": "fhhung@connect.ust.hk",
    "education": [
      {
        "program": "Ph.D. in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "MPhil in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "BSc in Chemistry",
        "institution": "The Hong Kong University of Science and Technology"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Fung Ho uses machine learning to predict the sequence of steps that turns reactants into products."
  },
  {
    "name": "Yuxuan Zhang",
    "role": "PhD students",
    "bio": "Yuxuan received his BEng in Energy and Power Engineering from Xi’an Jiaotong University and his MSc in Data-Driven Modeling from HKUST. He joined the group in 2023 fall and his research interest focuses on using deep learning technology to extract chemical information for automating chemical reaction procedures.",
    "portrait": "https://hanyugao.com/wp-content/uploads/%E5%BC%A0%E7%91%9C%E8%BD%A9.jpeg",
    "slug": "yuxuan-zhang",
    "email": "yzhangms@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "MSc in Data Driven Modeling",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "BEng in Energy and Power Engineering",
        "institution": "Xi’an Jiaotong University"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Yuxuan uses deep learning to extract experimental details from chemistry papers and predict the steps needed to carry out a reaction."
  },
  {
    "name": "Yufan Chen",
    "role": "PhD students",
    "bio": "Yufan received his BEng in Information Engineering from Nanjing University of Aeronautics and Astronautics and MSc in Electronic Engineering in HKUST. His research work include deep learning approach based medical imaging and chemical imformation extraction.",
    "portrait": "https://hanyugao.com/wp-content/uploads/%E9%99%88%E9%9B%A8%E5%87%A1-1024x1024.jpeg",
    "slug": "yufan-chen",
    "email": "ychenkv@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "MSc in Electronic Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "BEng in Information Engineering",
        "institution": "Nanjing University of Aeronautics and Astronautics"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Yufan develops models that read molecular structures and reactions from diagrams. He also applies deep learning to medical images."
  },
  {
    "name": "Pengbo Wang",
    "role": "PhD students",
    "bio": "Pengbo received his BEng in Materials Physics from the University of Jinan and his MEng in Materials and Chemicals from the South China University of Technology. He joined the group in Fall 2024 as a research assistant. His research interests focus on computational materials science, particularly the application of machine learning in this field.",
    "portrait": "https://hanyugao.com/wp-content/uploads/WechatIMG16-min-1001x1024.jpeg",
    "slug": "pengbo-wang",
    "email": "Wang.Pb@outlook.com",
    "education": [
      {
        "program": "MEng in Materials and Chemicals",
        "institution": "South China University of Technology"
      },
      {
        "program": "BEng in Materials Physics",
        "institution": "University of Jinan"
      }
    ],
    "profileRole": "Research Assistant",
    "research": "Pengbo uses machine learning and computer simulations to study materials and their properties."
  },
  {
    "name": "Zhichao Tan",
    "role": "PhD students",
    "bio": "Zhichao received a bachelor’s degree in chemical engineering and a master’s degree in environmental engineering from Tongji University. Supported by the HKPFS, he is now pursuing a PhD in chemical and biomolecular engineering at HKUST. His research interest lies in using computational techniques to accelerate chemical discovery with particular emphasis on computer-aided synthesis planning.",
    "portrait": "https://hanyugao.com/wp-content/uploads/zhichao_tan.png",
    "slug": "zhichao-tan",
    "email": "ztanaj@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "MSc in Environmental Engineering",
        "institution": "Tongji University"
      },
      {
        "program": "BEng in Chemical Engineering",
        "institution": "Tongji University"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Zhichao uses machine learning to plan chemical syntheses by working backward from a target molecule to possible starting materials."
  },
  {
    "name": "Yujian Yuan",
    "role": "PhD students",
    "bio": "Yuan received his B.S. and M.S. in Computer Science from University of Chinese Academy of Sciences. He joined the group in 2025 and his research interest focuses on chemical information extraction and AI.",
    "portrait": "https://hanyugao.com/wp-content/uploads/WechatIMG355-1024x1024.jpeg",
    "slug": "yujian-yuan",
    "email": "yyuanbn@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "MSc in Computer Science",
        "institution": "Institute of Computing Technology, Chinese Academy of Sciences"
      },
      {
        "program": "BSc in Computer Science",
        "institution": "University of Chinese Academy of Sciences"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Yujian uses artificial intelligence to turn chemical information into structured data."
  },
  {
    "name": "Jiaxin Xu",
    "role": "PhD students",
    "bio": "Jiaxin Xu received Bachelor’s and Master’s degrees in Chemistry from Wuhan University. Her main research focuses on using machine learning to assist organic synthesis, particularly in predicting reaction conditions and performance.",
    "portrait": "https://hanyugao.com/wp-content/uploads/WechatIMG356-1024x1024.jpeg",
    "slug": "jiaxin-xu",
    "email": "jxuek@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "MSc in Chemistry",
        "institution": "Wuhan University"
      },
      {
        "program": "BSc in Chemistry",
        "institution": "Wuhan University"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Jiaxin uses machine learning to predict which conditions suit an organic reaction and how well the reaction will perform."
  },
  {
    "name": "Bowen Yu",
    "role": "Alumni",
    "bio": "Bowen joined the group in Fall 2024. His research focuses on applying machine learning to predict and understand organic chemical reactions, with the goal of advancing reaction discovery and design through data-driven approaches.",
    "portrait": "https://hanyugao.com/wp-content/uploads/WechatIMG286-1-1024x1024.jpeg",
    "slug": "bowen-yu",
    "email": "byuaj@connect.ust.hk",
    "education": [
      {
        "program": "MPhil in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "BSc in Chemistry",
        "institution": "Huazhong University of Science and Technology"
      }
    ],
    "profileRole": "MPhil Student",
    "research": "Bowen uses deep learning to predict how organic reactions proceed. His goal is to use reaction data to design new reactions."
  },
  {
    "name": "Yue Fang",
    "role": "Alumni",
    "bio": "Yue received her B.E. in Polymer Materials and Engineering and her M.S. in Chemistry from Beijing University of Chemical Technology. She joined the group in 2021 and her research interest focuses on investigating structure-property relationships of polymers using simulation techniques and AI.",
    "portrait": "https://hanyugao.com/wp-content/uploads/%E6%96%B9%E6%82%A6-1024x1024.jpeg",
    "slug": "yue-fang",
    "email": "yfangax@connect.ust.hk",
    "education": [
      {
        "program": "PhD in Chemical and Biomolecular Engineering",
        "institution": "The Hong Kong University of Science and Technology"
      },
      {
        "program": "Msc in Chemistry",
        "institution": "Beijing University of Chemical Technology"
      },
      {
        "program": "BEng in Polymer Materials and Engineering",
        "institution": "Beijing University of Chemical Technology"
      }
    ],
    "profileRole": "Ph.D. Student",
    "research": "Yue uses molecular dynamics simulations to study how the structure and motion of polymer chains influence material properties."
  },
  {
    "name": "Min Hu",
    "role": "Alumni",
    "bio": "Min HU is an Post-doctoral Fellow in the Department of Chemical and Biological Engineering. She received her B.S. in Chemistry from Jilin University and completed her PhD in Physical Chemistry at University of Science and Technology of China. She is interested in applying machine learning to guide catalysts screening.",
    "portrait": "https://hanyugao.com/wp-content/uploads/%E8%83%A1%E6%97%BB-1024x1024.jpeg",
    "slug": "min-hu",
    "education": [
      {
        "program": "PhD in Physical Chemistry",
        "institution": "The University of Science and Technology of China"
      },
      {
        "program": "B.S. in Chemistry",
        "institution": "Jilin University"
      }
    ],
    "profileRole": "Postdoctoral Fellow",
    "email": "yfangax@connect.ust.hk",
    "research": "Min uses machine learning to screen potential catalysts and identify promising candidates for further study."
  },
  {
    "name": "Tina Leung",
    "role": "Alumni",
    "bio": "Tina is currently pursuing her bachelor degree in department of Chemical and Biological Engineering with extended major in AI. She is currently working with Prof. Hanyu Gao for her individual investigation project in deep learning based chemical information extraction.",
    "portrait": "https://hanyugao.com/wp-content/uploads/IMG_6634-1024x1024.jpg",
    "slug": "tina-leung",
    "education": [
      {
        "program": "BEng in Chemical Engineering (Research Option) with extended major in Artificial Intelligence",
        "institution": "The Hong Kong University of Science and Technology"
      }
    ],
    "profileRole": "Undergraduate Student",
    "email": "ctleungaf@connect.ust.hk",
    "research": "Tina studies how deep learning can extract chemical information from research papers."
  }
];
