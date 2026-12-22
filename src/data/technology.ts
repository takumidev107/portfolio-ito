export interface Technology {
  id: string;
  name: string;
  category: string;
  color: string;
}

// A delivery-oriented selection: interface/CMS, API/AI, data, and cloud operations.
// Market references and the exact logo provenance are in docs/technology-stack.md.
export const technologyRows: readonly (readonly Technology[])[] = [
  [
    { id: 'typescript', name: 'TypeScript', category: 'TYPED DEVELOPMENT', color: '#3178c6' },
    { id: 'react', name: 'React', category: 'USER INTERFACE', color: '#61dafb' },
    { id: 'nextjs', name: 'Next.js', category: 'WEB APPLICATION', color: '#a9c9dc' },
    { id: 'javascript', name: 'JavaScript', category: 'INTERACTION', color: '#f7df1e' },
    { id: 'vuejs', name: 'Vue.js', category: 'USER INTERFACE', color: '#42b883' },
    { id: 'html5', name: 'HTML5', category: 'SEMANTIC MARKUP', color: '#e44d26' },
    { id: 'css3', name: 'CSS3', category: 'RESPONSIVE DESIGN', color: '#1572b6' },
    { id: 'tailwindcss', name: 'Tailwind CSS', category: 'DESIGN SYSTEM', color: '#38bdf8' },
    { id: 'threejs', name: 'Three.js', category: 'CREATIVE DEVELOPMENT', color: '#b3d4e5' },
    { id: 'wordpress', name: 'WordPress', category: 'CONTENT MANAGEMENT', color: '#21759b' },
    { id: 'shopify', name: 'Shopify', category: 'E-COMMERCE', color: '#95bf47' },
    { id: 'figma', name: 'Figma', category: 'INTERFACE DESIGN', color: '#a259ff' },
    { id: 'swift', name: 'Swift', category: 'NATIVE IOS DEVELOPMENT', color: '#f05138' },
    { id: 'dart', name: 'Dart', category: 'MOBILE & WEB', color: '#0175c2' },
  ],
  [
    { id: 'python', name: 'Python', category: 'AI & AUTOMATION', color: '#3776ab' },
    { id: 'nodejs', name: 'Node.js', category: 'SERVER DEVELOPMENT', color: '#5fa04e' },
    { id: 'fastapi', name: 'FastAPI', category: 'API DEVELOPMENT', color: '#009688' },
    { id: 'openai', name: 'OpenAI API', category: 'GENERATIVE AI / RAG', color: '#62c7b6' },
    { id: 'php', name: 'PHP', category: 'WEB DEVELOPMENT', color: '#8892be' },
    { id: 'laravel', name: 'Laravel', category: 'WEB APPLICATION', color: '#ff2d20' },
    { id: 'java', name: 'Java', category: 'BUSINESS APPLICATION', color: '#e76f00' },
    { id: 'postgresql', name: 'PostgreSQL', category: 'RELATIONAL DATABASE', color: '#4169a1' },
    { id: 'mysql', name: 'MySQL', category: 'RELATIONAL DATABASE', color: '#e48e00' },
    { id: 'redis', name: 'Redis', category: 'CACHE & MESSAGING', color: '#dc382d' },
    { id: 'docker', name: 'Docker', category: 'CONTAINER PLATFORM', color: '#2496ed' },
    { id: 'amazonwebservices', name: 'AWS', category: 'CLOUD INFRASTRUCTURE', color: '#ff9900' },
    { id: 'githubactions', name: 'GitHub Actions', category: 'CI / CD', color: '#2088ff' },
    { id: 'git', name: 'Git', category: 'VERSION CONTROL', color: '#f05032' },
  ],
];
