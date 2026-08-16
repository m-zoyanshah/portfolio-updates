import {
  StatItem,
  ToolItem,
  ProjectItem,
  CertificationItem,
  CodeSnippet,
  NavItem
} from '../types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'stats', label: 'Overview', href: '#stats' },
  { id: 'tools', label: 'Tools & Stack', href: '#tools' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  name: 'Muhammad Zoyan',
  role: 'Full-Stack & AI Systems Engineer',
  tagline: 'Engineering intelligent interfaces & scalable AI systems.',
  subheadline:
    'Bridging full-stack web craftsmanship with Python-powered automation, multi-modal AI pipelines, and high-performance developer tooling.',
  availability: 'Available for freelance & full-time roles',
  email: 'zoyanhackere@gmail.com',
  github: 'https://github.com/m-zoyanshah',
  linkedin: 'https://www.linkedin.com/in/muhammad-zoyan-b014a542a/',
};

export const STATS_DATA: StatItem[] = [
  {
    id: 'apps',
    value: '10+',
    label: 'Web Apps Built',
    description: 'High-speed production web applications & client portals',
    iconName: 'Layout',
    accent: 'cyan',
  },
  {
    id: 'responsive',
    value: '100%',
    label: 'Responsive Code',
    description: 'Pixel-perfect mobile, tablet & desktop viewports',
    iconName: 'Smartphone',
    accent: 'emerald',
  },
  {
    id: 'ai',
    value: '6+',
    label: 'AI Integrations',
    description: 'OpenAI, OpenRouter, Hugging Face & Gemini multi-modal models',
    iconName: 'Sparkles',
    accent: 'purple',
  },
  {
    id: 'automation',
    value: '15+',
    label: 'Automation Tools',
    description: 'Custom Python desktop daemons, scrapers & background workflows',
    iconName: 'Bot',
    accent: 'amber',
  },
];

export const CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'ai_pipeline',
    fileName: 'ai_pipeline.py',
    language: 'python',
    description: 'Multi-modal AI inference router & dynamic prompt chaining',
    code: `import asyncio
from typing import AsyncGenerator
from huggingface_hub import InferenceClient
from openai import AsyncOpenAI

class MultiModalAIPipeline:
    """Orchestrates multi-modal prompt routing & generation."""
    def __init__(self, model: str = "gpt-4o-mini"):
        self.client = AsyncOpenAI()
        self.hf_client = InferenceClient("mistralai/Mixtral-8x7B-Instruct-v0.1")
        self.active_workers = 4

    async def stream_synthesis(self, prompt: str) -> AsyncGenerator[str, None]:
        print(f"[+] Initializing prompt stream: {prompt[:30]}...")
        stream = await self.client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are Zoyan AI engine."},
                {"role": "user", "content": prompt}
            ],
            stream=True,
            temperature=0.7
        )
        async for chunk in stream:
            token = chunk.choices[0].delta.content or ""
            yield token

# Execute pipeline instance
pipeline = MultiModalAIPipeline()
print("⚡ Pipeline status: ONLINE | Latency: 42ms")`,
    outputLog: [
      '🚀 Initializing Zoyan AI Engine v2.4.0...',
      '🔗 Connected to OpenAI API & Hugging Face Hub (TLS 1.3)',
      '⚡ Pipeline status: ONLINE | Latency: 42ms',
      '🤖 Worker pool: 4 active async coroutines',
      '✅ Stream test passed: 148 tokens/sec generated.',
    ],
  },
  {
    id: 'jarvis_core',
    fileName: 'jarvis_core.py',
    language: 'python',
    description: 'Desktop hardware monitor & automated task scheduler',
    code: `import psutil
import datetime
import subprocess

class JarvisSystemCore:
    def __init__(self):
        self.boot_time = datetime.datetime.now()
        self.threshold_cpu = 85.0

    def inspect_telemetry(self) -> dict:
        cpu_usage = psutil.cpu_percent(interval=0.5)
        ram = psutil.virtual_memory()
        disk = psutil.disk_usage('/')
        
        status = "OPTIMAL" if cpu_usage < self.threshold_cpu else "THROTTLED"
        return {
            "status": status,
            "cpu_percent": f"{cpu_usage}%",
            "ram_used_gb": f"{ram.used / (1024**3):.2f} GB",
            "ram_percent": f"{ram.percent}%",
            "disk_free_gb": f"{disk.free / (1024**3):.1f} GB"
        }

jarvis = JarvisSystemCore()
print(f"JARVIS Core initialized: {jarvis.inspect_telemetry()}")`,
    outputLog: [
      '🛡️  JARVIS System Daemon loaded on Windows OS',
      '📊 CPU: 12.4% | RAM Used: 4.12 GB (28%) | Disk Free: 382.4 GB',
      '🟢 Health Status: OPTIMAL | Background loop frequency: 1000ms',
      '🎙️ Voice recognition module: Listening on default device',
    ],
  },
  {
    id: 'nexus_monitor',
    fileName: 'nexus_telemetry.ts',
    language: 'typescript',
    description: 'Glassmorphic real-time event streaming bus',
    code: `interface SystemTelemetry {
  readonly nodeId: string;
  fps: number;
  memoryHeapMB: number;
  activeSockets: number;
}

export class NexusEventBus {
  private subscribers = new Set<(data: SystemTelemetry) => void>();

  public broadcast(payload: SystemTelemetry): void {
    performance.mark('nexus-packet-start');
    this.subscribers.forEach(listener => listener(payload));
    performance.mark('nexus-packet-end');
  }

  public subscribe(cb: (d: SystemTelemetry) => void): () => void {
    this.subscribers.add(cb);
    return () => this.subscribers.delete(cb);
  }
}

const bus = new NexusEventBus();
console.log('✨ Nexus Terminal Bus ready [0 dropped packets]');`,
    outputLog: [
      '⚡ Nexus Event Stream connected to WebSocket endpoint',
      '📦 Telemetry packet emitted: Node [US-EAST-1] @ 60 FPS',
      '💾 Heap Memory: 46.2 MB / 128 MB budget',
      '✨ Nexus Terminal Bus ready [0 dropped packets]',
    ],
  },
];

