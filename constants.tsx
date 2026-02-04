
import { Publication, ResearchProject, FacultyMember, BlogPost } from './types';

export const PUBLICATIONS: Publication[] = [
  {
    id: 'PUB-2024-PO-01',
    title: 'Adaptive Microprocessor Knees: Longitudinal Study on Gait Symmetry',
    author: 'Dr. Elena Vance',
    year: 2024,
    category: 'Prosthetics',
    abstract: 'Investigating the efficacy of real-time sensor feedback in improving metabolic efficiency for transfemoral amputees.',
    link: '#'
  },
  {
    id: 'PUB-2024-NS-02',
    title: 'Neural Plasticity and Haptic Feedback in Upper Limb Bionics',
    author: 'Dr. Sarah Chen',
    year: 2024,
    category: 'Neural Science',
    abstract: 'A breakthrough in restoring sensory perception through direct peripheral nerve stimulation in myoelectric prostheses.',
    link: '#'
  }
];

export const FACULTY: FacultyMember[] = [
  {
    id: 'f1',
    name: 'Dr. Elena Vance',
    designation: 'Chief of Prosthetic Innovation',
    interests: ['Biomechanics', 'Myoelectric Control', 'Advanced Polymers'],
    bio: 'Pioneer in Osseointegration techniques. Her research focuses on the seamless integration of mechanical systems with biological tissue.',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71f1536780?auto=format&fit=crop&q=80&w=400',
    socials: {
      linkedin: 'https://linkedin.com',
      scholar: 'https://scholar.google.com',
      email: 'mailto:evance@fuhsiposa.edu'
    }
  },
  {
    id: 'f2',
    name: 'Prof. Marcus Thorne',
    designation: 'Director of Rehabilitation Robotics',
    interests: ['Exoskeletons', 'Gait Analysis', 'Soft Robotics'],
    bio: 'Leading authority on human-robot interaction for physical therapy. Formerly a senior fellow at the Zurich Rehabilitation Center.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    socials: {
      linkedin: 'https://linkedin.com',
      scholar: 'https://scholar.google.com',
      email: 'mailto:mthorne@fuhsiposa.edu'
    }
  },
  {
    id: 'f3',
    name: 'Dr. Sarah Chen',
    designation: 'Head of Neural Engineering',
    interests: ['Neuroplasticity', 'Brain-Machine Interfaces', 'Bio-Signal Processing'],
    bio: 'Renowned for her work in decoding neural intent for prosthetic control. Her lab focuses on sensory restoration in bionic limbs.',
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
    socials: {
      linkedin: 'https://linkedin.com',
      scholar: 'https://scholar.google.com',
      email: 'mailto:schen@fuhsiposa.edu'
    }
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Future of Osseointegration in Lower Limb Care',
    excerpt: 'How direct skeletal attachment is changing the lives of amputees worldwide.',
    content: 'Full content of the breakthrough in skeletal integration...',
    author: 'Dr. Elena Vance',
    date: 'Oct 15, 2024',
    category: 'Clinical Research',
    imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800',
    readTime: '6 min'
  },
  {
    id: 'b2',
    title: 'Decoding Neural Intent: A Deep Dive into BCI',
    excerpt: 'Exploring the latest transformer models used in real-time neural signal decoding.',
    content: 'Deep dive into transformer architectures for EEG...',
    author: 'Dr. Sarah Chen',
    date: 'Oct 08, 2024',
    category: 'Neural Science',
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
    readTime: '10 min'
  },
  {
    id: 'b3',
    title: 'Robotic Rehabilitation: Human-in-the-Loop',
    excerpt: 'Why the next generation of exoskeletons will be driven by muscle synergy models.',
    content: 'Discussion on muscle synergy and exoskeleton controls...',
    author: 'Prof. Marcus Thorne',
    date: 'Sep 22, 2024',
    category: 'Robotics',
    imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=800',
    readTime: '8 min'
  }
];

export const PROJECTS: ResearchProject[] = [
  {
    id: 'p1',
    title: 'Project Bionic-Sense: Haptic Restoration',
    description: 'Developing high-resolution pressure sensor arrays for prosthetic fingertips linked to neural pathways.',
    leads: ['Dr. Sarah Chen', 'Dr. Elena Vance'],
    status: 'Ongoing',
    category: 'Neural Science',
    impactScore: 94
  },
  {
    id: 'p2',
    title: 'Smart-Socket: Dynamic Pressure Regulation',
    description: 'An AI-controlled orthotic socket that adjusts in real-time to volume changes in the residual limb.',
    leads: ['Dr. Elena Vance'],
    status: 'Completed',
    category: 'Prosthetics',
    impactScore: 89
  }
];
