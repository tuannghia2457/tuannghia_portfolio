export const ivsMilestone = {
    title: 'Pothole Surface Reconstruction',
    certificate: null,
    number: '02', summary: 'Reconstructing damaged road surfaces with camera imagery, sparse LiDAR, and geometry-informed learning.',
    contributions: ['Collaborated on research into reconstructing damaged road surfaces from geometry.', 'Combined RGB cameras, sparse 2D LiDAR, depth functions and monotonic neural networks.', 'Presented the research at Current Topics in Mathematics and Industrial Applications 2026.'],
    technical: 'Camera images and sparse range measurements are combined to recover the shape of the road surface. Depth functions and monotonic neural networks do the reconstruction, and the results feed into autonomous robot navigation.',
    technologies: ['RGB cameras', '2D LiDAR', 'Depth functions', 'Monotonic neural networks'],
    result: 'Presented at Current Topics in Mathematics and Industrial Applications 2026. The research supports autonomous robot navigation.', status: 'Applied research · Conference presentation',
}

export const projectDetails = {
  aquaguard: {
    number: '01', summary: 'A flood-response platform with real-time alerts, safety guidance and crowdsourced rescue coordination.',
    contributions: ['Co-founded AquaGuard and work on it as Product Manager.', 'Shaped the product around flood alerts, safety guidance and rescue coordination by the community.', 'Worked with the team on both the web and iOS apps.'],
    technical: 'AquaGuard is built for floods in Vietnam and runs on the web and on iOS. Both apps share the same alerts, safety information and community rescue coordination.',
    technologies: ['Web', 'iOS', 'Real-time alerts', 'Crowdsourced coordination'],
    result: '1st Place at Engineering Projects in Community Service Season 8 and at the OISP Presentation Contest 2025; First Runner-Up at Bach Khoa Innovation 2026. Also recognized at InnoStars and Leave A Nest.', status: 'Ongoing · Flood-response platform',
  },
  innate: {
    number: '04', summary: 'An AI cybersecurity solution that detects suspicious interaction patterns to make digital transactions safer.',
    contributions: ['Built Innate as Chief Technology Officer of the Odylytics team.', 'Presented the product on stage at MoMo Tech Contest 2026.'],
    technical: 'Innate treats how a person interacts as their signature. It uses AI to spot interaction patterns that look suspicious, so risky digital transactions can be caught.',
    technologies: ['AI', 'Behavioral analytics', 'Cybersecurity'],
    result: 'First Runner-Up at MoMo Tech Contest 2026.', status: 'Competition winner · AI cybersecurity',
  },
  movago: {
    number: '05', summary: 'An AI freight invoice verification platform for freight forwarders.',
    contributions: ['Built Movago as Chief Technology Officer of the Odylytics team.', 'Took the product from idea to a working platform during the KTC Business Hackathon 2026.'],
    technical: 'Movago extracts and standardises freight charges from PDF invoices and quotations, matches each line item against shipment records and approved rate cards, and flags discrepancies and duplicate invoices with traceable evidence so finance teams can decide payments faster.',
    technologies: ['AI document extraction', 'PDF parsing', 'Invoice matching', 'Duplicate detection'],
    result: '1st Place at the KTC Business Hackathon 2026 (K-College). The pilot target is a 30% cut in invoice processing time.', status: 'Hackathon winner · Logistics AI',
  },
  'virtualdouble-ant': {
    number: '03', summary: 'A focus companion that works as a virtual body double for neurodivergent people during deep work.',
    contributions: ['Worked as a Backend & AI Developer.', 'Worked on the body-doubling features for neurodivergent users.', 'Used MediaPipe and on-device AI so the experience adapts to the person using it.'],
    technical: 'The companion is designed around neurodivergent users doing deep work. It runs MediaPipe and on-device AI, has a backend behind it, and adapts to the user.',
    technologies: ['Backend systems', 'MediaPipe', 'On-device AI', 'Adaptive UX'],
    result: 'Finalist at the Accessibility Design Competition Hackathon 2026.', status: 'Hackathon finalist · Human-centered AI',
  },
}
export const projectOrder = Object.keys(projectDetails)
