/**
 * Single source of truth for everything that appears in more than one place.
 */

export const profile = {
  name: 'Saad Tahmid',
  role: 'Undergraduate Researcher, Computer Science & Engineering',
  affiliation: 'Bangladesh University of Engineering and Technology (BUET)',
  location: 'Dhaka, Bangladesh',
  email: 'saadtahmid1890@gmail.com',
}

export const links = {
  email: `mailto:${profile.email}`,
  github: 'https://github.com/saadtahmid',
  linkedin: 'https://www.linkedin.com/in/saad-t-048071276/',
  x: 'https://x.com/saadtahmid90',
  kaggle: 'https://www.kaggle.com/saadtahmid',
  credly: 'https://www.credly.com/users/saad-tahmid/badges/credly',
  scholar: 'https://scholar.google.com/citations?user=-POoPx0AAAAJ&hl=en',
}

export const publications = [
  {
    type: 'Findings',
    title:
      'One Framework to Diagnose Them All: A Stratified Benchmark for Bengali LLM Hallucination',
    authors: [
      'Asif Shahriyar Sushmit',
      'Shefayat E Shams Adib',
      'Abdullah Al Jubaer Gem',
      'Ahmed Shafin Ruhan',
      'MD. Nazmuddoha Ansary',
      'Biplab Kumar Sarkar',
      'Syed Rifat Raiyan',
      'Ajwad Abrar',
      'Abdullah Bin Hasan',
      'Adib Sakhawat',
      'M. Sakeef Hossain',
      'Ahmed Alfey Sani',
      'Arefin Mizan',
      'Sourab Chakma',
      'Quazi Adibur Rahman Adib',
      'Wassie Haque',
      'Sanjay Kumar Sen',
      'Saad Tahmid',
      'Mohammad Mamun Or Rashid',
    ],
    venue: 'Findings of the Association for Computational Linguistics: EACL 2027',
    year: '2027',
    note: 'Accepted to EACL 2027 Findings · arXiv:2611.26336.',
    abstract:
      'Introduces Alikbachan, a Bengali hallucination-detection benchmark stratified across a human-validated cultural-distance band, six task types, and a five-family, 32-mode hallucination taxonomy. Spanning a 2,516-item harvested set and a 5,000-item gold-labelled set, the study evaluates zero-shot LLM judges alongside 222 competition teams and shows how phase-1 leaderboards fail to predict generalisation.',
    resources: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.26336' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2611.26336' },
      { label: 'Project page', href: 'https://alikbachan.github.io' },
    ],
  },
  {
    type: 'Poster',
    title:
      'Benchmarking Classical Machine Learning vs. Deep Learning for IoT Intrusion Detection: A Cross-Dataset Study',
    // TODO: add co-author names — the award certificate lists Saad Tahmid only.
    authors: ['Saad Tahmid'],
    venue:
      '12th International Conference on Next-generation Computing, Communication, Systems and Security (NSysS 2025)',
    year: '2025',
    note: 'Sylhet, Bangladesh, 18–20 December 2025. Champion Student Poster Award.',
    abstract:
      'A cross-dataset comparison of classical machine learning and deep learning intrusion detectors for IoT network traffic, measuring how far reported accuracy transfers when models are trained on one benchmark and evaluated on another.',
    resources: [
      {
        label: 'Poster',
        href: 'https://drive.google.com/file/d/1eqqHfwujys7hJll012ZP0mqPWLI3Jrxw/view?usp=drive_link',
      },
    ],
  },
  {
    type: 'Preprint',
    title:
      'Qwen2.5-32B: Leveraging Self-Consistent Tool-Integrated Reasoning for Bengali Mathematical Olympiad Problem Solving',
    authors: ['Saad Tahmid', 'Sourav Sarker'],
    venue: 'arXiv preprint arXiv:2411.05934 [cs.AI]',
    year: '2024',
    note: 'Submitted to DL Sprint 3.0, BUET CSE Fest 2024.',
    abstract:
      'A pipeline for solving Bengali-language mathematical olympiad problems built on the Qwen 2.5 family, combining prompt engineering, quantization, and tool-integrated reasoning for multi-step calculation. Ablations across fine-tuned Mistral variants, translation strategies, and retrieval augmentation informed the final configuration.',
    resources: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2411.05934' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2411.05934' },
    ],
  },
]

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