export const TOOLS_DATA: ToolItem[] = [
  // Frontend
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 'Advanced',
    description: 'Semantic markup, accessible DOM structures, and SEO optimization',
    iconName: 'FileCode',
    tag: 'Markup',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 'Advanced',
    description: 'Modern flexbox, CSS grid, keyframe animations & CSS variables',
    iconName: 'Palette',
    tag: 'Styling',
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 'Advanced',
    description: 'Async/await, DOM manipulation, closures, and modular architecture',
    iconName: 'Terminal',
    badge: 'Core',
    tag: 'Language',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 'Expert',
    description: 'Rapid UI design systems, custom theme configuration, responsive utilities',
    iconName: 'Wind',
    badge: 'Primary',
    tag: 'UI Framework',
  },
  {
    id: 'canvas',
    name: 'Canvas API',
    category: 'frontend',
    categoryLabel: 'Frontend',
    level: 'Intermediate',
    description: '2D particle simulations, data visualizers, and interactive graphics',
    iconName: 'Sparkles',
    tag: 'Graphics',
  },

  // Backend & AI
  {
    id: 'python',
    name: 'Python 3.12',
    category: 'backend-ai',
    categoryLabel: 'Backend & AI',
    level: 'Advanced',
    description: 'Automation scripts, backend services, data processing & bot development',
    iconName: 'Cpu',
    badge: 'Primary',
    tag: 'Backend',
  },
  {
    id: 'openai',
    name: 'OpenAI / ChatGPT API',
    category: 'backend-ai',
    categoryLabel: 'Backend & AI',
    level: 'Advanced',
    description: 'Function calling, structured JSON outputs, embeddings, streaming tokens',
    iconName: 'Brain',
    badge: 'AI',
    tag: 'LLM APIs',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    category: 'backend-ai',
    categoryLabel: 'Backend & AI',
    level: 'Advanced',
    description: 'Universal model routing, latency load-balancing, multi-provider integration',
    iconName: 'Route',
    tag: 'Model Hub',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'backend-ai',
    categoryLabel: 'Backend & AI',
    level: 'Intermediate',
    description: 'Inference endpoints, open-source model pipelines, text-to-speech models',
    iconName: 'Share2',
    tag: 'Open Weights',
  },
  {
    id: 'rest_apis',
    name: 'REST APIs',
    category: 'backend-ai',
    categoryLabel: 'Backend & AI',
    level: 'Advanced',
    description: 'Secure HTTP endpoints, JSON serialization, auth token management',
    iconName: 'Network',
    tag: 'Architecture',
  },

  // Environment & Workflow
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'workflow',
    categoryLabel: 'Environment & Workflow',
    level: 'Advanced',
    description: 'Configured debug environment, extensions, task runners, and snippets',
    iconName: 'Code2',
    tag: 'IDE',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'workflow',
    categoryLabel: 'Environment & Workflow',
    level: 'Advanced',
    description: 'Git version control, continuous deployment, branching workflows, PRs',
    iconName: 'GitBranch',
    tag: 'Version Control',
  },
  {
    id: 'windows',
    name: 'Windows OS & CLI',
    category: 'workflow',
    categoryLabel: 'Environment & Workflow',
    level: 'Advanced',
    description: 'PowerShell scripting, task scheduler automations, system hooks',
    iconName: 'Monitor',
    tag: 'System',
  },
  {
    id: 'adalo',
    name: 'Adalo',
    category: 'workflow',
    categoryLabel: 'Environment & Workflow',
    level: 'Proficient',
    description: 'No-code mobile app prototyping and relational database modeling',
    iconName: 'Smartphone',
    tag: 'Rapid Prototyping',
  },
  {
    id: 'infinityfree',
    name: 'InfinityFree',
    category: 'workflow',
    categoryLabel: 'Environment & Workflow',
    level: 'Proficient',
    description: 'Free PHP/MySQL web deployment, domain DNS management, cPanel workflows',
    iconName: 'Server',
    tag: 'Hosting',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'zoyan-ai-video-studio',
    title: 'Zoyan AI Video Studio',
    subtitle: 'Multi-modal AI Video Creation Suite',
    tagline: 'Automated script generation, AI voice synthesis, and dynamic subtitle synchronization.',
    category: 'AI / Multi-Modal Suite',
    status: 'Shipped',
    statusColor: 'emerald',
    featured: true,
    accentColor: '#06B6D4',
    description:
      'A full-fledged generative video creation workflow platform designed for content creators and marketers. Integrates multi-modal LLMs for scriptwriting, neural voice synthesis via Hugging Face inference, automatic sentence-level timestamp alignment, and automated background canvas rendering.',
    architecturalHighlights: [
      'Multi-stage async pipeline coordinating LLM prompt engineering and audio synthesis',
      'Client-side video timeline renderer using Canvas API and Web Audio API',
      'Real-time subtitle synchronization with millisecond precision audio cueing',
      'Modular export system supporting MP4 / WebM with customized branding watermarks',
    ],
    techStack: ['Python 3.12', 'OpenAI API', 'Hugging Face', 'Tailwind CSS', 'JavaScript ES6+', 'Web Audio API'],
    githubUrl: 'https://github.com/m-zoyanshah',
    liveDemoUrl: 'https://github.com/m-zoyanshah',
    codeSnippetPreview: `async def generate_video_storyboard(topic: str):
    script = await ai_client.create_script(topic)
    audio_track = await voice_synthesizer.tts(script.sentences)
    timed_cues = align_audio_timestamps(audio_track)
    return VideoStoryboard(script=script, audio=audio_track, cues=timed_cues)`,
    metrics: [
      { label: 'Video Rendering Speed', value: '< 2.5s' },
      { label: 'Audio Sync Accuracy', value: '99.4%' },
      { label: 'Pipeline Concurrency', value: '8 parallel jobs' },
    ],
  },
  {
    id: 'all-in-one-office',
    title: 'All-In-One Office Web App',
    subtitle: 'Document Parsing & Spreadsheet Viewer',
    tagline: 'Lightweight client-side suite for viewing, parsing, and modifying documents and data sheets.',
    category: 'Full-Stack Web App',
    status: 'In Production',
    statusColor: 'cyan',
    featured: true,
    accentColor: '#10B981',
    description:
      'A versatile browser-based document productivity platform that empowers users to parse complex spreadsheets (CSV, XLSX), inspect data distribution charts, and edit markdown documents without sending sensitive enterprise data to external servers.',
    architecturalHighlights: [
      'Zero-latency client-side Web Workers for parsing 50,000+ spreadsheet rows without UI lag',
      'Dynamic column type inference and instant summary statistic calculation',
      'Distraction-free markdown editor with live split-screen preview and PDF export',
      'Offline-first architecture with IndexedDB data persistence',
    ],
    techStack: ['JavaScript ES6+', 'HTML5', 'Tailwind CSS', 'Canvas API', 'IndexedDB', 'Web Workers'],
    githubUrl: 'https://github.com/m-zoyanshah',
    liveDemoUrl: 'https://github.com/m-zoyanshah',
    codeSnippetPreview: `// Client-side Worker parser for high throughput CSV data
self.onmessage = ({ data: rawText }) => {
  const parsedRows = parseCsvStream(rawText);
  const statistics = computeColumnDistributions(parsedRows);
  self.postMessage({ rows: parsedRows.slice(0, 1000), total: parsedRows.length, stats: statistics });
};`,
    metrics: [
      { label: 'Row Parsing Throughput', value: '50k rows / 80ms' },
      { label: 'Bundle Size', value: '< 95 KB' },
      { label: 'Privacy Guarantee', value: '100% Client-Side' },
    ],
  },
  {
    id: 'nexus-ai-terminal',
    title: 'NEXUS AI Terminal',
    subtitle: 'Futuristic Glassmorphism System Monitor',
    tagline: 'Real-time telemetry dashboard with glassmorphism visual design and command execution engine.',
    category: 'Developer Tooling & UI',
    status: 'In Production',
    statusColor: 'purple',
    featured: true,
    accentColor: '#A855F7',
    description:
      'A cyber-aesthetic developer cockpit featuring glassmorphic visual hierarchy, real-time memory and CPU telemetry gauges, customizable shell command aliases, and an integrated AI query assistant for rapid CLI debugging.',
    architecturalHighlights: [
      'Ultra-high performance 60FPS telemetry visualizer using optimized CSS glass layers',
      'Command-line parser supporting piping, aliases, history traversal, and fuzzy matching',
      'Integrated AI natural language to shell command generator',
      'Custom theme engine with live neon cyan, emerald, and synthwave palettes',
    ],
    techStack: ['JavaScript ES6+', 'Tailwind CSS', 'OpenRouter API', 'CSS Grid', 'LocalStorage API'],
    githubUrl: 'https://github.com/m-zoyanshah',
    liveDemoUrl: 'https://github.com/m-zoyanshah',
    codeSnippetPreview: `class NexusTerminalEngine {
  execute(commandString) {
    const [cmd, ...args] = this.tokenize(commandString);
    if (this.registry.has(cmd)) {
      return this.registry.get(cmd).run(args, this.context);
    }
    return this.fallbackAIInterpreter(commandString);
  }
}`,
    metrics: [
      { label: 'Frame Rate', value: '60 FPS stable' },
      { label: 'Command Latency', value: '< 4ms' },
      { label: 'Supported Commands', value: '35+ built-ins' },
    ],
  },
  {
    id: 'jarvis-system-assistant',
    title: 'JARVIS System Assistant',
    subtitle: 'Python Desktop Hardware Automation Tool',
    tagline: 'Autonomous hardware diagnostic watcher, voice command trigger, and file management daemon.',
    category: 'Automation & Hardware',
    status: 'Shipped',
    statusColor: 'emerald',
    featured: true,
    accentColor: '#10B981',
    description:
      'An autonomous Python background agent designed for Windows OS systems. Monitors CPU temperatures, available RAM, and disk storage; triggers automatic cleanup workflows upon threshold breaches, and executes voice-initiated desktop automations.',
    architecturalHighlights: [
      'Low-overhead daemon running at < 0.2% continuous CPU consumption',
      'System tray integration with desktop push notifications and critical alerts',
      'Automated background workspace organizer (categorizing downloads, logs, cache)',
      'Extensible plugin architecture for custom user scripts and scheduled cron jobs',
    ],
    techStack: ['Python 3.12', 'psutil', 'pywin32', 'SpeechRecognition', 'PowerShell API', 'JSON Configs'],
    githubUrl: 'https://github.com/m-zoyanshah',
    liveDemoUrl: 'https://github.com/m-zoyanshah',
    codeSnippetPreview: `def auto_sanitize_workspaces(threshold_percent: float = 85.0):
    usage = psutil.disk_usage('C:')
    if usage.percent > threshold_percent:
        purged_mb = cleanup_temp_directories()
        send_system_notification(f"Purged {purged_mb}MB storage to restore safety buffer.")`,
    metrics: [
      { label: 'Background Footprint', value: '< 18 MB RAM' },
      { label: 'Automation Triggers', value: '12 presets' },
      { label: 'System Uptime Tested', value: '30+ days continuous' },
    ],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'bano-qabil',
    title: 'Web Development & AI Engineering Certification',
    issuer: 'Bano Qabil Program',
    date: 'Verified Graduate',
    badge: 'Distinction',
    description:
      'Comprehensive master certification in modern full-stack web engineering, Python programming, algorithmic data structures, API orchestration, and practical AI system integration.',
    skills: ['Full-Stack Web Dev', 'Python Systems', 'Modern JavaScript', 'AI Model Integration', 'RESTful Architectures'],
    iconName: 'Award',
    credentialId: 'BQ-WEB-AI-2024-MZ',
  },
  {
    id: 'open-source-contributor',
    title: 'Open-Source Developer & AI Tooling Contributor',
    issuer: 'Developer Community',
    date: 'Active Contributor',
    badge: 'Open Source',
    description:
      'Author and maintainer of open-source automation scripts, modular Python utilities, and starter kits for developers integrating multi-modal AI and frontend interfaces.',
    skills: ['Git / GitHub Workflow', 'Documentation', 'Code Optimization', 'Community Tooling', 'CI/CD Pipelines'],
    iconName: 'GitMerge',
  },
  {
    id: 'python-automation-specialist',
    title: 'Python Automation & System Scripting Excellence',
    issuer: 'Self-Directed & Applied Project Portfolio',
    date: 'Specialist Level',
    badge: 'Specialist',
    description:
      'Demonstrated expertise in building resilient desktop daemons, background schedulers, web scrapers, and hardware diagnostic interfaces in Python 3.12.',
    skills: ['OS Automations', 'Hardware Telemetry', 'Async I/O', 'Error Handling', 'Task Scheduling'],
    iconName: 'CheckCircle2',
  },
];
