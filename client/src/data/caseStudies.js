export const caseStudies = [
  {
    id: "bastion",
    title: "Bastion",
    challenge:
      "Developers running language models locally need a way to screen risky prompts and understand why a request was flagged.",
    flow: [
      "Incoming prompt",
      "Rules and DistilBERT",
      "FastAPI decision",
      "Streamlit review",
    ],
    contribution:
      "I built the review dashboard so developers could inspect flagged prompts and examine the screening system’s decisions.",
    result: "The project placed third at TechSavishkar 4.0.",
    repo: "https://github.com/dullamanojreddy/bastion",
  },
  {
    id: "nyayai",
    title: "NyayAI",
    challenge:
      "A courtroom simulation needs to make each side’s reasoning easy to review and preserve the exchange for later reference.",
    flow: [
      "Case intake",
      "Express and Gemini",
      "Arguments and analysis",
      "PDF report",
    ],
    contribution:
      "I built a full-stack workflow that turns a case description into a structured courtroom exchange, with a React interface for reviewing the arguments.",
    result:
      "Users can review both sides of a simulated case and export the analysis as a PDF.",
    repo: "https://github.com/dullamanojreddy/NyayAI-AI-Courtroom-Simulator",
  },
  {
    id: "medireminder",
    title: "MediReminder",
    challenge:
      "Medication reminders must follow a patient’s local schedule, and a caregiver needs to see what happened after a reminder was sent.",
    flow: [
      "Local medication schedule",
      "UTC reminder scheduling",
      "WhatsApp reply",
      "Caregiver history",
    ],
    contribution:
      "I preserved each patient’s local schedule while storing reminders in UTC. I also connected WhatsApp replies to the medication history shown in the caregiver dashboard.",
    result: "Caregivers can review replies and track when a refill is due.",
    repo: "https://github.com/dullamanojreddy/medireminder",
  },
  {
    id: "clarifeye",
    title: "ClarifEye",
    challenge:
      "A retinal-image research prototype needs a consistent dataset and a way to inspect which parts of an image influenced a model’s prediction.",
    flow: [
      "Cleaned retinal images",
      "Trained classifier",
      "FastAPI inference",
      "React prediction and heatmap",
    ],
    contribution:
      "I led the machine learning work. I cleaned the retinal image dataset, trained the classifier, and integrated the model into the application through FastAPI.",
    result:
      "The research prototype displays a classification alongside a heatmap highlighting the image regions that influenced the prediction.",
  },
];
