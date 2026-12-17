// Research areas and the student projects inside each one.
//
// A project is a short list of research questions. Each question can name the
// publications that answer it, by their exact title in Publications.js; the
// page shows those as venue chips. A question with no paper yet shows
// "In progress" (or nothing, once the project is completed).

export const ResearchAreas = {
  "software-supply-chain": {
    title: "Software Supply Chain",
    question:
      "Modern software is built on open-source libraries. How do we help the people who maintain them, and keep the software that depends on them safe?",
    // Topics used for the "All publications in this area" link.
    topics: ["dependency-management", "security"],
    projects: [
      {
        title: "Supporting open-source maintainers with their community",
        people: [{ name: "Rachna Raj", href: "/teamInfo/rachna" }],
        status: "Ongoing",
        summary:
          "Maintainers rarely get useful feedback from the people who use their libraries. Rachna's work bridges this gap: she researches methods that help maintainers manage change and prevent problems before they reach users.",
        questions: [
          {
            q: "How can information from software users help maintainers improve their software?",
            papers: [
              "Towards Supporting Open Source Library Maintainers with Community-Based Analytics",
            ],
          },
          {
            q: "Can we generate tests that help developers migrate safely to a new library version?",
            papers: [
              "BreakGuard: Towards Detecting Dependency Breaking Changes with LLM-Generated Tests",
            ],
          },
          {
            q: "When developers ask AI assistants for code, do library versions come into the conversation?",
            papers: ["The role of library versions in Developer-ChatGPT conversations"],
          },
        ],
      },
      {
        title: "Reducing risk through software transparency",
        people: [{ name: "Kawsar Ahmed Bhuiyan", href: "/teamInfo/kawsar" }],
        status: "Completed",
        summary:
          "Teams need to know what is inside their dependencies. That is the whole point of a software bill of materials (SBOM): an inventory of every component a project ships. Kawsar's work studied how completely and consistently the SBOMs that GitHub generates describe a project's dependencies.",
        questions: [
          {
            q: "How complete and consistent are the SBOMs that GitHub projects publish?",
            papers: [
              "Beyond Compliance: A Large Scale Study on the Completeness and Consistency of the GitHub SBOMs",
            ],
          },
        ],
      },
    ],
    // Earlier work in this area, grouped by topic and shown after the
    // projects as questions only (no author names).
    previousWork: [
      {
        topic: "Contributor abandonment",
        questions: [
          {
            q: "Why do contributors abandon their pull requests, and what happens to that work?",
            papers: [
              "On Wasted Contributions: Understanding the Dynamics of Contributor-Abandoned Pull Requests",
            ],
          },
          {
            q: "Do bots that close stale pull requests actually help projects?",
            papers: [
              "Understanding the Helpfulness of Stale Bot for Pull-based Development",
            ],
          },
          {
            q: "Can we predict how long a pull request will wait for its first response?",
            papers: [
              "Predicting the First Response Latency of Maintainers and Contributors in Pull Requests",
            ],
          },
        ],
      },
      {
        topic: "Security of the software supply chain",
        questions: [
          {
            q: "Can machine learning catch malicious packages before developers install them?",
            papers: [
              "A Machine Learning-Based Approach For Detecting Malicious PyPI Package",
            ],
          },
          {
            q: "What do projects gain, and what security risks do they take on, by relying on third-party packages?",
            papers: [
              "Opportunities and Security Risks of Technical Leverage: A Replication Study on the NPM Ecosystems",
            ],
          },
          {
            q: "Do developers accept automated security updates for their dependencies?",
            papers: [
              "On the Use of Dependabot Security Pull Requests",
            ],
          },
          {
            q: "How long do vulnerable dependencies go unnoticed in the projects that use them?",
            papers: [
              "On the Discoverability of npm Vulnerabilities in Node.js Projects",
            ],
          },
          {
            q: "How common are security vulnerabilities in Python packages, and how fast are they fixed?",
            papers: [
              "Empirical Analysis of Security Vulnerabilities in Python Packages",
              "Empirical analysis of security vulnerabilities in Python packages",
            ],
          },
          {
            q: "What security issues do code reviews catch in npm packages?",
            papers: [
              "Empirical analysis of security-related code reviews in npm packages",
              "Qualitative Analysis of Security-Related Code Reviews in npm Packages: An Empirical Study.",
            ],
          },
        ],
      },
    ],
  },
  "performance-testing": {
    title: "Performance Testing",
    question:
      "Software gets slower one change at a time. How do we catch performance regressions early and reliably, without wasting testing time?",
    topics: ["performance-engineering"],
    projects: [
      {
        title: "Detecting performance regressions at Mozilla",
        people: [{ name: "Mohamed Bilel Besbes", href: "/teamInfo/bilel" }],
        status: "Completed",
        summary:
          "Projects like Firefox run performance tests on every change, and noisy results make real regressions hard to spot. Bilel's work, in collaboration with Mozilla, studied statistical methods that detect performance regressions automatically, and released a public dataset of Mozilla's performance measurements and alerts.",
        questions: [
          {
            q: "Can statistical change-point detection catch performance regressions in Mozilla's test data?",
            papers: [
              "Exploring Statistical Change Point Detection Techniques for Performance Anomaly Detection at Mozilla",
            ],
          },
        ],
        // Datasets and tools the project released, shown as their own row.
        artifacts: [
          {
            label: "Mozilla performance measurements and alerts dataset",
            paper: "A Dataset of Performance Measurements and Alerts from Mozilla (Data Artifact)",
          },
        ],
      },
    ],
    previousWork: [
      {
        topic: "Benchmarking and performance testing",
        questions: [
          {
            q: "What bad practices make microbenchmark results misleading?",
            papers: ["What’s Wrong With My Benchmark Results? Studying Bad Practices in JMH Benchmarks"],
          },
          {
            q: "Can running microbenchmarks in batches make performance testing cheaper without losing accuracy?",
            papers: ["Batch Execution of Microbenchmarks for Efficient Performance Testing"],
          },
          {
            q: "How stable are performance test results for serverless applications?",
            papers: ["A case study on the stability of performance tests for serverless applications"],
          },
        ],
      },
      {
        topic: "Detecting performance regressions",
        questions: [
          {
            q: "Can local performance data and architectural models reveal regressions before deployment?",
            papers: [
              "Early Detection of Performance Regressions by Bridging Local Performance Data and Architectural Models",
            ],
          },
          {
            q: "Can large language models find performance-related changes across thousands of commits?",
            papers: ["LLM-Guided Mining of Performance-Related Commits at Scale"],
          },
        ],
      },
      {
        topic: "Performance of AI-based systems",
        questions: [
          {
            q: "How can we test the performance of autonomous driving systems?",
            papers: ["ADPerf: Investigating and Testing Performance in Autonomous Driving Systems"],
          },
        ],
      },
    ],
  },
  "agentic-software-engineering": {
    title: "Agentic Software Engineering",
    question:
      "AI agents are starting to write, review and fix code. How do we make them genuinely useful, and trustworthy, for the developers who work with them?",
    topics: ["ai4se"],
    projects: [
      {
        title: "Democratizing repository automation with open-source LLMs",
        people: [{ name: "Genevieve Caumartin", href: "/teamInfo/genevieve" }],
        status: "Ongoing",
        summary:
          "The best coding agents today run on large, closed-source models that are costly and send code to outside services. Genevieve's work makes smaller, open-source LLMs effective at repository-level tasks, using agentic workflows that narrow down the relevant code and call software engineering tools.",
        video: {
          src: "/videos/Gens_pitch.mp4",
          poster: "/videos/Gens_pitch_thumb.jpg",
          caption: "A 3-minute pitch of the project",
        },
        questions: [
          {
            q: "Can LLM agents find where a bug lives in a large repository?",
            papers: ["Reformulate, Retrieve, Localize: Agents for Repository-Level Bug Localization"],
          },
          {
            q: "How does the way we represent code affect an agent's ability to find the files behind a bug?",
            papers: ["Retrieval-Oriented Code Representations in Agentic Bug Localization"],
          },
          {
            q: "How can developers evaluate and improve the code that LLMs generate?",
            papers: ["Evaluating and Improving the Quality of LLM-Generated Code"],
          },
          {
            q: "How well can open-source models like Llama refine code during code review?",
            papers: [
              "Exploring the Potential of Llama Models in Automated Code Refinement: A Replication Study",
            ],
          },
        ],
      },
      {
        title: "Choosing the right context for code completion",
        people: [{ name: "Uswah Yusuf", href: "/teamInfo/uswah" }],
        status: "Completed",
        summary:
          "Code completion models are only as good as the context they are given. In a summer research project, Uswah studied how to select and order that context, placing third in JetBrains' Context Collection Competition.",
        questions: [
          {
            q: "Which context helps code completion models most, and does its order matter?",
            papers: ["Beyond More Context: How Granularity and Order Drive Code Completion Quality"],
          },
        ],
      },
      {
        title: "Studying spec-driven development",
        people: [{ name: "Maryam Hussain", href: "/teamInfo/maryam" }],
        status: "Ongoing",
        summary:
          "TBD",
        questions: [],
      },
      {
        title: "Code quality in agentic software development",
        people: [{ name: "Yasmine Drissi", href: "/teamInfo/yasmine" }],
        status: "Ongoing",
        summary:
          "TBD",
        questions: [],
      },
    ],
    previousWork: [
      {
        topic: "AI-assisted code review",
        questions: [
          {
            q: "What training data makes models better at writing code review comments?",
            papers: ["Rethinking Training Data for Generating Code Review Comments"],
          },
        ],
      },
      {
        topic: "LLMs in our other research areas",
        questions: [
          {
            q: "Can large language models find performance-related changes across thousands of commits?",
            papers: ["LLM-Guided Mining of Performance-Related Commits at Scale"],
          },
          {
            q: "When developers ask AI assistants for code, do library versions come into the conversation?",
            papers: ["The role of library versions in Developer-ChatGPT conversations"],
          },
        ],
      },
    ],
  },
  "reliability-of-ai-systems": {
    title: "Reliability of AI Systems",
    question:
      "More and more software has machine learning at its core. How do we build, test and maintain AI-based systems so that they stay reliable and fair?",
    topics: ["se4ai"],
    projects: [
      {
        title: "Bias mitigation in machine learning systems",
        people: [{ name: "Zakaria Laib", href: "/teamInfo/zak" }],
        status: "Ongoing",
        summary:
          "Machine learning models now make high-stakes decisions, yet they can treat groups of people unfairly, and practitioners get little guidance on which bias mitigation method to use. Zakaria's work evaluates state-of-the-art bias mitigation methods at scale, to help practitioners choose fairness interventions with their trade-offs in view.",
        questions: [],
      },
    ],
    previousWork: [
      {
        topic: "Bugs and testing in deep learning",
        questions: [
          {
            q: "What kinds of bugs live inside deep learning frameworks like PyTorch?",
            papers: ["An Empirical Study on Bugs Inside PyTorch: A Replication Study"],
          },
          {
            q: "How should we judge the tools that generate test inputs for deep learning models?",
            papers: ["Towards Assessing DeepLearning Test Input Generators"],
          },
        ],
      },
      {
        topic: "Fairness and responsible AI",
        questions: [
          {
            q: "Can combining pre-processing algorithms make machine learning fairer?",
            papers: ["Can Ensembling Pre-processing Algorithms Lead to Better Machine Learning Fairness?"],
          },
          {
            q: "How do we train engineers in the technical, social and professional sides of building AI systems?",
            papers: [
              "SE4AI: A Training Program Considering Technical, Social, and Professional Aspects of AI-based Software Systems",
            ],
          },
        ],
      },
      {
        topic: "Chatbots for software engineering",
        questions: [
          {
            q: "Which natural language understanding platforms work best for software engineering chatbots?",
            papers: [
              "A Comparison of Natural Language Understanding Platforms for Chatbots in Software Engineering",
            ],
          },
          {
            q: "What challenges do developers face when building chatbots?",
            papers: ["Challenges in Chatbot Development: A Study of Stack Overflow Posts"],
          },
          {
            q: "Can transformer models generate the training data that software engineering chatbots need?",
            papers: [
              "A Transformer-based Approach for Augmenting Software Engineering Chatbots Datasets",
            ],
          },
        ],
      },
    ],
  },
};
