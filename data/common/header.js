export const navbarData = {
  navLinks: [
    {
      name: "Services",
      path: "/capabilities",
      subMenu: {
        exploreLink: "/capabilities",
        title: "Capabilities",
        description:
          "A variety of business technology and digital transformation services, including cloud computing, artificial intelligence, and big data analytics.",
        path: "/capabilities",
        menu: [
          // {
          //   menuLink: "Technology Consulting",
          //   path: "/capabilities/technology-consulting",
          // },
          // {
          //   menuLink: "Digital Transformation",
          //   path: "/capabilities/digital-transformation",
          // },
          {
            menuLink: "Custom AI Solutions",
            path: "/capabilities/artificial-intelligence",
            subItems: [
              "AI Integration",
              "AI Consulting and Strategy",
              "Machine Learning & AI Development Services",
              "AI MVP Development",
              "AI Co-Pilot & Assistant Development",
              "Data Pipeline Development",
            ],
          },
          {
            menuLink: "SaaS Product Engineering",
            path: "/capabilities/saas-product-engineering",
            subItems: [
              "End-to-End SaaS Development",
              "AI-First SaaS Solutions",
              "SaaS Support, Maintenance & Optimization",
              "Mobile and Web Platforms Development",
            ],
          },
          {
            menuLink: "AI-Driven Automation",
            path: "/capabilities/ai-driven-automation",
            subItems: [
              "GenAI Workflow Automation",
              "RPA+ AI Hybrid Automation",
              "Low-Code Business Apps",
              "Intelligent Document Processing (IDP)",
            ],
          },
          {
            menuLink: "System Integration & Modernization",
            path: "/capabilities/system-integration-and-modernization",
            subItems: [
              "Cloud Integration & Migration",
              "Legacy System Modernization",
              "API Development & Integration",
              "Cloud-Native Development",
              "DevOps & GitOps Services",
              "Microservices Architecture",
              "Tech Team Augmentation",
            ],
          },
          // {
          //   menuLink: "Digital Experience Services",
          //   path: "/capabilities/digital-experiences",
          //   subItems: [
          //     "Customer Experience Design",
          //     "Immersive Experiences",
          //     "Interactive Games & Simulations",
          //     "Digital Product Design",
          //   ],
          // },
          // ,
          // {
          //   menuLink: "Data and Analytics",
          //   path: "/capabilities/data-analytics",
          // },
          // {
          //   menuLink: "Cloud",
          //   path: "/capabilities/cloud-service",
          // },
          // {
          //   menuLink: "Digital Experiences",
          //   path: "/capabilities/digital-experiences",
          // },
          // {
          //   menuLink: "Metaverse",
          //   path: "/capabilities/metaverse",
          // },
        ],
      },
    },
    // {
    //   name: "Enterprise Practices",
    //   path: "/capabilities",
    //   subMenu: {
    //     exploreLink: "/capabilities",
    //     title: "Enterprise Practices",
    //     description:
    //       "Advanced enterprise solutions leveraging cutting-edge technologies to transform your business operations and drive innovation.",
    //     path: "/capabilities",
    //     menu: [
    //       {
    //         menuLink: "Generative AI",
    //         path: "/capabilities/artificial-intelligence",
    //       },
    //       {
    //         menuLink: "Blockchain Development",
    //         path: "/capabilities/blockchain-development",
    //       },
    //       {
    //         menuLink: "Digital Product Engineering",
    //         path: "/technologies/product-engineering",
    //       },
    //       {
    //         menuLink: "System Integration",
    //         path: "/capabilities/system-integration",
    //       },
    //       {
    //         menuLink: "Legacy Application Modernization",
    //         path: "/capabilities/legacy-application-modernization",
    //       },
    //       {
    //         menuLink: "Managed IT Software Services",
    //         path: "/capabilities/managed-it-software-services",
    //       },
    //     ],
    //   },
    // },
    // {
    //   name: "Solutions",
    //   path: "/",
    //   subMenu: {
    //     exploreLink: "/",
    //     title: "Solutions",
    //     description:
    //       "Innovators of innovative solutions, we offer technology-based solutions that drive business growth and improve operational efficiency.",
    //     menu: [
    //       {
    //         menuLink: "Verifiable Credentials",
    //         path: "/",
    //       },
    //       {
    //         menuLink: "Interactive Holograms",
    //         path: "/",
    //       },
    //       {
    //         menuLink: "Content Distribution",
    //         path: "/",
    //       },
    //       {
    //         menuLink: "Support and Maintenance",
    //         path: "/",
    //       },
    //       {
    //         menuLink: "Customer Engagement",
    //         path: "/",
    //       },
    //     ],
    //   },
    // },
    {
      name: "Industries",
      path: "/industries",
      subMenu: {
        title: "Industries",
        exploreLink: "/industries",
        description:
          "Helping businesses of all sizes improve their efficiency and workflow, regardless of their industry.",
        menu: [
          // {
          //   menuLink: "Information Technology",
          //   path: "/industries/information-technology",
          // },
          {
            menuLink: "Logistics",
            path: "/industries/logistics",
          },
          {
            menuLink: "Technology",
            path: "/industries/information-technology",
          },
          {
            menuLink: "Healthcare",
            path: "/industries/healthcare",
          },
          {
            menuLink: "Finance",
            path: "/industries/bfsi",
          },
          {
            menuLink: "Retail",
            path: "/industries/retail",
          },
        ],
      },
    },
    {
      name: "Insights",
      path: "/insights",
      blog: {
        exploreLink: "/insights",
        title: "Insights",
        description:
          "Curating a treasure trove of thought-provoking insights, in-depth case studies, and point of views, empowering you to navigate the digital realm with confidence.",
        latestThinkingCards: [
          {
            subTitle: "Perspectives",
            title: "ML and AI for the revolution of tech companies",
            description:
              "Machine Learning and AI for revolution of Tech Companies are changing and streamlining businesses.",
            img: "/media/images/header/header-1.png",
            path: "https://viitorcloud.com/blog/how-machine-learning-and-ai-for-revolution/",
            label: "learn more",
            imgAlt: "Agile Development for Rapid Success",
          },
          {
            subTitle: "Whitepapers",
            title:
              "Why are ethics in artificial intelligence required for maintaining balance?",
            description:
              "Ethics in Artificial Intelligence demand careful consideration to maintain boundaries and responsibilities of AI development.",
            img: "/media/images/header/header-2.webp",
            path: "https://viitorcloud.com/blog/ethics-in-artificial-intelligence/",
            label: "Explore AI Solutions",
            imgAlt: "AI-Driven Insights: Unleashing Business Potential ",
          },
        ],
      },
    },
    {
      name: "Success Stories",
      path: "/case-studies",
      blog: {
        exploreLink: "/case-studies",
        title: "Success Stories",
        description:
          "Every digital transformation tells a story, one filled with innovation, challenges, and breakthrough solutions. ",
        latestThinkingCards: [
          {
            subTitle: "",
            title: "Streamlining Energy Management with Co4 Cloud",
            description:
              "Explore how Co4 Cloud boosts energy efficiency, real-time insights, and sustainability with a scalable web portal.",
            img: "/media/images/case-study/co4-cloud.webp",
            path: "/case-studies/co4-cloud",
            label: "learn more",
            imgAlt: "Co4 Cloud: Streamlining Energy Management",
          },
          {
            subTitle: "",
            title: "IoT-Powered Health Monitoring for Cows",
            description:
              "Explore how Cow Monitor uses IoT sensors to track cow health and temperature, giving farmers real-time data to improve care and monitor livestock effectively.",
            img: "/media/images/case-study/cow-monitor.webp",
            path: "/case-studies/cow-monitor",
            label: "Explore AI Solutions",
            imgAlt: "IoT-Powered Health Monitoring for Cows",
          },
        ],
      },
    },
    {
      name: "Company",
      path: "/about-us",
      subMenu: {
        exploreLink: "/contact-us",
        title: "Company",
        description:
          "Join us on this transformative journey and unlock new horizons of growth and potential. ",
        menu: [
          {
            menuLink: "About",
            path: "/about-us",
          },
          {
            menuLink: "Careers",
            path: "/current-openings",
          },
          {
            menuLink: "Leadership",
            path: "/leadership",
          },
          {
            menuLink: "CSR",
            path: "/csr",
          },
          {
            menuLink: "Contact",
            path: "/contact-us",
          },
          {
            menuLink: "Partners",
            path: "/partners",
          },
        ],
      },
    },
  ],
};
