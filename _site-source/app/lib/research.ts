export const researchPages = [
  {
    "slug": "clinical-ai-safety",
    "title": "Clinical AI safety and evaluation",
    "summary": "When AI gives a clinician a reasonable answer, what evidence shows that it helps in practice?",
    "intro": "A model can give a reasonable answer to a clinical question. The harder question is whether that answer helps the clinician who has to act on it.",
    "question": "When does a good AI recommendation lead to a measurable benefit in care?",
    "findings": [
      "In the prospective SHAKED study of 1,138 emergency department patients, experts judged 99 of 100 sampled outputs clinically appropriate. Over four weeks, clinician use fell from 68% to 30%. Length of stay was 4.9 hours in both wings.",
      "In our randomized study of 200 patients undergoing electrodiagnostic testing, physicians who received AI assistance did not score significantly higher on report quality than physicians working alone. Physicians also reported difficulties using the tool in their workflow.",
      "Our Nature Medicine correspondence discusses why studies of the same AI system can appear to disagree. A change in the prompt, patient population or definition of a good outcome can change what the evaluation measures.",
      "In a separate study, we compared ten language models on 305 neurology board questions and evaluated them on another 155 neurology questions from MedQA. We could check each answer against an exam key. Our clinical studies asked what happened when physicians used AI during their work.",
      "In a working virtual neuro-ICU prototype, cases unfold over days. I plan to test whether AI teams recognize changes and escalate them in time. The next step is to check the simulation against held-out ICU stays with neurointensivists."
    ],
    "role": "I contributed to clinical implementation and data collection for SHAKED. I co-authored the correspondence and the neurological reasoning study, and led the randomized EMG reporting trial.",
    "papers": [
      {
        "title": "Prospective evaluation of a large language model clinical decision support system in the emergency department",
        "doi": "10.1038/s41591-026-04601-5",
        "journal": "Nature Medicine",
        "year": "2026",
        "authors": [
          "Liron Leibovitch",
          "Adi Ahituv",
          "Alon Gorenshtein",
          "Dvir Aran",
          "Moran Sorka",
          "Keren Miron",
          "Shahar Shelly"
        ]
      },
      {
        "title": "How to meaningfully evaluate AI in clinical medicine",
        "doi": "10.1038/s41591-026-04350-5",
        "journal": "Nature Medicine",
        "year": "2026",
        "authors": [
          "Mahmud Omar",
          "Reem Agbareia",
          "Alon Gorenshtein",
          "Ashwin Ramaswamy",
          "Ankit Sakhuja",
          "Yiftach Barash",
          "Daniel S. W. Ting",
          "Eyal Klang",
          "Girish N. Nadkarni"
        ]
      },
      {
        "title": "A multi-agent approach to neurological clinical reasoning",
        "doi": "10.1371/journal.pdig.0001106",
        "journal": "PLOS Digital Health",
        "year": "2025",
        "authors": [
          "Moran Sorka",
          "Alon Gorenshtein",
          "Dvir Aran",
          "Shahar Shelly"
        ]
      },
      {
        "title": "AI-Based EMG Reporting: A Randomized Controlled Trial",
        "doi": "10.1007/s00415-025-13261-3",
        "journal": "Journal of Neurology",
        "year": "2025",
        "authors": [
          "Alon Gorenshtein",
          "Yana Weisblat",
          "Mohamed Khateb",
          "Gilad Kenan",
          "Irina Tsirkin",
          "Galina Fayn",
          "Semion Geller",
          "Shahar Shelly"
        ]
      }
    ]
  },
  {
    "slug": "clinical-neurophysiology",
    "title": "AI in clinical neurophysiology",
    "summary": "INSPIRE, nerve conduction studies, EMG reporting, and the evidence from a randomized trial of physician–AI collaboration.",
    "intro": "When physicians interpret nerve conduction studies and electromyography (EMG), they have to decide which findings explain a patient’s symptoms. I built INSPIRE to help draft those interpretations and tested whether physicians wrote better reports with it.",
    "question": "Can AI assistance improve the quality and practical usability of nerve conduction and electromyography reports?",
    "findings": [
      "The INSPIRE publication in Clinical Neurophysiology describes an agent-guided framework for interpreting and reporting nerve conduction studies and electromyography (EMG). It provides the system background for the subsequent clinical evaluation.",
      "A randomized trial in the Journal of Neurology enrolled 200 patients and compared physician-only reporting with physician–AI reporting. The combined approach did not significantly improve report quality. Physician feedback also identified problems with efficiency, ease of use, and workload reduction. These results make workflow integration and usability important research questions alongside the quality of generated text."
    ],
    "role": "First author of the INSPIRE publication and the randomized trial. The original papers provide the full author lists, methods, and contribution statements.",
    "papers": [
      {
        "title": "Agent-guided AI-powered interpretation and reporting of nerve conduction studies and EMG (INSPIRE)",
        "doi": "10.1016/j.clinph.2025.2110792",
        "journal": "Clinical Neurophysiology",
        "year": "2025",
        "authors": [
          "Alon Gorenshtein",
          "Moran Sorka",
          "Mohamed Khateb",
          "Dvir Aran",
          "Shahar Shelly"
        ]
      },
      {
        "title": "AI-Based EMG Reporting: A Randomized Controlled Trial",
        "doi": "10.1007/s00415-025-13261-3",
        "journal": "Journal of Neurology",
        "year": "2025",
        "authors": [
          "Alon Gorenshtein",
          "Yana Weisblat",
          "Mohamed Khateb",
          "Gilad Kenan",
          "Irina Tsirkin",
          "Galina Fayn",
          "Semion Geller",
          "Shahar Shelly"
        ]
      }
    ]
  },
  {
    "slug": "brain-computer-interfaces",
    "title": "Language models and brain–computer interfaces",
    "summary": "How much of a message comes from the person using a brain–computer interface, and how much comes from its language model?",
    "intro": "A person using a brain–computer interface may select letters one at a time. A language model can speed up spelling by suggesting the rest of a word. If several words fit the letters so far, a fluent completion leaves an important question open.",
    "question": "What evidence would justify attributing a suggested word to the person who is spelling it?",
    "findings": [
      "The eleven studies in our systematic review used language models for tasks including text completion and correction. Some reported keystroke savings. None enrolled people with motor impairments.",
      "In a separate study of 271 participants across 18 P300 speller cohorts, higher calibration scores tracked better spelling accuracy within each cohort. The same score could imply different accuracy in a new cohort. A decoder’s confidence therefore needs checking in the setting where someone will rely on it.",
      "In a preprint, we reanalyzed 3,373 archived letter selections from 47 people with ALS. Adjusting the language model’s influence for each selection did not reliably beat a tuned fixed weight. The analysis tested which letter the system selected. Whether a completed message expresses what someone wants to say is a further question.",
      "I want to test a design in which the model suggests a word and the user can confirm it through the interface. When the signal is ambiguous, the system would leave the word open or ask again."
    ],
    "role": "First author of the systematic review, calibration study and neural–language fusion preprint.",
    "papers": [
      {
        "title": "Large language models integrated into brain–computer interfaces for communication and control: a systematic review",
        "doi": "10.1088/2057-1976/ae737b",
        "journal": "Biomedical Physics & Engineering Express",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Mahmud Omar",
          "Yiftach Barash",
          "Girish N. Nadkarni",
          "Eyal Klang"
        ]
      },
      {
        "title": "The calibration-to-accuracy mapping in P300 spellers does not transport across cohorts and was not restored by tested alignment or local recalibration",
        "doi": "10.1088/1741-2552/aeb62c",
        "journal": "Journal of Neural Engineering",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Yosef Adiniaev",
          "Tom Liba",
          "Yiftach Barash",
          "Eyal Klang",
          "Oved Daniel"
        ]
      },
      {
        "title": "Limits of Trial-Adaptive Neural–Language Fusion Across Large Language Models in P300 Brain–Computer Interfaces",
        "doi": "10.64898/2026.08.30.26361777",
        "journal": "medRxiv (preprint)",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Mahmud Omar",
          "Eric Jia",
          "Yosef Adiniaev",
          "Oved Daniel",
          "Jonathan Kruskal",
          "Muneeb Ahmed",
          "Olga Brook",
          "Eyal Klang",
          "Yiftach Barash"
        ]
      }
    ],
    "extraLink": {
      "label": "PubMed record (PMID 42202831)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/42202831/"
    }
  },
  {
    "slug": "neurocritical-care",
    "title": "Neurocritical care and consciousness",
    "summary": "What repeated exams and EEG can tell us about command-following after acute brain injury.",
    "intro": "After acute brain injury, a patient may respond to a command on one exam and give no visible response on the next. Families want to know what the patient can understand. Motor responses give us one way to investigate that question.",
    "question": "How stable is the return of command-following, and how often does an EEG analysis detect a response when no command was given?",
    "findings": [
      "The retrospective study used MIMIC-IV records from 13,900 patients with acute brain injury and repeated motor examinations. It analyzed recovery while accounting for competing events, measured repeated changes in command-following, and examined concurrent sedation. The principal findings were checked in the multicenter eICU database.",
      "Among patients who recovered command-following, the first observation was transient in 22.2%, and 62.4% crossed the threshold repeatedly. The external cohort showed similar patterns. The findings support interpreting the timing and stability of examinations in context. Because this is observational research, associations with sedation do not establish a causal effect.",
      "In a separate preprint, we applied published EEG analyses to recordings made without study commands. One spectral method flagged roughly 23% of patients in the replication cohort. Accounting for correlations within each command brought that rate to 0.8%. This control measures how readily the analysis can mistake background activity for a response. Its sensitivity in patients with covert awareness remains an open question."
    ],
    "role": "First author of the cohort study and the EEG preprint. I led the cohort analysis and designed the EEG negative controls.",
    "papers": [
      {
        "title": "The Unsteady Return of Bedside Motor Command-Following After Acute Brain Injury",
        "doi": "10.1007/s12028-026-02624-x",
        "journal": "Neurocritical Care",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Yosef Adiniaev",
          "Mahmud Omar",
          "Yiftach Barash",
          "Eyal Klang",
          "Oved Daniel"
        ]
      },
      {
        "title": "False-Positive Calls of Reimplemented Published Analyses for Covert Command-Following on Electroencephalograms Recorded Without Study Commands",
        "doi": "10.64898/2026.11.03.26367200",
        "journal": "medRxiv (preprint)",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Yosef Adiniaev",
          "Yiftach Barash",
          "Eyal Klang",
          "Oved Daniel"
        ]
      }
    ],
    "extraLink": {
      "label": "Institutional publication record at Mount Sinai",
      "url": "https://scholars.mssm.edu/en/publications/the-unsteady-return-of-bedside-motor-command-following-after-acut/"
    }
  }
];
