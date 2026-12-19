// UTS 43030 Professional Practice in Computing, Assessment 3 portfolio (/43030).
// Facts mirror the A1 plan and the A3 report (43030_A3_26227165); Appendix codes (A1–A16) point into the report.
const pdf = path => `/images/competitions-certifications/${path}`

export const learningPlan = {
  session: 'University of Technology Sydney (offshore, HCMUT), September 2026 session',
  intro: 'Tran Tuan Nghia. This page collects the evidence for the five goals in my Professional Learning Plan (Assessment 1), aimed at an AI Research Intern role at NVIDIA next and a Senior AI/ML Engineer role at Topicus Vietnam in the long term. Goals 1 to 3 are required by the subject; goals 4 and 5 came from my skills audit.',
  whyHere: 'The subject lets students build the portfolio with any tool. I use my own website because Instructure is retiring Portfolium at the end of December 2026, and my UTS Portfolium login opens another person’s profile (reported to UTS, not yet resolved).',
  stats: [
    { value: '5', label: 'Learning goals' },
    { value: '180', label: 'Planned hours (A1)' },
    { value: '9', label: 'Course certificates' },
    { value: '4', label: 'Competition prizes' },
  ],
  pathway: [
    { label: 'Next step', role: 'AI Research Intern, TAO Multi-Modal Model Development', org: 'NVIDIA' },
    { label: 'Long term', role: 'Senior AI/ML Engineer, OCR and document AI', org: 'Topicus Vietnam' },
  ],
  goals: [
    {
      id: 'goal-1', title: 'Ethics and Indigenous communities', kind: 'Required', hours: 45, sfia: ['1', '2'],
      planned: 'Complete the UTS ethics and Indigenous cultural awareness modules and the University of Helsinki Ethics of AI course, then apply the principles to real computer vision scenarios through written reflection.',
      did: [
        'Completed the University of Helsinki Ethics of AI course (2 ECTS) on fairness, transparency, accountability and privacy.',
        'Applied it in Innate: decided which behavioural signals are necessary, how long to keep them, and how to explain a fraud flag to the user.',
        'Designed AquaGuard (flood response) around the community it serves; the project won First Prize at the HCMUT OISP Presentation Contest 2025 and a Certificate of Achievement at EPICS 8.',
        'Studied the CARE principles for Indigenous data governance and had a short conversation with an Indigenous Australian at a talk session.',
      ],
      evidence: [
        { text: 'University of Helsinki, Ethics of AI (2 ECTS)', date: '4 Nov 2026', ref: 'A1' },
        { text: 'Innate project page', to: '/projects/innate' },
        { text: 'AquaGuard project page', to: '/projects/aquaguard' },
        { text: 'EPICS 8 Certificate of Achievement (PDF)', href: pdf('EPICS8/HCMUT%20-%20AquaGuard_Nghia.pdf'), ref: 'A13' },
        { text: 'OISP Presentation Contest 2025 First Prize (PDF)', href: pdf('OPC25/First%20Prize_AquaGuardian.pdf'), ref: 'A14' },
      ],
      gap: 'Indigenous learning was limited to one conversation, and I did not complete the UTS modules. The UTS module and a CARE review of one of my projects are 2027 goal 1.',
    },
    {
      id: 'goal-2', title: 'Cybersecurity', kind: 'Required', hours: 45, sfia: ['1', '2'],
      planned: 'Complete the UTS Cybersecurity module and Cisco Introduction to Cybersecurity, and practise finding common vulnerabilities in software and AI applications.',
      did: [
        'Completed Cisco Networking Academy Introduction to Cybersecurity: threats, attacks and organisational defence.',
        'As Tech Lead at Odylytics, led Innate, an AI behavioural-analytics and fraud-detection solution that applies these concepts to user behaviour data.',
        'Innate won Second Prize in the Student Track of the MoMo Tech Contest 2026.',
      ],
      evidence: [
        { text: 'Cisco Networking Academy, Introduction to Cybersecurity', date: '20 Oct 2026', ref: 'A2' },
        { text: 'Innate, live product', href: 'https://innate.odylytics.com' },
        { text: 'MoMo Tech Contest 2026, Student Track, Second Prize (PDF)', date: '15 Dec 2026', href: pdf('MoMo26/TD26-6NVNM4-2.pdf'), ref: 'A11' },
        { text: 'Innate project page', to: '/projects/innate' },
      ],
      gap: 'I did not complete the UTS module or a formal security review process, so I place myself at SFIA Level 2, not higher.',
    },
    {
      id: 'goal-3', title: 'Software development tools', kind: 'Required', hours: 45, sfia: ['3', '3'],
      planned: 'Complete the UTS Software Development Tools module, study Docker and GitHub Actions, and add automated tests and a basic CI/CD pipeline to a computer vision project.',
      did: [
        'Completed five Boot.dev courses: Learn Git, Learn Linux, Introduction to Python, Object Oriented Programming in Python and Functional Programming in Python.',
        'At VNX (robotics startup, IVS) set up and shared my own Linux, ROS and Gazebo environment and kept work reproducible for other engineers through Git.',
        'Deployed Movago and Innate as live products under hackathon deadlines; Movago won First Place at the K-Tech College 2026 Hackathon.',
      ],
      evidence: [
        { text: 'Boot.dev: Learn Git, Learn Linux', date: '24–26 Jul 2026', ref: 'A5–A6' },
        { text: 'Boot.dev: Python, OOP in Python, Functional Programming in Python', date: '23 Jul – 20 Aug 2026', ref: 'A7–A9' },
        { text: 'Movago, live product', href: 'https://movago.odylytics.com' },
        { text: 'K-Tech College 2026 Hackathon, First Place (PDF)', date: '26 Nov 2026', href: pdf('KTech26/KTech-Hackathon26_1st-Prize_Certificate.pdf'), ref: 'A12' },
        { text: 'Movago project page', to: '/projects/movago' },
        { text: 'Innate, live product', href: 'https://innate.odylytics.com' },
        { text: 'VNX / IVS experience', to: '/experience' },
        { text: 'GitHub profile', href: 'https://github.com/tuannghia2457' },
      ],
      gap: 'Docker and CI were learned in practice, not as a project of their own. A public repository with a Dockerfile, a REST API and a GitHub Actions test pipeline is 2027 goal 2.',
    },
    {
      id: 'goal-4', title: 'AI research and experimental evaluation', kind: 'From skills audit', hours: 20, sfia: ['2', '3'],
      planned: 'Study research methodology and computer vision papers from IEEE Xplore and CVF, and produce a structured literature review and research report.',
      did: [
        'At the IMACS lab (HCMUT, Prof. Phan Thanh An) turned the VNX pothole task into the paper Geometry-Informed Reconstruction of Pothole Surfaces via a Depth Function and Monotonic Neural Networks (RGB images with sparse 2D LiDAR).',
        'Reviewed prior work on surface reconstruction and depth estimation, chose baselines and justified the method: this replaced the standalone literature review in my plan.',
        'Presented the work at CTMIA 2026.',
      ],
      evidence: [
        { text: 'Pothole reconstruction milestone', to: '/experience#ivs-pothole-milestone' },
        { text: 'Research page', to: '/research' },
        { text: 'CTMIA 2026 presentation certificate', date: '13–14 Aug 2026', ref: 'A4' },
      ],
    },
    {
      id: 'goal-5', title: 'PyTorch and deep learning for computer vision', kind: 'From skills audit', hours: 25, sfia: ['2', '3'],
      planned: 'Study CS231n and advanced PyTorch, then run classification and segmentation experiments comparing architectures.',
      did: [
        'Completed the DeepLearning.AI PyTorch for Deep Learning Professional Certificate (3 courses).',
        'Implemented the monotonic neural network for the pothole paper in PyTorch, my main hands-on PyTorch work.',
        'Worked on GNSS-denied UAV localisation at VNX: canopy segmentation, Voronoi structures and geometric matching.',
        'Completed the Microsoft Azure AI Essentials Professional Certificate.',
      ],
      evidence: [
        { text: 'DeepLearning.AI, PyTorch for Deep Learning (3 courses)', date: '29 Oct 2026', ref: 'A3' },
        { text: 'Microsoft and LinkedIn, Azure AI Essentials', date: '1 Sep 2026', to: '/education#certificates', ref: 'A10' },
        { text: 'GNSS-denied UAV localisation', to: '/research/gnss-denied-uav-localization' },
      ],
      gap: 'The CNN vs Vision Transformer benchmark was not done. It is 2027 goal 3, with CS231n as the study guide.',
    },
  ],
  recognition: [
    { result: 'Second Prize, Student Track', event: 'MoMo Tech Contest 2026', project: 'Innate', date: '15 Dec 2026', ref: 'A11', href: pdf('MoMo26/TD26-6NVNM4-2.pdf') },
    { result: 'First Place, AI for Business Innovation', event: 'K-Tech College 2026 Hackathon', project: 'Movago', date: '26 Nov 2026', ref: 'A12', href: pdf('KTech26/KTech-Hackathon26_1st-Prize_Certificate.pdf') },
    { result: 'Second Prize, University Category', event: 'Bach Khoa Innovation 2026', project: 'AquaGuard', date: '26 Oct 2026', ref: 'A16' },
    { result: 'Certificate of Achievement', event: 'EPICS 8, ASU and Dow Vietnam', project: 'AquaGuard', date: '8 May 2026', ref: 'A13', href: pdf('EPICS8/HCMUT%20-%20AquaGuard_Nghia.pdf') },
    { result: 'First Prize', event: 'HCMUT OISP Presentation Contest 2025', project: 'AquaGuardian', date: '2025', ref: 'A14', href: pdf('OPC25/First%20Prize_AquaGuardian.pdf') },
    { result: 'Dean’s List 2026', event: 'UTS Faculty of Engineering and IT', project: 'Academic', date: '2026', ref: 'A15', href: pdf('UTS/26227165_TuanNghiaTran_DeanList.pdf') },
  ],
  nextGoals: [
    { by: 'Mar 2027', goal: 'Complete the UTS Indigenous cultural awareness module and apply the CARE principles in a data-governance review of one CV project.' },
    { by: 'Apr 2027', goal: 'Containerise a CV model with Docker, serve it through a REST API, and test it with GitHub Actions in a public repository.' },
    { by: 'Jun 2027', goal: 'Benchmark a CNN against a Vision Transformer in PyTorch on a public dataset, with a results table and write-up.' },
    { by: 'Sep 2027', goal: 'Submit the pothole reconstruction work, or a follow-up, to a peer-reviewed venue.' },
    { by: 'From Jan 2027', goal: 'Keep a weekly learning log (hours, activity, goal) and update this page monthly.' },
  ],
  profiles: [
    ['GitHub', 'https://github.com/tuannghia2457'],
    ['LinkedIn', 'https://www.linkedin.com/in/tuannghia2457/'],
    ['Website', 'https://tuannghia.odylytics.com'],
  ],
  aiUse: 'This page was built with Claude (Anthropic) as a coding assistant, and Claude helped edit the wording of my report. The goals, courses, projects, results and reflections are my own; I checked every fact here against my certificates and project records.',
}
