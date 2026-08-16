/**
 * Generates the full, standalone, single-file HTML + Tailwind CDN + FontAwesome/Lucide + Vanilla JS
 * as requested in the prompt specifications.
 */
export function generateStandalonePortfolioHtml(): string {
  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Muhammad Zoyan | Full-Stack & AI Systems Engineer</title>
  <meta name="description" content="Engineering intelligent interfaces & scalable AI systems. Portfolio of Muhammad Zoyan." />
  
  <!-- Tailwind CSS via CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Font Awesome & Lucide Icons via CDN -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <script src="https://unpkg.com/lucide@latest"></script>
  
  <!-- Google Fonts: Plus Jakarta Sans & JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            brand: {
              navy: '#0B0F19',
              darkCard: '#111827',
              cyan: '#06B6D4',
              emerald: '#10B981',
              purple: '#A855F7',
            }
          }
        }
      }
    }
  </script>
  
  <style>
    body {
      background-color: #0B0F19;
      color: #E2E8F0;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .glass-card {
      background: rgba(17, 24, 39, 0.6);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(55, 65, 81, 0.6);
      transition: all 0.3s ease;
    }
    .glass-card:hover {
      border-color: rgba(16, 185, 129, 0.5);
      box-shadow: 0 0 25px -5px rgba(6, 182, 212, 0.15);
    }
    .text-gradient {
      background: linear-gradient(135deg, #06B6D4 0%, #10B981 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .glow-cyan {
      box-shadow: 0 0 30px -5px rgba(6, 182, 212, 0.3);
    }
  </style>
</head>
<body class="bg-[#0B0F19] text-slate-200 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">

  <!-- 1. NAVIGATION BAR -->
  <header class="sticky top-0 z-50 backdrop-blur-md bg-[#0B0F19]/80 border-b border-gray-800/60">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <a href="#" class="flex items-center gap-2 group font-mono text-xl font-bold tracking-tight text-white">
        <span class="text-cyan-400 group-hover:text-emerald-400 transition">&lt;</span>
        <span class="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">Zoyan</span>
        <span class="text-cyan-400 group-hover:text-emerald-400 transition">/&gt;</span>
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
        <a href="#about" class="hover:text-cyan-400 transition-colors">About</a>
        <a href="#tools" class="hover:text-cyan-400 transition-colors">Tools</a>
        <a href="#projects" class="hover:text-cyan-400 transition-colors">Projects</a>
        <a href="#experience" class="hover:text-cyan-400 transition-colors">Certifications</a>
        <a href="#contact" class="hover:text-cyan-400 transition-colors">Contact</a>
      </nav>

      <div class="hidden md:flex items-center gap-4">
        <a href="#contact" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-gray-950 font-semibold text-sm hover:opacity-90 transition-all shadow-lg shadow-cyan-500/20 hover:scale-[1.02]">
          Hire Me
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <button id="mobile-toggle" class="md:hidden p-2 text-slate-400 hover:text-white" aria-label="Toggle Menu">
        <i data-lucide="menu" class="w-6 h-6"></i>
      </button>
    </div>

    <!-- Mobile Nav Dropdown -->
    <div id="mobile-menu" class="hidden md:hidden border-b border-gray-800 bg-[#0B0F19]/95 px-6 py-4 space-y-3">
      <a href="#about" class="block text-slate-300 hover:text-cyan-400 py-1">About</a>
      <a href="#tools" class="block text-slate-300 hover:text-cyan-400 py-1">Tools</a>
      <a href="#projects" class="block text-slate-300 hover:text-cyan-400 py-1">Projects</a>
      <a href="#experience" class="block text-slate-300 hover:text-cyan-400 py-1">Certifications</a>
      <a href="#contact" class="block text-slate-300 hover:text-cyan-400 py-1">Contact</a>
      <a href="#contact" class="block w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-gray-950 font-semibold text-sm mt-3">Hire Me</a>
    </div>
  </header>

  <!-- 2. HERO SECTION -->
  <section id="about" class="relative pt-12 pb-20 md:py-28 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        <!-- Left Column -->
        <div class="lg:col-span-7 space-y-8 text-left">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 text-cyan-300 text-xs font-mono">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Muhammad Zoyan Shah • Full-Stack & AI Systems
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Engineering <span class="text-gradient">intelligent interfaces</span> & scalable AI systems.
          </h1>

          <p class="text-lg text-slate-400 max-w-2xl leading-relaxed">
            Full-Stack Developer and AI Engineer specializing in Python automation, high-performance responsive web architectures, and seamless multi-modal LLM integrations.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a href="#projects" class="px-6 py-3.5 rounded-xl bg-cyan-500 text-gray-950 font-bold text-sm hover:bg-cyan-400 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/25">
              <span>View Works</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
            <a href="#contact" class="px-6 py-3.5 rounded-xl bg-gray-900/80 hover:bg-gray-800 border border-gray-700/60 text-white font-medium text-sm transition-all flex items-center gap-2">
              <i data-lucide="mail" class="w-4 h-4 text-emerald-400"></i>
              <span>Get in Touch</span>
            </a>
          </div>

          <!-- Socials & Availability -->
          <div class="flex items-center gap-6 pt-4 text-slate-400 text-sm">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span class="text-slate-300">Available for projects</span>
            </div>
            <div class="h-4 w-px bg-gray-800"></div>
            <div class="flex items-center gap-4 text-slate-400">
              <a href="https://github.com/m-zoyanshah" target="_blank" class="hover:text-cyan-400 transition" title="GitHub (@m-zoyanshah)"><i class="fa-brands fa-github text-lg"></i></a>
              <a href="https://www.linkedin.com/in/muhammad-zoyan-b014a542a/" target="_blank" class="hover:text-cyan-400 transition" title="LinkedIn Profile"><i class="fa-brands fa-linkedin text-lg"></i></a>
              <a href="mailto:zoyanhackere@gmail.com" class="hover:text-cyan-400 transition" title="Email"><i class="fa-solid fa-envelope text-lg"></i></a>
            </div>
          </div>
        </div>

        <!-- Right Column: Interactive Code Terminal Card -->
        <div class="lg:col-span-5">
          <div class="glass-card rounded-2xl overflow-hidden shadow-2xl border border-gray-800/80 bg-gray-950/80 font-mono">
            <!-- Terminal Header -->
            <div class="flex items-center justify-between px-4 py-3 bg-gray-900/90 border-b border-gray-800/70">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-rose-500/80"></span>
                <span class="w-3 h-3 rounded-full bg-amber-500/80"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                <span class="text-xs text-slate-400 ml-2 font-mono">ai_pipeline.py</span>
              </div>
              <button onclick="copyCodeSnippet()" id="copy-btn" class="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1.5 transition">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                <span id="copy-text">Copy</span>
              </button>
            </div>

            <!-- Terminal Code Body -->
            <div class="p-4 text-xs sm:text-sm text-slate-300 leading-relaxed overflow-x-auto">
              <pre><code id="code-block"><span class="text-purple-400">import</span> asyncio
<span class="text-purple-400">from</span> openai <span class="text-purple-400">import</span> AsyncOpenAI
<span class="text-purple-400">from</span> huggingface_hub <span class="text-purple-400">import</span> InferenceClient

<span class="text-cyan-400">class</span> <span class="text-emerald-400">ZoyanAIEngine</span>:
    <span class="text-cyan-400">def</span> <span class="text-yellow-300">__init__</span>(self):
        self.llm = AsyncOpenAI()
        self.workers = <span class="text-amber-400">4</span>
        self.status = <span class="text-emerald-300">"ONLINE"</span>

    <span class="text-cyan-400">async def</span> <span class="text-yellow-300">stream_inference</span>(self, prompt: <span class="text-cyan-300">str</span>):
        <span class="text-slate-500"># Multi-modal prompt routing</span>
        stream = <span class="text-purple-400">await</span> self.llm.chat.completions.create(
            model=<span class="text-emerald-300">"gpt-4o-mini"</span>,
            messages=[{<span class="text-emerald-300">"role"</span>: <span class="text-emerald-300">"user"</span>, <span class="text-emerald-300">"content"</span>: prompt}],
            stream=<span class="text-amber-400">True</span>
        )
        <span class="text-purple-400">async for</span> chunk <span class="text-purple-400">in</span> stream:
            <span class="text-purple-400">yield</span> chunk.choices[<span class="text-amber-400">0</span>].delta.content

<span class="text-slate-500"># System ready</span>
engine = ZoyanAIEngine()
<span class="text-cyan-400">print</span>(<span class="text-emerald-300">"⚡ System status: ONLINE | Latency: 38ms"</span>)</code></pre>
            </div>

            <!-- Terminal Output Footer -->
            <div class="px-4 py-2.5 bg-gray-900/60 border-t border-gray-800 text-[11px] text-emerald-400 flex items-center justify-between">
              <span class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Inference Engine Active
              </span>
              <span class="text-slate-500">Python 3.12</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- 3. STATS BAR -->
  <section id="stats" class="border-y border-gray-800/80 bg-gray-950/40 py-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
        <div class="p-6 rounded-2xl glass-card text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-mono">10+</div>
          <div class="text-sm font-semibold text-white mt-1">Web Apps Built</div>
          <p class="text-xs text-slate-400 mt-1">Production Web Platforms</p>
        </div>
        <div class="p-6 rounded-2xl glass-card text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">100%</div>
          <div class="text-sm font-semibold text-white mt-1">Responsive Code</div>
          <p class="text-xs text-slate-400 mt-1">Mobile, Tablet & Desktop</p>
        </div>
        <div class="p-6 rounded-2xl glass-card text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-purple-400 font-mono">6+</div>
          <div class="text-sm font-semibold text-white mt-1">AI Integrations</div>
          <p class="text-xs text-slate-400 mt-1">OpenAI, HuggingFace & Gemini</p>
        </div>
        <div class="p-6 rounded-2xl glass-card text-center">
          <div class="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono">15+</div>
          <div class="text-sm font-semibold text-white mt-1">Automation Tools</div>
          <p class="text-xs text-slate-400 mt-1">Python Daemons & Scripts</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. TOOLS & TECH STACK -->
  <section id="tools" class="py-24 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">Technical Proficiency</h2>
        <h3 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Tools I reach for daily</h3>
        <p class="text-slate-400 mt-3 text-sm sm:text-base">Modern development languages, frameworks, AI APIs, and developer workflows I use to build production systems.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Frontend Column -->
        <div class="glass-card rounded-2xl p-6 border border-gray-800/80">
          <div class="flex items-center gap-3 mb-6 pb-4 border-b border-gray-800">
            <div class="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <i data-lucide="layout" class="w-5 h-5"></i>
            </div>
            <div>
              <h4 class="text-lg font-bold text-white">Frontend</h4>
              <p class="text-xs text-slate-400">User interfaces & interactivity</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">HTML5 / Semantic DOM</span>
              <span class="text-xs font-mono text-cyan-400">Advanced</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">CSS3 & Animations</span>
              <span class="text-xs font-mono text-cyan-400">Advanced</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">JavaScript (ES6+)</span>
              <span class="text-xs font-mono text-cyan-400">Advanced</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">Tailwind CSS</span>
              <span class="text-xs font-mono text-emerald-400">Expert</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">Canvas API</span>
              <span class="text-xs font-mono text-slate-400">Proficient</span>
            </div>
          </div>
        </div>

        <!-- Backend & AI Column -->
        <div class="glass-card rounded-2xl p-6 border border-gray-800/80">
          <div class="flex items-center gap-3 mb-6 pb-4 border-b border-gray-800">
            <div class="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <i data-lucide="brain" class="w-5 h-5"></i>
            </div>
            <div>
              <h4 class="text-lg font-bold text-white">Backend & AI</h4>
              <p class="text-xs text-slate-400">Pipelines & model routing</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">Python 3.12</span>
              <span class="text-xs font-mono text-emerald-400">Primary</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">OpenAI / ChatGPT API</span>
              <span class="text-xs font-mono text-emerald-400">Advanced</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">OpenRouter Integration</span>
              <span class="text-xs font-mono text-cyan-400">Advanced</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">Hugging Face Models</span>
              <span class="text-xs font-mono text-slate-400">Proficient</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">REST APIs & Async I/O</span>
              <span class="text-xs font-mono text-cyan-400">Advanced</span>
            </div>
          </div>
        </div>

        <!-- Workflow & Environment Column -->
        <div class="glass-card rounded-2xl p-6 border border-gray-800/80">
          <div class="flex items-center gap-3 mb-6 pb-4 border-b border-gray-800">
            <div class="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <i data-lucide="terminal" class="w-5 h-5"></i>
            </div>
            <div>
              <h4 class="text-lg font-bold text-white">Environment</h4>
              <p class="text-xs text-slate-400">Tooling & workflow setup</p>
            </div>
          </div>
          <div class="space-y-3">
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">VS Code</span>
              <span class="text-xs font-mono text-purple-400">Daily IDE</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">GitHub Version Control</span>
              <span class="text-xs font-mono text-purple-400">CI/CD</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">Windows OS & PowerShell</span>
              <span class="text-xs font-mono text-cyan-400">Advanced</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">Adalo Prototyping</span>
              <span class="text-xs font-mono text-slate-400">Proficient</span>
            </div>
            <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800/60 flex items-center justify-between">
              <span class="text-sm font-medium text-slate-200">InfinityFree Hosting</span>
              <span class="text-xs font-mono text-slate-400">Deploy</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- 5. FEATURED PROJECTS -->
  <section id="projects" class="py-24 bg-gray-950/50 border-t border-gray-800/60">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">Portfolio Showcase</h2>
        <h3 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">What I've built</h3>
        <p class="text-slate-400 mt-3 text-sm sm:text-base">Selected projects highlighting AI systems, desktop automation daemons, and full-stack web applications.</p>
      </div>

      <div class="space-y-8">
        
        <!-- Project 1: Zoyan AI Video Studio -->
        <div class="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800/80 hover:border-cyan-500/50">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-8 space-y-4">
              <div class="flex flex-wrap items-center gap-3">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Shipped</span>
                <span class="text-xs text-slate-400 font-mono">Multi-Modal AI Suite</span>
              </div>
              <h4 class="text-2xl font-bold text-white">1. Zoyan AI Video Studio</h4>
              <p class="text-slate-300 text-sm leading-relaxed">
                Full-featured generative AI video creation suite that automatically converts text prompts into fully produced videos with synthetic speech, synchronized subtitle captions, and dynamic background rendering.
              </p>
              <div class="flex flex-wrap gap-2 pt-2">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-cyan-300 border border-gray-800">Python 3.12</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-cyan-300 border border-gray-800">OpenAI API</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-cyan-300 border border-gray-800">Hugging Face</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-cyan-300 border border-gray-800">Canvas API</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-cyan-300 border border-gray-800">Tailwind CSS</span>
              </div>
            </div>
            <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a href="#contact" class="px-4 py-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i data-lucide="external-link" class="w-4 h-4"></i>
                <span>Explore Architecture</span>
              </a>
              <a href="https://github.com/m-zoyanshah" target="_blank" class="px-4 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-slate-300 border border-gray-800 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i class="fa-brands fa-github text-sm"></i>
                <span>Repository</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Project 2: All-In-One Office Web App -->
        <div class="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800/80 hover:border-emerald-500/50">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-8 space-y-4">
              <div class="flex flex-wrap items-center gap-3">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">In Production</span>
                <span class="text-xs text-slate-400 font-mono">Client-Side Productivity</span>
              </div>
              <h4 class="text-2xl font-bold text-white">2. All-In-One Office Web App</h4>
              <p class="text-slate-300 text-sm leading-relaxed">
                Lightweight, zero-server document parser and spreadsheet analytics application. Handles CSV/XLSX file ingestion, live column statistics calculation, and markdown documentation with instant offline local persistence.
              </p>
              <div class="flex flex-wrap gap-2 pt-2">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">JavaScript ES6+</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">HTML5 Canvas</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">Tailwind CSS</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">Web Workers</span>
              </div>
            </div>
            <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a href="#contact" class="px-4 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i data-lucide="external-link" class="w-4 h-4"></i>
                <span>Explore Architecture</span>
              </a>
              <a href="https://github.com/m-zoyanshah" target="_blank" class="px-4 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-slate-300 border border-gray-800 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i class="fa-brands fa-github text-sm"></i>
                <span>Repository</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Project 3: NEXUS AI Terminal -->
        <div class="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800/80 hover:border-purple-500/50">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-8 space-y-4">
              <div class="flex flex-wrap items-center gap-3">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20">In Production</span>
                <span class="text-xs text-slate-400 font-mono">Developer Cockpit</span>
              </div>
              <h4 class="text-2xl font-bold text-white">3. NEXUS AI Terminal</h4>
              <p class="text-slate-300 text-sm leading-relaxed">
                Futuristic developer cockpit featuring glassmorphic system telemetry gauges, real-time memory and CPU telemetry visualization, command piping, and an integrated AI query interpreter.
              </p>
              <div class="flex flex-wrap gap-2 pt-2">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-purple-300 border border-gray-800">OpenRouter API</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-purple-300 border border-gray-800">JavaScript ES6+</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-purple-300 border border-gray-800">Glassmorphism UI</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-purple-300 border border-gray-800">Tailwind CSS</span>
              </div>
            </div>
            <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a href="#contact" class="px-4 py-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i data-lucide="external-link" class="w-4 h-4"></i>
                <span>Explore Architecture</span>
              </a>
              <a href="https://github.com/m-zoyanshah" target="_blank" class="px-4 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-slate-300 border border-gray-800 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i class="fa-brands fa-github text-sm"></i>
                <span>Repository</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Project 4: JARVIS System Assistant -->
        <div class="glass-card rounded-2xl p-6 sm:p-8 border border-gray-800/80 hover:border-emerald-500/50">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-8 space-y-4">
              <div class="flex flex-wrap items-center gap-3">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Shipped</span>
                <span class="text-xs text-slate-400 font-mono">Desktop Hardware Automation</span>
              </div>
              <h4 class="text-2xl font-bold text-white">4. JARVIS System Assistant</h4>
              <p class="text-slate-300 text-sm leading-relaxed">
                Autonomous Python background automation daemon for Windows OS. Monitors hardware health metrics, automates routine workspace sanitation, executes voice triggers, and handles task scheduling.
              </p>
              <div class="flex flex-wrap gap-2 pt-2">
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">Python 3.12</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">psutil</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">pywin32</span>
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-900 text-emerald-300 border border-gray-800">Speech Recognition</span>
              </div>
            </div>
            <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a href="#contact" class="px-4 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i data-lucide="external-link" class="w-4 h-4"></i>
                <span>Explore Architecture</span>
              </a>
              <a href="https://github.com/m-zoyanshah" target="_blank" class="px-4 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-slate-300 border border-gray-800 text-xs font-mono text-center transition flex items-center justify-center gap-2">
                <i class="fa-brands fa-github text-sm"></i>
                <span>Repository</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- 6. RECOGNITION & CERTIFICATIONS -->
  <section id="experience" class="py-24 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">Qualifications & Honors</h2>
        <h3 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Recognition & Certifications</h3>
        <p class="text-slate-400 mt-3 text-sm sm:text-base">Validated technical certifications, applied achievements, and open-source contributions.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div class="glass-card rounded-2xl p-6 border border-gray-800/80">
          <div class="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20 mb-5">
            <i data-lucide="award" class="w-6 h-6"></i>
          </div>
          <span class="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 mb-3">Distinction</span>
          <h4 class="text-lg font-bold text-white mb-2">Bano Qabil Web Dev & AI</h4>
          <p class="text-xs text-slate-400 leading-relaxed mb-4">
            Master certification covering modern full-stack web architectures, Python systems, data structures, and practical AI application integration.
          </p>
          <div class="text-xs font-mono text-slate-500">Credential: BQ-WEB-AI-2024</div>
        </div>

        <div class="glass-card rounded-2xl p-6 border border-gray-800/80">
          <div class="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 mb-5">
            <i data-lucide="git-merge" class="w-6 h-6"></i>
          </div>
          <span class="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 mb-3">Open Source</span>
          <h4 class="text-lg font-bold text-white mb-2">Community Open Source</h4>
          <p class="text-xs text-slate-400 leading-relaxed mb-4">
            Contributor to developer automation tooling, Python utilities, and starter templates for modern AI and frontend engineers.
          </p>
          <div class="text-xs font-mono text-slate-500">GitHub Verified Contributor</div>
        </div>

        <div class="glass-card rounded-2xl p-6 border border-gray-800/80">
          <div class="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20 mb-5">
            <i data-lucide="check-circle-2" class="w-6 h-6"></i>
          </div>
          <span class="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono bg-purple-950/60 text-purple-300 border border-purple-800/40 mb-3">Specialist</span>
          <h4 class="text-lg font-bold text-white mb-2">Python Automation Specialist</h4>
          <p class="text-xs text-slate-400 leading-relaxed mb-4">
            Proven track record designing low-latency desktop daemons, telemetry watchers, automated scrapers, and task schedulers.
          </p>
          <div class="text-xs font-mono text-slate-500">Self-Directed Systems Portfolio</div>
        </div>

      </div>
    </div>
  </section>

  <!-- 7. CALL TO ACTION / FOOTER -->
  <footer id="contact" class="border-t border-gray-800/80 bg-gray-950 pt-20 pb-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- CTA Box -->
      <div class="glass-card rounded-3xl p-8 sm:p-12 border border-gray-800/80 mb-16 text-center max-w-4xl mx-auto">
        <h2 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Let's build something <span class="text-gradient">durable</span>.
        </h2>
        <p class="text-slate-400 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Whether you need a custom AI application, scalable full-stack web interface, or desktop automation workflow, I'm ready to bring it to life.
        </p>

        <!-- Interactive Direct Action -->
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="mailto:zoyanhackere@gmail.com" class="px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-gray-950 font-bold text-sm hover:opacity-90 transition shadow-lg shadow-cyan-500/25 flex items-center gap-2">
            <i data-lucide="mail" class="w-4 h-4"></i>
            <span>zoyanhackere@gmail.com</span>
          </a>
          <button onclick="navigator.clipboard.writeText('zoyanhackere@gmail.com'); alert('Email copied to clipboard!');" class="px-5 py-3.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-slate-300 border border-gray-700/80 text-sm font-medium transition flex items-center gap-2">
            <i data-lucide="copy" class="w-4 h-4 text-cyan-400"></i>
            <span>Copy Email</span>
          </button>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-gray-850 text-xs text-slate-500">
        <div class="flex items-center gap-2 font-mono text-slate-400">
          <span class="text-cyan-400">&lt;Zoyan /&gt;</span>
          <span>• Full-Stack & AI Systems</span>
        </div>
        <div>
          &copy; <span id="current-year"></span> Muhammad Zoyan Shah. All rights reserved.
        </div>
        <div class="flex items-center gap-4 text-slate-400">
          <a href="https://github.com/m-zoyanshah" target="_blank" class="hover:text-cyan-400 transition">GitHub</a>
          <a href="https://www.linkedin.com/in/muhammad-zoyan-b014a542a/" target="_blank" class="hover:text-cyan-400 transition">LinkedIn</a>
          <a href="mailto:zoyanhackere@gmail.com" class="hover:text-cyan-400 transition">Email</a>
        </div>
      </div>

    </div>
  </footer>

  <!-- Vanilla JS Interactive Logic -->
  <script>
    // Set dynamic year
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Mobile menu toggle
    const toggleBtn = document.getElementById('mobile-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    toggleBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Code snippet copy handler
    function copyCodeSnippet() {
      const code = document.getElementById('code-block').innerText;
      navigator.clipboard.writeText(code).then(() => {
        const copyText = document.getElementById('copy-text');
        copyText.textContent = 'Copied!';
        setTimeout(() => {
          copyText.textContent = 'Copy';
        }, 2000);
      });
    }

    // Initialize Lucide Icons
    if (window.lucide) {
      lucide.createIcons();
    }
  </script>
</body>
</html>`;
}
