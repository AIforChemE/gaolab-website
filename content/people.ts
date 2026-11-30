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
    "bio": "Prof. Hanyu Gao joined HKUST in spring 2021 as an assistant professor. He graduated magna cum laude from Tsinghua University in China in 2012 with a bachelor’s degree in chemical engineering. In 2017 he completed his doctorate at Northwestern University in the United States, working with Prof. Linda Broadbelt in Chemical and Biological Engineering. He subsequently held a postdoctoral associate position in Prof. Klavs Jensen’s group at MIT.",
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
    "bio": "Puqing received the HKUST Redbird PhD Scholarship.",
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
    "bio": "Haifan graduated from Dalian University of Technology in 2022 with a BS in Applied Chemistry (Elites).",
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
    "bio": "At HKUST, Fung Ho earned a chemistry BSc and an MPhil in Chemical and Biological Engineering, working on total synthesis. His doctoral research in the same department is co-supervised by Prof. Fei Sun.",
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
    "bio": "Yuxuan joined the group in autumn 2023 after earning a BEng from Xi’an Jiaotong University in Energy and Power Engineering and an MSc from HKUST in Data-Driven Modeling.",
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
    "bio": "Yufan holds a BEng from Nanjing University of Aeronautics and Astronautics in Information Engineering and an MSc from HKUST in Electronic Engineering.",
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
    "bio": "Pengbo joined the group as a research assistant in autumn 2024. He holds a BEng from the University of Jinan in Materials Physics and an MEng from South China University of Technology in Materials and Chemicals.",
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
    "bio": "Zhichao studied at Tongji University, earning a bachelor’s degree in chemical engineering followed by a master’s degree in environmental engineering. He is pursuing his doctorate at HKUST in Chemical and Biomolecular Engineering with support from the Hong Kong PhD Fellowship Scheme.",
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
    "bio": "Yujian studied computer science at the University of Chinese Academy of Sciences, earning both his bachelor’s and master’s degrees. He joined the group in 2025.",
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
    "bio": "Jiaxin earned both her undergraduate and master’s degrees in chemistry at Wuhan University.",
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
    "bio": "Bowen became a member of the group in autumn 2024.",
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
    "bio": "Yue joined the group in 2021 after studying at Beijing University of Chemical Technology, where she earned a BE in Polymer Materials and Engineering and an MS in Chemistry.",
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
    "bio": "Min is a postdoctoral fellow in Chemical and Biological Engineering. She studied chemistry at Jilin University for her BS and physical chemistry at the University of Science and Technology of China for her doctorate.",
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
    "bio": "Tina is pursuing undergraduate studies in Chemical and Biological Engineering with an extended major in artificial intelligence. For her individual investigation project with Prof.",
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
