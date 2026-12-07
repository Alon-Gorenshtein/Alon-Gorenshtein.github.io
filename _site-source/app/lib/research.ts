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
      "Sometimes the uncertainty is about whose record the system is reading. In a simulated chart task, we changed identifying details and allowed the AI to withhold a write. The agents usually copied the diagnosis into the chart anyway. Scoring only the diagnosis code would miss the error.",
      "One way to prevent an unsupported action is to give a separate rule the power to block it. In our review of 21 clinical systems combining language models with explicit rules, nine enforced at least one hard constraint. None had tested the system prospectively in a way that affected care. The BCI studies take up the same design question for commands decoded from brain signals.",
      "I built a 20-bed virtual neuro-ICU to study what happens over a shift. A team may handle an isolated question well and still miss a change when two patients need attention at once. Before comparing AI teams, I plan to check the simulator against ICU stays held out of development, with neurointensivists reviewing the clinical course."
    ],
    "role": "I contributed to clinical implementation and data collection for SHAKED. I co-authored the correspondence and the studies of patient identity and neurological reasoning, and led the randomized EMG reporting trial. I was first author of the review of systems that combine language models with explicit rules.",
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
      },
      {
        "title": "Clinical agents fail silently on patient identity",
        "doi": "10.1016/j.ijmedinf.2026.106514",
        "journal": "International Journal of Medical Informatics",
        "year": "2026",
        "authors": [
          "Eyal Klang",
          "Benjamin S Glicksberg",
          "Alon Gorenshtein",
          "Nicholas Gavin",
          "Robert Freeman",
          "Lisa Stump",
          "Alexander W Charney",
          "Daniel Shu Wei Ting",
          "Mahmud Omar",
          "Girish N Nadkarni"
        ]
      },
      {
        "title": "Neuro-symbolic LLM integration in clinical medicine: a systematic review and taxonomy",
        "doi": "10.1038/s41746-026-03364-0",
        "journal": "npj Digital Medicine",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Mahmud Omar",
          "Yiftach Barash",
          "Girish N. Nadkarni",
          "Eyal Klang"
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
      "What does an initially silent muscle tell us about recovery? In a collaborative study, we followed patients with severe Parsonage–Turner syndrome and patients with traumatic brachial plexus injury. Among muscles with no initial motor unit activation in Parsonage–Turner syndrome, 86% later showed spontaneous reinnervation. The cause of the injury matters when interpreting an early EMG.",
      "The INSPIRE publication in Clinical Neurophysiology describes an agent-guided framework for interpreting and reporting nerve conduction studies and electromyography (EMG). It provides the system background for the subsequent clinical evaluation.",
      "A randomized trial in the Journal of Neurology enrolled 200 patients and compared physician-only reporting with physician–AI reporting. The combined approach did not significantly improve report quality. Physician feedback also identified problems with efficiency, ease of use, and workload reduction. These results make workflow integration and usability important research questions alongside the quality of generated text."
    ],
    "role": "I co-authored the reinnervation study and was first author of the INSPIRE development study and randomized reporting trial.",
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
      },
      {
        "title": "Severe Parsonage-Turner Syndrome and Surgically Managed Traumatic Brachial Plexopathy: Motor-Unit Reinnervation and Functional Recovery",
        "doi": "10.1212/wnl.0000000000218501",
        "journal": "Neurology",
        "year": "2026",
        "authors": [
          "Christopher J Klein",
          "Shahar Shelly",
          "Benjamin Howe",
          "James B Meiling",
          "Alon Gorenshtein",
          "Anthony J Windebank",
          "Divyanshu Dubey",
          "Kamal Shouman",
          "Nathan P Staff",
          "Igal Mirman",
          "Andrea J Boon",
          "Marcus V Pinto",
          "Eric J Sorenson",
          "Nicolas N Madigan",
          "Jennifer M Martinez-Thompson",
          "Teerin Liewluck",
          "Ruple S Laughlin",
          "Margherita Milone",
          "Michelle F Loosbrock",
          "William J Litchy",
          "Allen T Bishop",
          "Alexander Y Shin",
          "Robert J Spinner"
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
      "We also studied what happens when a decoded selection triggers an action. In an offline preprint using 1,065 episodes from 47 people with ALS, telling an AI agent the decoder’s confidence did not reduce incorrect executions below a fixed rule when both acted equally often. A model can appear safer simply because it acts less often. We therefore measured both how often it acted and how often those actions were wrong.",
      "I want to test a design in which the model suggests a word and the user can confirm it through the interface. When the signal is ambiguous, the system would leave the word open or ask again."
    ],
    "role": "I was first author of the review, the calibration study and both preprints on the use of language models with P300 spellers.",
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
      },
      {
        "title": "AI agents at the brain-computer interface: separating inference from control",
        "doi": "10.64898/2026.09.13.26362955",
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
      "Sometimes a response cannot be assessed at all. An intubated patient cannot complete the verbal part of the Glasgow Coma Scale. In our separate study of 14,230 ICU stays after acute brain injury, changing how the missing verbal response was scored changed the calculated severity of illness. A value entered by default can hide the fact that nobody could measure it.",
      "In a separate preprint, we applied published EEG analyses to recordings made without study commands. One spectral method flagged roughly 23% of patients in the replication cohort. Accounting for correlations within each command brought that rate to 0.8%. This control measures how readily the analysis can mistake background activity for a response. Its sensitivity in patients with covert awareness remains an open question.",
      "Families also ask what recovery is possible. In a cardiac-arrest preprint, 301 of 2,139 patients with predicted hospital mortality of at least 50% went home or to rehabilitation. The score estimates the risk of dying in hospital. Discharge destination answers a different question and gives only a partial picture of later function.",
      "The next study I want to do would pair repeated EEG recordings with bedside exams and ask whether EEG adds information about later recovery beyond what the exams already tell us."
    ],
    "role": "I was first author of the studies of serial motor exams and unassessable verbal exams, and of both preprints. I led the command-following analysis and designed the EEG negative controls.",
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
      },
      {
        "title": "Favourable discharge after cardiac arrest across APACHE IVa-predicted hospital mortality: a multicentre observational study",
        "doi": "10.64898/2026.09.13.26362943",
        "journal": "medRxiv (preprint)",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Amir Srour",
          "Yosef Adiniaev",
          "Yiftach Barash",
          "Eyal Klang",
          "Oved Daniel"
        ]
      },
      {
        "title": "Handling of the Non-Assessable Verbal Glasgow Coma Scale and Computed Illness Severity in Critically Ill Adults with Acute Brain Injury: A Retrospective Analysis",
        "doi": "10.1177/08850666261508745",
        "journal": "Journal of Intensive Care Medicine",
        "year": "2026",
        "authors": [
          "Alon Gorenshtein",
          "Yosef Adiniaev",
          "Mahmud Omar",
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
