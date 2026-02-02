
import { Project, ProjectStatus, ProjectStage } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Project OS',
    status: ProjectStatus.ACTIVE,
    stage: ProjectStage.BUILD,
    lastActivity: '2 mins ago',
    path: '~/Desktop/_Development/project-os',
    ide: 'Cursor',
    runbook: 'Main dashboard for local workspace management. Built with React and Tailwind.',
    nextSteps: ['Complete Analytics tab', 'Add Gemini integration', 'Test with 200 projects'],
    attachments: [
      { id: 'a1', name: 'Design Assets', type: 'folder', path: '/Assets' },
      { id: 'a2', name: 'Figma Design', type: 'url', path: 'https://figma.com/file/...' }
    ],
    commands: [
      { id: 'c1', name: 'Dev', command: 'pnpm dev', port: 3000 },
      { id: 'c2', name: 'Build', command: 'pnpm build' }
    ],
    notes: [
      { id: 'n1', content: 'Consider using Framer Motion for animations.', timestamp: '2024-05-10' },
      { id: 'n2', content: 'Fix the sidebar scroll behavior in Safari.', timestamp: '2024-05-12', filePath: 'components/Sidebar.tsx' }
    ],
    history: [
      { id: 'h1', title: 'Shift to Gemini Flash', rationale: 'Faster response times for runbook summarization.', timestamp: '2024-05-01', type: 'pivot' },
      { id: 'h2', title: 'Decision: Local First', rationale: 'Users prefer their project data stays on their machine.', timestamp: '2024-04-15', type: 'decision' }
    ],
    snapshots: [
      { id: 's1', summary: 'Basic UI structure completed.', timestamp: '2024-05-01', version: 'v0.1.0' }
    ],
    errorCount: 0,
    hasFigmaChanges: true
  },
  {
    id: '2',
    name: 'CloudScale API',
    status: ProjectStatus.BLOCKED,
    stage: ProjectStage.BETA,
    lastActivity: '1 hour ago',
    path: '~/Desktop/_Development/cloudscale-api',
    ide: 'VS Code',
    runbook: 'Go-based microservice for high-throughput data processing.',
    nextSteps: ['Fix memory leak in buffer', 'Upgrade K8s manifests'],
    attachments: [
      { id: 'a3', name: 'API Docs', type: 'url', path: 'https://docs.cloudscale.com' }
    ],
    commands: [
      { id: 'c3', name: 'Run', command: 'go run main.go', port: 8080 }
    ],
    notes: [],
    history: [],
    snapshots: [],
    errorCount: 3,
    hasFigmaChanges: false
  },
  {
    id: '3',
    name: 'NeoBank Mobile',
    status: ProjectStatus.PAUSED,
    stage: ProjectStage.PROTOTYPE,
    lastActivity: 'Yesterday',
    path: '~/Desktop/_Development/neobank-mobile',
    ide: 'VS Code',
    runbook: 'React Native banking app with biometric auth.',
    nextSteps: ['Integrate Stripe SDK', 'Refactor navigation'],
    attachments: [],
    commands: [],
    notes: [],
    history: [],
    snapshots: [],
    errorCount: 0,
    hasFigmaChanges: false
  }
];

// Generate more to test scale
for (let i = 4; i <= 60; i++) {
  MOCK_PROJECTS.push({
    id: String(i),
    name: `Project Alpha ${i}`,
    status: i % 5 === 0 ? ProjectStatus.BLOCKED : ProjectStatus.ACTIVE,
    stage: ProjectStage.SHIPPED,
    lastActivity: `${i} days ago`,
    path: `~/Desktop/_Development/alpha-${i}`,
    ide: 'VS Code',
    runbook: `Description for project ${i}`,
    nextSteps: ['Task 1', 'Task 2'],
    attachments: [],
    commands: [],
    notes: [],
    history: [],
    snapshots: [],
    errorCount: i % 12 === 0 ? 5 : 0,
    hasFigmaChanges: false
  });
}
