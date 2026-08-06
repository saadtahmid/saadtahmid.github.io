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
