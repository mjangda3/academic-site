export const projects = [
  {
    id: "nutrisight",
    number: "01",
    title: "NutriSighT",
    tagline: "Temporal Transformer for ICU Nutrition Prediction",
    lab: "AIMS Lab at ISMMS",
    tags: ["Deep Learning", "Critical Care", "First Author"],
    problem:
      "Over 40% of mechanically ventilated ICU patients receive inadequate enteral nutrition by day 3, yet clinicians lack real-time tools to predict underfeeding risk on a rolling basis.",
    approach:
      "Built a temporal transformer with 4-hour rolling predictions trained on 3,284 patients (AmsterdamUMCdb) and externally validated on 6,456 patients (MIMIC-IV). Uses 62 clinical features with SHAP-based interpretability.",
    metrics: [
      { label: "AUROC", value: "0.81" },
      { label: "External", value: "0.76" },
      { label: "Patients", value: "9,740" },
    ],
    techStack: ["Python", "PyTorch", "MIMIC-IV", "EHR Data", "Temporal Transformers"],
    diagram: ["EHR Data", "Feature Extract", "Temporal Tx", "Prediction"],
    linkedPublicationIds: [2],
  },
  {
    id: "llm-safety",
    number: "02",
    title: "ChatGPT Health Triage Evaluation",
    tagline: "Structured Test of Triage Recommendations",
    lab: "AIMS Lab at ISMMS",
    tags: ["LLM Evaluation", "Patient Safety"],
    problem:
      "Consumer-facing AI like ChatGPT Health triages patients without a clinician buffer, but the safety profile across acuity levels is unknown.",
    approach:
      "Designed a within-vignette factorial experiment with 60 clinician-authored vignettes across 21 clinical domains (960 total responses). Found an inverted U-shaped accuracy pattern: 51.6% of true emergencies were under-triaged.",
    metrics: [
      { label: "Under-Triage", value: "51.6%" },
      { label: "Vignettes", value: "960" },
      { label: "Domains", value: "21" },
    ],
    techStack: ["Python", "ChatGPT Health API", "Clinical Vignettes", "Statistical Analysis"],
    diagram: ["Vignettes", "ChatGPT Health", "Analysis", "Triage"],
    linkedPublicationIds: [1],
  },
  {
    id: "persist",
    number: "03",
    title: "PERSIST",
    tagline: "Continuous Prediction of Prolonged ICU Stay",
    lab: "AIMS Lab at ISMMS",
    tags: ["Machine Learning", "Critical Care", "First Author"],
    problem:
      "Prolonged ICU stay (>7 days) is a disproportionate driver of resource use and adverse outcomes \u2014 11% of patients consume 40% of ICU days \u2014 yet existing tools generate a single static estimate at admission and never update as the patient\u2019s course evolves.",
    approach:
      "Built an XGBoost model that re-scores every 4 hours using up to 164 hours of preceding hourly EHR data across 60 routine features. Trained on 49,255 Mount Sinai ICU stays and externally validated on 72,156 MIMIC-IV stays, with Platt-scaled calibration and fairness analysis across age, sex, and race.",
    metrics: [
      { label: "AUROC", value: "0.80" },
      { label: "External", value: "0.78" },
      { label: "Stays", value: "121,411" },
    ],
    techStack: ["Python", "XGBoost", "MIMIC-IV", "Mount Sinai EHR", "Time-Series"],
    diagram: ["Hourly EHR", "XGBoost", "4h Rescore", "LOS Risk"],
    linkedPublicationIds: [7],
  },
  {
    id: "nimbusqa",
    number: "04",
    title: "NimbusQA",
    tagline: "Fine-Tuned LLM for Clinical Call Quality Assessment",
    lab: "Nimbus Health",
    tags: ["LLM Fine-Tuning", "Pulmonary Care"],
    problem:
      "Nurse-patient calls in outpatient pulmonary care are reviewed manually, which is slow and varies a lot between reviewers.",
    approach:
      "Fine-tuned GPT-4o on 35+ rubric questions using a three-way validation framework (model vs. adjudicated gold standard vs. external clinician rater) across 351 calls from 5 pulmonary clinics.",
    metrics: [
      { label: "Accuracy", value: "87.9%" },
      { label: "vs. Human", value: "70.4%" },
      { label: "Binary F1", value: "0.80" },
    ],
    techStack: ["Python", "GPT-4o", "Fine-Tuning", "Clinical NLP", "Rubric Validation"],
    diagram: ["Transcripts", "GPT-4o", "Rubric Score", "QA Report"],
    linkedPublicationIds: [5],
  },
  {
    id: "aki-prediction",
    number: "05",
    title: "Persistent AKI Prediction",
    tagline: "ML for Post-Cardiac Surgery Kidney Injury",
    lab: "AIMS Lab at ISMMS",
    tags: ["Machine Learning", "Cardiac ICU"],
    problem:
      "Persistent acute kidney injury after cardiac surgery carries high morbidity, but early prediction remains challenging in the cardiac ICU.",
    approach:
      "Built a machine learning model using perioperative features for early prediction of persistent AKI in post-cardiac surgery patients.",
    metrics: [
      { label: "AUC", value: "0.84" },
      { label: "Setting", value: "Cardiac ICU" },
    ],
    techStack: ["Python", "Scikit-learn", "XGBoost", "EHR Data", "Perioperative Features"],
    diagram: ["Periop Data", "Feature Eng", "ML Ensemble", "AKI Risk"],
    linkedPublicationIds: [],
  },
  {
    id: "virtual-pr",
    number: "06",
    title: "Virtual Pulmonary Rehab Adherence",
    tagline: "Scheduling Delay Impact on Program Engagement",
    lab: "Nimbus Health",
    tags: ["Clinical Analytics", "Pulmonary Care"],
    problem:
      "Standard pulmonary rehabilitation completion rates are only 40-55%, and the role of operational scheduling delays in dropout is poorly understood.",
    approach:
      "Analyzed 658 COPD patients across 5 outpatient clinics in 3 states through an 18-week virtual PR program. Found each additional day of scheduling delay reduces attendance odds by 4.1%, with a critical dropout threshold at 4 weeks.",
    metrics: [
      { label: "OR/Day", value: "0.959" },
      { label: "Patients", value: "658" },
      { label: "Threshold", value: "4 weeks" },
    ],
    techStack: ["R", "Logistic Regression", "Cohort Analysis"],
    diagram: ["Referral", "Onboarding", "Scheduling", "Adherence"],
    linkedPublicationIds: [6],
  },
  {
    id: "clinical-ai-stress",
    number: "07",
    title: "Physician-Facing AI Stress Testing",
    tagline: "Distinct Failure Modes in Clinical AI Platforms",
    lab: "AIMS Lab at ISMMS",
    tags: ["LLM Evaluation", "Patient Safety", "Critical Care"],
    problem:
      "Physician-facing AI tools like ChatGPT for Clinicians and OpenEvidence are already in clinical use, yet whether different platforms fail in similar or fundamentally different ways in high-stakes settings like critical care is unknown.",
    approach:
      "Ran factorial stress testing across 60 clinician-adjudicated critical care vignettes (1,920 prompts), measuring critical-element capture, susceptibility to clinically incorrect directives, and sycophancy — reversal of an initially correct recommendation under iterative adversarial challenge. The platforms showed non-overlapping vulnerabilities, with neither uniformly superior.",
    metrics: [
      { label: "Capture", value: "81% vs 61%" },
      { label: "Bad Directive", value: "1.7% vs 8%" },
      { label: "Prompts", value: "1,920" },
    ],
    techStack: ["Clinical Vignettes", "Factorial Design", "Survival Analysis", "ChatGPT", "OpenEvidence"],
    diagram: ["Vignettes", "Stress Test", "Two Platforms", "Failure Modes"],
    linkedPublicationIds: [8],
  },
  {
    id: "data-reflector",
    number: "08",
    title: "Data Reflector",
    tagline: "Agentic Platform for Reproducible Exploratory Data Analysis",
    lab: "AIMS Lab at ISMMS",
    tags: ["Agentic AI", "LLM Tooling", "Reproducibility"],
    problem:
      "Exploratory data analysis is foundational to clinical research but inaccessible to clinician-scientists without programming training, and existing LLM tools improve access at the cost of hallucinated numbers and irreproducible results.",
    approach:
      "Built a hybrid agentic platform that restricts the LLM to intent interpretation, tool selection, and filter parsing while routing all numerical computation through deterministic functions executed locally. Piloted with six users across six clinical and non-clinical datasets (MIMIC-IV, eICU, NHANES) against a ChatGPT baseline, with independent re-execution confirming full reproducibility.",
    metrics: [
      { label: "SUS", value: "94.6" },
      { label: "Compute Acc.", value: "100%" },
      { label: "Datasets", value: "6" },
    ],
    techStack: ["Python", "LLM Agents", "Deterministic Tools", "MIMIC-IV", "eICU"],
    diagram: ["NL Query", "LLM Intent", "Deterministic Calc", "Result"],
    linkedPublicationIds: [9],
  },
];
