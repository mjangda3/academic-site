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
    id: "smart-transition",
    number: "03",
    title: "SmartTransition",
    tagline: "Real-Time Prediction of Safe ICU Discharge",
    lab: "AIMS Lab at ISMMS",
    tags: ["Deep Learning", "Critical Care", "First Author"],
    status: "Manuscript in Preparation",
    problem:
      "Premature ICU discharge drives 4-14% readmission rates with up to 10-fold mortality increase, while delayed discharge contributes to ICU-acquired weakness and capacity strain. Discharge decisions remain largely subjective.",
    approach:
      "Trained a causal transformer on 18,244 Mount Sinai ICU admissions to predict discharge readiness every hour using 57 features and 14 stability criteria. Externally validated on 73,181 MIMIC-IV admissions. Tested three ways to handle distribution shift across hospitals. Site-specific normalization worked best and doesn\u2019t need any labeled data from the new site.",
    metrics: [
      { label: "AUROC", value: "0.898" },
      { label: "External", value: "0.827" },
      { label: "Patients", value: "91,425" },
    ],
    techStack: ["Python", "PyTorch", "MIMIC-IV", "Mount Sinai EHR", "Causal Transformer"],
    diagram: ["EHR Stream", "Causal Tx", "Hourly Pred", "Discharge"],
    linkedPublicationIds: [],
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
];
