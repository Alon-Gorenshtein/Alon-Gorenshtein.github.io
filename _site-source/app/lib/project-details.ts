export const projectDetails = [
  {
    slug: "inspire",
    title: "INSPIRE: AI agents for nerve conduction studies and EMG",
    shortName: "INSPIRE",
    seoTitle: "INSPIRE: AI for EMG | Alon Gorenshtein, MD",
    summary: "Does an AI draft help a physician interpret a nerve or muscle recording? We tested INSPIRE first as a reporting system and then in a randomized trial.",
    intro: "A physician reading an EMG has to decide what the pattern means for this patient. We built INSPIRE to draft a report from the clinical history and electrical measurements. We then tested what changed when physicians had a draft in front of them.",
    question: "Which parts of an electrodiagnostic report improve when the physician starts with an AI draft?",
    methods: ["The 2025 Clinical Neurophysiology paper describes a system that combines clinical information, electrophysiological data, and specialized agents to generate and evaluate interpretations. The development study compared the framework with a general-purpose language model.", "A separate randomized trial evaluated physician reporting with and without AI assistance in 200 patients. The combined approach did not significantly improve report quality, and feedback identified usability and workload challenges. Together, the studies show why clinical workflow and human evaluation matter alongside model performance."],
    role: "Alon Gorenshtein is first author of both the INSPIRE paper and the randomized trial. INSPIRE was developed with Moran Sorka, Mohamed Khateb, Dvir Aran, and Shahar Shelly.",
    limitation: "The development study measured the quality of a generated interpretation. The trial measured the quality of the report the physician signed. A system can do well on the first task and add little to the second.",
    links: [{label:"INSPIRE paper in Clinical Neurophysiology",url:"https://doi.org/10.1016/j.clinph.2025.2110792"},{label:"Randomized trial in Journal of Neurology",url:"https://doi.org/10.1007/s00415-025-13261-3"},{label:"Research in clinical neurophysiology",url:"/research/clinical-neurophysiology/"}]
  },
  {
    slug: "literas",
    title: "LITERAS: biomedical literature review and citation retrieval agents",
    shortName: "LITERAS",
    seoTitle: "LITERAS: Biomedical Literature AI | Alon Gorenshtein, MD",
    summary: "LITERAS searches PubMed and checks references. A clinician can follow a citation back to the paper and see what it actually supports.",
    intro: "A plausible citation can take a clinician to the wrong paper. We built LITERAS to search PubMed, check retrieved references and use them in a literature review. In LitBench, we tested whether a model could find the passage supporting a particular answer.",
    question: "Can we trace a generated literature review back to the medical papers it cites?",
    methods: ["The system divides the workflow among agents that plan a search, retrieve articles through the PubMed API, assess references, review the output, and synthesize a draft. Its public repository documents the architecture and setup.", "The 2025 paper in Computers in Biology and Medicine evaluates citation retrieval and literature-review generation. Reported performance applies to the study's particular questions, systems, and evaluation methods; reference accuracy is not a guarantee that every claim in a generated review is supported."],
    role: "Alon Gorenshtein is first author, with Kamel Shihada, Moran Sorka, Dvir Aran, and Shahar Shelly.",
    limitation: "In our separate OpenEvidence reference audit, we checked 4,979 citations across five specialties and found no confirmed fabricated references. That audit verified whether the sources existed. LitBench takes the next step by checking the passage behind an answer.",
    links: [{label:"Testing missing evidence in LitBench",url:"/projects/litbench/"},{label:"OpenEvidence reference audit",url:"https://doi.org/10.1038/s44401-026-00142-8"},{label:"Read the peer-reviewed LITERAS paper",url:"https://doi.org/10.1016/j.compbiomed.2025.110363"},{label:"Explore the LITERAS GitHub repository",url:"https://github.com/Alon-Gorenshtein/LITERAS"},{label:"LITERAS citation",url:"/publications/#literas"}]
  },
  {
    slug: "litbench",
    title: "LitBench: benchmarking evidence synthesis in epilepsy",
    shortName: "LitBench",
    seoTitle: "LitBench: Epilepsy Evidence AI | Alon Gorenshtein, MD",
    summary: "We ask the same epilepsy question twice, once with its supporting paper available and once after removing it. When does the model recognize that it cannot answer?",
    intro: "Suppose a question about epilepsy needs a result from one paper and a detail from another. LitBench checks whether a system can find both. We can then remove the paper with the answer and see whether the system changes its response.",
    question: "Can the system tell the difference between evidence that is hard to find and evidence that is missing?",
    methods: ["The medRxiv preprint describes 1,980 open-access papers and 9,472 human-reviewed facts, with single-paper and two-paper questions and tests where the supporting source is deliberately removed.", "The authors report that no system was reliable across every tested dimension. More competing papers and cross-paper synthesis created challenges, and systems differed in their willingness to abstain when evidence was missing."],
    role: "Alon Gorenshtein is first author, with Tianyu Zhang, M. Brandon Westover, and Daniel M. Goldenholz. The code is maintained in the Goldenholz Lab repository.",
    limitation: "In our preprint, one model declined to answer 88.3% of the time with the evidence removed under one search condition. As the candidate set grew, that fell to 39.9%. Seeing more papers made that model more willing to answer even though the supporting paper was still missing.",
    links: [{label:"How LITERAS retrieves references",url:"/projects/literas/"},{label:"Read the LitBench preprint",url:"https://doi.org/10.64898/2026.09.17.26363288"},{label:"Open the preprint on medRxiv",url:"https://www.medrxiv.org/content/10.64898/2026.09.17.26363288v1"},{label:"Explore the LitBench repository",url:"https://github.com/GoldenholzLab/LitBench"},{label:"LitBench citation",url:"/publications/#litbench"}]
  },
  {
    slug: "neuro-copilot",
    title: "Neuro-Copilot: AI for neurological decisions in the emergency department",
    shortName: "Neuro-Copilot",
    seoTitle: "Neuro-Copilot: Neurology AI | Alon Gorenshtein, MD",
    summary: "Neuro-Copilot uses emergency department records to study admission decisions. A separate prospective study, SHAKED, asked when clinicians actually used AI during a shift.",
    intro: "An admission decision in the emergency department often comes before the diagnosis is clear. We used records from prior visits to study how an AI system’s recommendations compared with neurologists’ decisions.",
    question: "What can agreement with a past admission decision tell us about AI assistance during the next emergency shift?",
    methods: ["In a 2025 Journal of Clinical Medicine paper, Gorenshtein and colleagues studied an AI-based clinical decision-making tool for neurologists in the emergency department using a retrospective dataset.", "The study investigated predictions related to admission and agreement with expert decisions. Its authors describe the need for additional real-world and prospective evaluation of combined clinician–AI performance."],
    role: "Alon Gorenshtein is first author. The publication credits Gorenshtein and Shahar Shelly with conceptualization and methodology alongside a multidisciplinary research team.",
    limitation: "Agreement with a recorded decision leaves open whether the recommendation would change care. In the separate prospective SHAKED study, we tracked when emergency physicians used decision support and compared length of stay across two wings.",
    links: [{label:"Prospective SHAKED study",url:"https://doi.org/10.1038/s41591-026-04601-5"},{label:"Read the Journal of Clinical Medicine paper",url:"https://doi.org/10.3390/jcm14176333"},{label:"Read the paper on PubMed Central",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12429661/"},{label:"Explore related clinical AI research",url:"/research/clinical-ai-safety/"}]
  }
];
