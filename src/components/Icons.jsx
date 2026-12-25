import {
  Braces,
  Cpu,
  Database,
  GitBranch,
  Lightbulb,
  Puzzle,
  Terminal,
  Wrench,
} from 'lucide-react';

export function GitHubIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.51v-1.8c-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.16-1.53-1.16-1.53-.95-.65.07-.64.07-.64 1.05.08 1.6 1.08 1.6 1.08.93 1.6 2.45 1.14 3.04.87.1-.68.37-1.14.66-1.4-2.33-.27-4.78-1.16-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.04-2.46 4.92-4.8 5.18.38.33.71.97.71 1.95v2.89c0 .28.19.62.73.51A10.5 10.5 0 0 0 12 1.5Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.5 3h-15A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3ZM8.34 18.34H5.67V9.75h2.67v8.59ZM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.76h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.66V9.75h2.56v1.17h.04c.36-.67 1.22-1.39 2.52-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72Z" />
    </svg>
  );
}

export function ShuttlecockIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 19a2.83 2.83 0 0 1 0-4l1.5-1.5 4 4L9 19a2.83 2.83 0 0 1-4 0Z" />
      <path d="m7.5 12.5 5-8.5 3 2.5-3.5 8" />
      <path d="m10.5 15.5 8.5-5-2.5-3-8 4" />
      <path d="m11 16 8.5-2.5-1-3-8.5 3.5" />
    </svg>
  );
}

export function SkillIcon({ iconKey }) {
  switch (iconKey) {
    case 'python':
      return <span>Py</span>;
    case 'c':
      return <span>C</span>;
    case 'java':
      return <span>Jv</span>;
    case 'oop':
      return <Braces size={17} aria-hidden="true" />;
    case 'structures':
      return <GitBranch size={17} aria-hidden="true" />;
    case 'sql':
      return <Database size={17} aria-hidden="true" />;
    case 'vscode':
      return <Terminal size={17} aria-hidden="true" />;
    case 'pycharm':
      return <Wrench size={17} aria-hidden="true" />;
    case 'programming':
      return <Cpu size={17} aria-hidden="true" />;
    case 'logic':
      return <Lightbulb size={17} aria-hidden="true" />;
    case 'solving':
      return <Puzzle size={17} aria-hidden="true" />;
    default:
      return <span>#</span>;
  }
}
