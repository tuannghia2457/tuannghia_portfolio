// UTS 43030 Professional Practice in Computing, Assessment 3 portfolio.
// Facts mirror the submitted report (43030_A3_26227165); Appendix codes (A1–A16) point into it.
export const learningPlan = {
  pathway: [
    { label: 'Next step', role: 'AI Research Intern, TAO Multi-Modal Model Development', org: 'NVIDIA' },
    { label: 'Long term', role: 'Senior AI/ML Engineer, OCR and document AI', org: 'Topicus Vietnam' },
  ],
  goals: [
    {
      id: 'ethics', number: '01', title: 'Ethics and Indigenous communities',
      why: 'Computer vision captures images of people and places, so ethical failure is a practical risk in both target roles.',
      sfia: ['1', '2'],
      evidence: [
        { text: 'University of Helsinki, Ethics of AI (2 ECTS)', date: '4 Nov 2026', ref: 'A1' },
        { text: 'Privacy and consent decisions in Innate', to: '/projects/innate' },
        { text: 'Community-focused design in AquaGuard: OISP 2025 First Prize, EPICS 8', to: '/projects/aquaguard', ref: 'A13, A14' },
      ],
      gap: 'Indigenous learning was limited to one short conversation at a talk session. The UTS module moves to 2027.',
    },
    {
      id: 'security', number: '02', title: 'Cybersecurity',
      why: 'Topicus handles sensitive financial data through APIs and the cloud; my skills audit rated cybersecurity at SFIA Level 1.',
      sfia: ['1', '2'],
      evidence: [
        { text: 'Cisco Networking Academy, Introduction to Cybersecurity', date: '20 Oct 2026', ref: 'A2' },
        { text: 'Innate, AI behavioural security: MoMo Tech Contest 2026, Student Track, Second Prize', date: '15 Dec 2026', to: '/projects/innate', ref: 'A11' },
      ],
    },
    {
      id: 'tools', number: '03', title: 'Software development tools',
      why: 'Research code is only useful when others can run it: both roles ask for collaboration and production pipelines.',
      sfia: ['3', '3'],
      evidence: [
        { text: 'Boot.dev: Learn Git, Learn Linux', date: '24–26 Jul 2026', ref: 'A5–A6' },
        { text: 'Boot.dev: Python, OOP in Python, Functional Programming in Python', date: '23 Jul – 20 Aug 2026', ref: 'A7–A9' },
        { text: 'Movago, deployed: K-Tech College 2026 Hackathon First Place', href: 'https://movago.odylytics.com', ref: 'A12' },
        { text: 'Innate, deployed', href: 'https://innate.odylytics.com' },
        { text: 'Shared Linux and Git workflow as a Computer Vision Intern at VNX', to: '/experience' },
      ],
      gap: 'Docker and CI were learned in practice; a standalone Docker + GitHub Actions repository moves to 2027.',
    },
    {
      id: 'research', number: '04', title: 'AI research and evaluation',
      why: 'The NVIDIA role asks for experiments, benchmarking and technical documentation.',
      sfia: ['2', '3'],
      evidence: [
        { text: 'Pothole surface reconstruction paper (IMACS lab, HCMUT): literature review and method design', to: '/experience#ivs-pothole-milestone' },
        { text: 'CTMIA 2026 presentation certificate', date: '13–14 Aug 2026', to: '/research', ref: 'A4' },
      ],
    },
    {
      id: 'pytorch', number: '05', title: 'PyTorch for computer vision',
      why: 'PyTorch, CNNs, transformers and segmentation appear directly in the NVIDIA requirements.',
      sfia: ['2', '3'],
      evidence: [
        { text: 'DeepLearning.AI, PyTorch for Deep Learning (3 courses)', date: '29 Oct 2026', ref: 'A3' },
        { text: 'Microsoft and LinkedIn, Azure AI Essentials Professional Certificate', date: '1 Sep 2026', to: '/education#certificates', ref: 'A10' },
        { text: 'Monotonic neural network in PyTorch for the pothole paper; GNSS-denied UAV localisation', to: '/research' },
      ],
      gap: 'The CNN vs Vision Transformer benchmark moves to 2027.',
    },
  ],
  nextGoals: [
    { by: 'Mar 2027', goal: 'Complete the UTS Indigenous cultural awareness module and apply the CARE principles in a data-governance review of one CV project.' },
    { by: 'Apr 2027', goal: 'Containerise a CV model with Docker, serve it through a REST API, and test it with GitHub Actions in a public repository.' },
    { by: 'Jun 2027', goal: 'Benchmark a CNN against a Vision Transformer in PyTorch on a public dataset, with a results table and write-up.' },
    { by: 'Sep 2027', goal: 'Submit the pothole reconstruction work, or a follow-up, to a peer-reviewed venue.' },
    { by: 'From Jan 2027', goal: 'Keep a weekly learning log (hours, activity, goal) and update this page monthly.' },
  ],
}
