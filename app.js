/* ==========================================================================
   Mahbub Ul Alam Bhuiyan — Portfolio Interactive Runtime
   Zero external runtime dependencies · Verified GitHub & Vercel project data
   ========================================================================== */
(function () {
    'use strict';

    const STATS_URL = 'https://raw.githubusercontent.com/Mahbub0001/Mahbub0001/output/data/stats.json';
    const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // Verified snapshot from Mahbub0001/Mahbub0001 (output branch, 28 Dec 2026)
    const FALLBACK_STATS = {
        own_public_repos: 43,
        all_time_default_commits: 869,
        total_contribs_1y: 720,
        total_stars: 37,
        longest_streak: 17,
        active_days: 111,
        peak_window: 'Evening',
        peak_hour: 20,
        updated_label: '28 Dec 2026 · 14:08 UTC+6',
        monthly: [
            ['2026-01', 9], ['2026-02', 10], ['2026-03', 0], ['2026-04', 1],
            ['2026-05', 64], ['2026-06', 48], ['2026-07', 47], ['2026-08', 16],
            ['2026-09', 239], ['2026-10', 80], ['2026-11', 106], ['2026-12', 100]
        ],
        windows: [
            ['Morning', '06–12', 40, '#38bdf8'],
            ['Afternoon', '12–18', 160, '#2dd4bf'],
            ['Evening', '18–24', 356, '#a78bfa'],
            ['Night', '00–06', 138, '#f59e0b']
        ],
        top_langs: [
            { name: 'Python', count: 13, color: '#3b82f6' },
            { name: 'JavaScript', count: 10, color: '#eab308' },
            { name: 'TypeScript', count: 5, color: '#38bdf8' },
            { name: 'Jupyter Notebook', count: 5, color: '#f97316' },
            { name: 'HTML', count: 3, color: '#ef4444' },
            { name: 'Other', count: 5, color: '#64748b' }
        ]
    };

    // Bespoke SVG schematics (fast, zero-broken-image fallbacks & crisp architectural thumbnails)
    function makeSchematic(kind) {
        const themes = {
            ultron: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ULTRON v2.0.0 architecture visual">
                  <defs>
                    <linearGradient id="g-ultron" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#07111e"/><stop offset="100%" stop-color="#0f2538"/>
                    </linearGradient>
                  </defs>
                  <rect width="640" height="360" fill="url(#g-ultron)"/>
                  <g stroke="#2dd4bf" stroke-opacity="0.12" stroke-width="1">
                    <path d="M0 90 H640 M0 180 H640 M0 270 H640 M160 0 V360 M320 0 V360 M480 0 V360"/>
                  </g>
                  <circle cx="320" cy="175" r="98" fill="none" stroke="#2dd4bf" stroke-opacity="0.35" stroke-dasharray="6 6"/>
                  <circle cx="320" cy="175" r="68" fill="none" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.5"/>
                  <polygon points="320,108 370,136 370,198 320,236 270,198 270,136" fill="#0d2336" stroke="#2dd4bf" stroke-width="1.8"/>
                  <circle cx="298" cy="162" r="6" fill="#f59e0b"/>
                  <circle cx="342" cy="162" r="6" fill="#f59e0b"/>
                  <path d="M300 202 Q320 214 340 202" fill="none" stroke="#2dd4bf" stroke-width="2" stroke-linecap="round"/>
                  <g font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">
                    <rect x="34" y="54" width="138" height="44" rx="8" fill="#0e1b2c" stroke="#2dd4bf" stroke-opacity="0.5"/>
                    <text x="103" y="74" text-anchor="middle" fill="#2dd4bf">React 19 Studio</text>
                    <text x="103" y="90" text-anchor="middle" fill="#94a3b8" font-size="9">Ctrl+K · WebSocket</text>
                    <rect x="34" y="256" width="138" height="44" rx="8" fill="#0e1b2c" stroke="#38bdf8" stroke-opacity="0.5"/>
                    <text x="103" y="276" text-anchor="middle" fill="#38bdf8">Swarm Pool</text>
                    <text x="103" y="292" text-anchor="middle" fill="#94a3b8" font-size="9">Parallel DAG Agents</text>
                    <rect x="468" y="54" width="138" height="44" rx="8" fill="#0e1b2c" stroke="#f59e0b" stroke-opacity="0.55"/>
                    <text x="537" y="74" text-anchor="middle" fill="#f59e0b">Rust (PyO3)</text>
                    <text x="537" y="90" text-anchor="middle" fill="#94a3b8" font-size="9">Echo + 3D Avatar</text>
                    <rect x="468" y="256" width="138" height="44" rx="8" fill="#0e1b2c" stroke="#a78bfa" stroke-opacity="0.55"/>
                    <text x="537" y="276" text-anchor="middle" fill="#c4b5fd">Multi-LLM Vault</text>
                    <text x="537" y="292" text-anchor="middle" fill="#94a3b8" font-size="9">Fernet · Gemini Live</text>
                  </g>
                  <g stroke="#2dd4bf" stroke-opacity="0.45" stroke-width="1.4">
                    <line x1="172" y1="76" x2="250" y2="145"/>
                    <line x1="172" y1="278" x2="255" y2="210"/>
                    <line x1="468" y1="76" x2="390" y2="145"/>
                    <line x1="468" y1="278" x2="385" y2="210"/>
                  </g>
                  <text x="320" y="330" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">ULTRON v2.0.0 · 290+ TESTS · WINDOWS INSTALLER</text>
                </svg>`,
            biolens: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BioLens medical AI architecture visual">
                  <rect width="640" height="360" fill="#07151b"/>
                  <g font-family="JetBrains Mono, monospace" font-size="11">
                    <rect x="34" y="130" width="128" height="90" rx="10" fill="#0d222b" stroke="#2dd4bf" stroke-opacity="0.6"/>
                    <text x="98" y="166" text-anchor="middle" fill="#2dd4bf">Blood Smear</text>
                    <text x="98" y="185" text-anchor="middle" fill="#94a3b8" font-size="9">Malaria · Anemia · ALL</text>
                    <text x="98" y="202" text-anchor="middle" fill="#38bdf8" font-size="9">+ Chest X-Ray</text>
                    <rect x="218" y="70" width="196" height="58" rx="10" fill="#0d222b" stroke="#38bdf8" stroke-opacity="0.55"/>
                    <text x="316" y="96" text-anchor="middle" fill="#f1f5f9">MultiNet-A (w=0.334)</text>
                    <text x="316" y="114" text-anchor="middle" fill="#94a3b8" font-size="9">PoolFormer · MobileViT · XCiT</text>
                    <rect x="218" y="148" width="196" height="58" rx="10" fill="#0d222b" stroke="#2dd4bf" stroke-opacity="0.55"/>
                    <text x="316" y="174" text-anchor="middle" fill="#f1f5f9">MultiNet-B (w=0.333)</text>
                    <text x="316" y="192" text-anchor="middle" fill="#94a3b8" font-size="9">PoolFormer · MobileViT · ResNet101d</text>
                    <rect x="218" y="226" width="196" height="58" rx="10" fill="#0d222b" stroke="#a78bfa" stroke-opacity="0.55"/>
                    <text x="316" y="252" text-anchor="middle" fill="#f1f5f9">MultiNet-C (w=0.333)</text>
                    <text x="316" y="270" text-anchor="middle" fill="#94a3b8" font-size="9">PoolFormer · DenseNet169 · ResNet101d</text>
                    <rect x="470" y="130" width="136" height="90" rx="10" fill="#0d222b" stroke="#f59e0b" stroke-opacity="0.6"/>
                    <text x="538" y="164" text-anchor="middle" fill="#f59e0b">Grad-CAM XAI</text>
                    <text x="538" y="183" text-anchor="middle" fill="#cbd5e1" font-size="9">PDF Report</text>
                    <text x="538" y="200" text-anchor="middle" fill="#2dd4bf" font-size="9">&gt;96.5% Test Acc</text>
                  </g>
                  <g stroke="#2dd4bf" stroke-opacity="0.5" stroke-width="1.6">
                    <line x1="162" y1="160" x2="218" y2="99"/>
                    <line x1="162" y1="175" x2="218" y2="177"/>
                    <line x1="162" y1="190" x2="218" y2="255"/>
                    <line x1="414" y1="99" x2="470" y2="160"/>
                    <line x1="414" y1="177" x2="470" y2="175"/>
                    <line x1="414" y1="255" x2="470" y2="190"/>
                  </g>
                  <text x="320" y="328" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">BIOLENS · 3-STREAM FUSION MULTINET · 9 BACKBONES</text>
                </svg>`,
            latex: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LaTeX Studio split editor visual">
                  <rect width="640" height="360" fill="#0d1420"/>
                  <rect x="28" y="36" width="282" height="270" rx="10" fill="#131c2b" stroke="#2dd4bf" stroke-opacity="0.35"/>
                  <rect x="330" y="36" width="282" height="270" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
                  <g font-family="JetBrains Mono, monospace" font-size="10">
                    <text x="48" y="68" fill="#2dd4bf">\\documentclass[conference]{IEEEtran}</text>
                    <text x="48" y="96" fill="#94a3b8">\\section{Introduction}</text>
                    <text x="48" y="122" fill="#cbd5e1">Real-time Tectonic XeTeX</text>
                    <text x="48" y="144" fill="#cbd5e1">with SyncTeX + Bangla</text>
                    <rect x="40" y="158" width="258" height="22" rx="4" fill="#2dd4bf" fill-opacity="0.16"/>
                    <text x="48" y="173" fill="#2dd4bf">\\cite{mahbub2026studio}</text>
                    <text x="48" y="206" fill="#94a3b8">SHA-256 Disk-Sync Guard</text>
                    <text x="48" y="232" fill="#38bdf8">Overleaf ZIP Export Ready</text>
                  </g>
                  <g font-family="Space Grotesk, sans-serif">
                    <text x="471" y="76" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">Vector PDF Preview</text>
                    <rect x="358" y="96" width="226" height="10" rx="3" fill="#cbd5e1"/>
                    <rect x="358" y="116" width="204" height="8" rx="3" fill="#e2e8f0"/>
                    <rect x="358" y="132" width="218" height="8" rx="3" fill="#e2e8f0"/>
                    <rect x="358" y="154" width="110" height="20" rx="4" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488"/>
                    <text x="413" y="168" text-anchor="middle" fill="#0d9488" font-size="9" font-weight="600">Double-click Sync</text>
                    <rect x="358" y="192" width="226" height="72" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
                    <text x="471" y="232" text-anchor="middle" fill="#475569" font-size="11">PDF.js · Zero blob: URLs</text>
                  </g>
                  <text x="320" y="336" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">LATEX STUDIO · TECTONIC XETEX · ~0.3–2.5s COMPILE</text>
                </svg>`,
            rentledger: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RentLedger BD backend and MCP architecture visual">
                  <rect width="640" height="360" fill="#0b1320"/>
                  <g font-family="JetBrains Mono, monospace" font-size="11">
                    <rect x="30" y="64" width="160" height="70" rx="10" fill="#132033" stroke="#2dd4bf" stroke-opacity="0.55"/>
                    <text x="110" y="95" text-anchor="middle" fill="#2dd4bf">FastAPI /api/v1</text>
                    <text x="110" y="114" text-anchor="middle" fill="#94a3b8" font-size="9">Argon2 · JWT · RBAC</text>
                    <rect x="240" y="64" width="160" height="70" rx="10" fill="#132033" stroke="#38bdf8" stroke-opacity="0.55"/>
                    <text x="320" y="95" text-anchor="middle" fill="#38bdf8">Booking Engine</text>
                    <text x="320" y="114" text-anchor="middle" fill="#94a3b8" font-size="9">409 Conflict · BDT Math</text>
                    <rect x="450" y="64" width="160" height="70" rx="10" fill="#132033" stroke="#a78bfa" stroke-opacity="0.55"/>
                    <text x="530" y="95" text-anchor="middle" fill="#c4b5fd">MCP Server</text>
                    <text x="530" y="114" text-anchor="middle" fill="#94a3b8" font-size="9">HTTP /mcp + stdio</text>
                    <rect x="120" y="200" width="180" height="76" rx="10" fill="#132033" stroke="#f59e0b" stroke-opacity="0.55"/>
                    <text x="210" y="232" text-anchor="middle" fill="#f59e0b">PostgreSQL 16</text>
                    <text x="210" y="250" text-anchor="middle" fill="#94a3b8" font-size="9">pgvector · 7 Tables</text>
                    <text x="210" y="266" text-anchor="middle" fill="#cbd5e1" font-size="9">Alembic Migrations</text>
                    <rect x="340" y="200" width="180" height="76" rx="10" fill="#132033" stroke="#2dd4bf" stroke-opacity="0.55"/>
                    <text x="430" y="232" text-anchor="middle" fill="#2dd4bf">Bilingual AI Agent</text>
                    <text x="430" y="250" text-anchor="middle" fill="#94a3b8" font-size="9">BN/EN MiniLM-384d RAG</text>
                    <text x="430" y="266" text-anchor="middle" fill="#cbd5e1" font-size="9">Groq → Gemini Fallback</text>
                  </g>
                  <g stroke="#2dd4bf" stroke-opacity="0.45" stroke-width="1.5">
                    <line x1="190" y1="99" x2="240" y2="99"/>
                    <line x1="400" y1="99" x2="450" y2="99"/>
                    <line x1="280" y1="134" x2="210" y2="200"/>
                    <line x1="360" y1="134" x2="430" y2="200"/>
                    <line x1="500" y1="134" x2="460" y2="200"/>
                  </g>
                  <text x="320" y="328" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">RENTLEDGER BD · B2B RENTAL SAAS · BANGLADESH</text>
                </svg>`,
            aurora: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project Aurora orbital simulation visual">
                  <defs>
                    <radialGradient id="g-sun" cx="25%" cy="50%" r="70%">
                      <stop offset="0%" stop-color="#1e3a5f"/><stop offset="100%" stop-color="#050912"/>
                    </radialGradient>
                  </defs>
                  <rect width="640" height="360" fill="url(#g-sun)"/>
                  <circle cx="150" cy="180" r="32" fill="#f59e0b" opacity="0.9"/>
                  <ellipse cx="320" cy="180" rx="235" ry="96" fill="none" stroke="#38bdf8" stroke-opacity="0.35" stroke-dasharray="5 5"/>
                  <ellipse cx="320" cy="180" rx="158" ry="64" fill="none" stroke="#2dd4bf" stroke-opacity="0.5"/>
                  <circle cx="478" cy="180" r="14" fill="#38bdf8"/>
                  <circle cx="385" cy="100" r="18" fill="#ef4444" opacity="0.85"/>
                  <path d="M180 180 Q320 55 468 175" fill="none" stroke="#2dd4bf" stroke-width="2.4"/>
                  <circle cx="325" cy="116" r="5" fill="#ffffff"/>
                  <text x="320" y="326" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#94a3b8">PROJECT AURORA · NASA SPACE APPS 2026 · THREE.JS</text>
                </svg>`,
            nasaapi: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NASA Mission Data API endpoints visual">
                  <rect width="640" height="360" fill="#09111f"/>
                  <g font-family="JetBrains Mono, monospace" font-size="12">
                    <rect x="44" y="54" width="552" height="44" rx="8" fill="#101d30" stroke="#38bdf8" stroke-opacity="0.4"/>
                    <text x="64" y="81" fill="#2dd4bf">GET</text><text x="108" y="81" fill="#f1f5f9">/asteroids/{designation}</text><text x="576" y="81" text-anchor="end" fill="#64748b" font-size="10">JPL SBDB</text>
                    <rect x="44" y="112" width="552" height="44" rx="8" fill="#101d30" stroke="#38bdf8" stroke-opacity="0.35"/>
                    <text x="64" y="139" fill="#2dd4bf">GET</text><text x="108" y="139" fill="#f1f5f9">/mission-design/porkchop</text><text x="576" y="139" text-anchor="end" fill="#64748b" font-size="10">Lambert Δv</text>
                    <rect x="44" y="170" width="552" height="44" rx="8" fill="#101d30" stroke="#38bdf8" stroke-opacity="0.35"/>
                    <text x="64" y="197" fill="#2dd4bf">GET</text><text x="108" y="197" fill="#f1f5f9">/ephemeris/spacecraft/{mission}</text><text x="576" y="197" text-anchor="end" fill="#64748b" font-size="10">JPL Horizons</text>
                    <rect x="44" y="228" width="552" height="44" rx="8" fill="#101d30" stroke="#f59e0b" stroke-opacity="0.35"/>
                    <text x="64" y="255" fill="#f59e0b">GET</text><text x="108" y="255" fill="#f1f5f9">/close-approaches</text><text x="576" y="255" text-anchor="end" fill="#64748b" font-size="10">JPL CAD Radar</text>
                  </g>
                  <text x="320" y="326" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">NASA MISSION DATA API · FASTAPI + LRU CACHE</text>
                </svg>`,
            novamart: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NovaMart MERN E-commerce visual">
                  <rect width="640" height="360" fill="#0d1523"/>
                  <rect x="44" y="42" width="552" height="252" rx="12" fill="#131f33" stroke="#2dd4bf" stroke-opacity="0.35"/>
                  <rect x="64" y="64" width="160" height="190" rx="8" fill="#0e1726" stroke="#334155"/>
                  <rect x="242" y="64" width="160" height="190" rx="8" fill="#0e1726" stroke="#334155"/>
                  <rect x="420" y="64" width="156" height="190" rx="8" fill="#0e1726" stroke="#2dd4bf" stroke-opacity="0.55"/>
                  <text x="144" y="160" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#cbd5e1" font-size="13" font-weight="600">Catalog</text>
                  <text x="322" y="160" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#cbd5e1" font-size="13" font-weight="600">Admin Panel</text>
                  <text x="498" y="152" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#2dd4bf" font-size="13" font-weight="600">NovaBot AI</text>
                  <text x="498" y="174" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#94a3b8" font-size="9">Catalog-Aware</text>
                  <text x="320" y="328" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">NOVAMART · MONGODB · EXPRESS · REACT 18 · NODE.JS</text>
                </svg>`,
            docforge: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DocForge Office document conversion visual">
                  <rect width="640" height="360" fill="#0e1420"/>
                  <g font-family="JetBrains Mono, monospace" font-size="12" fill="#f1f5f9">
                    <rect x="48" y="96" width="132" height="130" rx="10" fill="#172235" stroke="#38bdf8" stroke-opacity="0.6"/>
                    <text x="114" y="156" text-anchor="middle">DOCX / PPTX</text>
                    <text x="114" y="178" text-anchor="middle" fill="#94a3b8" font-size="10">XLSX / PDF / IMG</text>
                    <rect x="242" y="96" width="156" height="130" rx="10" fill="#172235" stroke="#2dd4bf" stroke-opacity="0.7"/>
                    <text x="320" y="148" text-anchor="middle" fill="#2dd4bf">DocForge Core</text>
                    <text x="320" y="168" text-anchor="middle" fill="#94a3b8" font-size="9">LibreOffice · OCR</text>
                    <text x="320" y="184" text-anchor="middle" fill="#94a3b8" font-size="9">ben+eng · COM</text>
                    <rect x="460" y="96" width="132" height="130" rx="10" fill="#172235" stroke="#f59e0b" stroke-opacity="0.6"/>
                    <text x="526" y="150" text-anchor="middle" fill="#f59e0b">Web + Desktop</text>
                    <text x="526" y="170" text-anchor="middle" fill="#94a3b8" font-size="9">Vercel Services</text>
                    <text x="526" y="186" text-anchor="middle" fill="#94a3b8" font-size="9">Electron .exe</text>
                  </g>
                  <path d="M180 161 H242 M398 161 H460" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="4 4"/>
                  <text x="320" y="326" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">DOCFORGE OFFICE · NEXT.JS 16 + FASTAPI + ELECTRON</text>
                </svg>`,
            edubridge: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EduBridge MOOC platform visual">
                  <rect width="640" height="360" fill="#0b1521"/>
                  <g font-family="JetBrains Mono, monospace" font-size="11">
                    <rect x="48" y="88" width="160" height="156" rx="10" fill="#132132" stroke="#2dd4bf" stroke-opacity="0.5"/>
                    <text x="128" y="150" text-anchor="middle" fill="#2dd4bf">Students</text>
                    <text x="128" y="170" text-anchor="middle" fill="#94a3b8" font-size="9">Courses · Quizzes</text>
                    <text x="128" y="186" text-anchor="middle" fill="#94a3b8" font-size="9">Certificates</text>
                    <rect x="240" y="88" width="160" height="156" rx="10" fill="#132132" stroke="#38bdf8" stroke-opacity="0.5"/>
                    <text x="320" y="150" text-anchor="middle" fill="#38bdf8">Instructors</text>
                    <text x="320" y="170" text-anchor="middle" fill="#94a3b8" font-size="9">Modules · Grading</text>
                    <text x="320" y="186" text-anchor="middle" fill="#94a3b8" font-size="9">Announcements</text>
                    <rect x="432" y="88" width="160" height="156" rx="10" fill="#132132" stroke="#a78bfa" stroke-opacity="0.5"/>
                    <text x="512" y="150" text-anchor="middle" fill="#c4b5fd">FastAPI + Firebase</text>
                    <text x="512" y="170" text-anchor="middle" fill="#94a3b8" font-size="9">Auth + Firestore</text>
                    <text x="512" y="186" text-anchor="middle" fill="#94a3b8" font-size="9">Graded Cert Gate</text>
                  </g>
                  <text x="320" y="326" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">EDUBRIDGE · FULL-STACK MOOC · EDTE PLATFORM</text>
                </svg>`,
            explainer: `
                <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bangla Page Explainer visual">
                  <rect width="640" height="360" fill="#0d1522"/>
                  <rect x="44" y="54" width="320" height="230" rx="10" fill="#141e30" stroke="#334155"/>
                  <rect x="380" y="54" width="216" height="230" rx="10" fill="#132231" stroke="#2dd4bf" stroke-opacity="0.6"/>
                  <text x="488" y="96" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#2dd4bf" font-size="13" font-weight="700">Bangla Side Panel</text>
                  <text x="488" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#cbd5e1" font-size="10">BM25 → Lazy Embed</text>
                  <text x="488" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#94a3b8" font-size="10">NDJSON Stream [1][2]</text>
                  <text x="488" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#f59e0b" font-size="10">90%+ Quota Saved</text>
                  <text x="320" y="326" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">BANGLA PAGE EXPLAINER · MV3 + GEMINI 2.5 FLASH</text>
                </svg>`
        };
        return themes[kind] || themes.ultron;
    }

    // Curated Projects (100% verified from Mahbub0001 GitHub & Vercel deployments)
    const PROJECTS = [
        {
            id: 'ultron',
            tier: 'flagship',
            category: 'ai',
            categoryLabel: 'AI & Agents',
            year: '2026',
            stars: 1,
            title: 'ULTRON v2.0.0',
            subtitle: 'Autonomous Multi-Agent AI Desktop OS',
            shortDesc: 'Hybrid Python + Rust (PyO3) desktop & mobile AI OS with a React 19 Studio, 3D holographic viseme avatar, custom parallel agents, encrypted multi-provider vault, Gemini Live voice, and wireless Android ADB control.',
            fullDesc: 'ULTRON is a standalone enterprise-grade personal AI operating system engineered for real-time voice interaction, parallel multi-agent execution, and desktop/browser/Android automation. Its v2.0.0 release replaced the legacy monolith with a React 19 + TypeScript Studio UI and introduced a compiled Rust PyO3 native accelerator with pure-Python fallback.',
            highlights: [
                'Custom parallel agent pool (Swarm Supervisor, concurrency 1–16, file locks, pause/resume/retry) and reusable DAG workflow templates.',
                'Hybrid Python + Rust (ultron_native PyO3) backend accelerating acoustic echo suppression and 3D MediaPipe wireframe avatar projection.',
                'Multi-provider LLM router & Fernet-encrypted secret vault supporting Gemini Live, FreeLLMAPI, OpenAI, OpenRouter, Groq, Anthropic, and Ollama.',
                'Enterprise governance: RBAC tool allow-lists, directory sandboxes, Human-in-the-Loop approvals, undo stack, JSONL audit logs, and 290+ automated tests.',
                'Packaged Windows desktop installer (ultron_nibir.exe) and portable archive distributed via GitHub Releases.'
            ],
            tags: ['Python', 'Rust', 'React', 'TypeScript', 'FastAPI', 'Gemini Live'],
            github: 'https://github.com/Mahbub0001/ULTRON-Multi_Agent_Desktop_Assistant-',
            live: 'https://github.com/Mahbub0001/ULTRON-Multi_Agent_Desktop_Assistant-/releases/tag/v2.0.0',
            liveLabel: 'Release v2.0.0',
            schematic: 'ultron'
        },
        {
            id: 'biolens',
            tier: 'flagship',
            category: 'ai',
            categoryLabel: 'AI & Agents · Capstone',
            year: '2026',
            stars: 1,
            title: 'BioLens',
            subtitle: 'Explainable Medical Image Diagnosis AI',
            shortDesc: 'Full-stack clinical decision support system screening blood smears (Malaria, Anemia, ALL) and chest X-rays (Pneumonia, TB) with a 9-backbone 3-Stream Fusion MultiNet ensemble, Grad-CAM heatmaps, and automated PDF reports.',
            fullDesc: 'Built as a capstone diagnostic AI platform, BioLens delivers explainable disease screening across 8 canonical blood smear classes and 3 chest radiograph classes. It uses a dual-runtime architecture supporting both 100% local offline PyTorch inference and cloud GPU offloading via Hugging Face Spaces.',
            highlights: [
                '3-Stream Fusion MultiNet ensemble combining 9 vision backbones (PoolFormer, MobileViT, XCiT, ResNet101d, DenseNet169) with weighted Softmax voting (>96.5% test accuracy).',
                'Domain Routing ConvNet + Laplacian blur check validates uploaded medical imagery before running inference.',
                'Grad-CAM visual heatmaps blended with raw slides for transparent clinical interpretation.',
                'Automated ReportLab PDF diagnostic report generation (single & comprehensive multi-disease blood panel), Supabase PostgreSQL history, and Cloudinary CDN storage.',
                'Deployed with React 18 + Vite on Vercel, containerized FastAPI on Render, and Docker Compose parity.'
            ],
            tags: ['PyTorch', 'FastAPI', 'React', 'Grad-CAM', 'Supabase', 'Docker'],
            github: 'https://github.com/Mahbub0001/Medical_Image_Diagnosis_System-Microscopic-X-ray-Image-',
            live: 'https://mahbub-medi-ai.vercel.app/',
            liveLabel: 'Live Demo',
            image: 'https://raw.githubusercontent.com/Mahbub0001/Medical_Image_Diagnosis_System-Microscopic-X-ray-Image-/main/paper/dashboard.jpeg',
            imageAlt: 'BioLens explainable medical image diagnosis AI dashboard',
            schematic: 'biolens'
        },
        {
            id: 'latex-studio',
            tier: 'flagship',
            category: 'tools',
            categoryLabel: 'Developer Tools',
            year: '2026',
            stars: 6,
            title: 'LaTeX Studio',
            subtitle: 'Real-Time XeTeX IDE & Plugin for Google Antigravity',
            shortDesc: 'Overleaf-inspired local AI LaTeX workspace with ~0.3–2.5s Tectonic XeTeX compilation, sandbox-safe PDF.js vector preview, SyncTeX double-click jump, Bangla Unicode rendering, and SHA-256 disk-sync conflict protection.',
            fullDesc: 'Most starred open-source project on my GitHub (6 stars). LaTeX Studio brings a fast, offline-first, Overleaf-like academic writing experience directly into Google Antigravity\'s side panel and browser without multi-gigabyte TeX installs or silent file overwrites.',
            highlights: [
                'Instant Tectonic XeTeX compilation (~0.3–2.5s) with silent Windows execution and offline-first package caching.',
                'Inlined PDF.js worker (zero blob: URLs) for reliable selectable vector PDF previews inside sandboxed iframes.',
                'Overleaf-style inverse search (PDF double-click jumps to and highlights matching source line) via SyncTeX + context-weighted offline matcher.',
                'Automatic Unicode Bengali rendering hook for IEEEtran/article/report projects without manual preamble edits.',
                'SHA-256 disk-sync polling with HTTP 409 conflict guard, MCP tool integration, dynamic multi-file tabs, and clean Overleaf ZIP export.'
            ],
            tags: ['Python', 'FastAPI', 'MCP', 'PDF.js', 'XeTeX', 'SyncTeX'],
            github: 'https://github.com/Mahbub0001/antigravity-latex-studio',
            live: 'https://github.com/Mahbub0001/antigravity-latex-studio#one-paste-setup-for-antigravity',
            liveLabel: 'Guide',
            image: 'https://raw.githubusercontent.com/Mahbub0001/antigravity-latex-studio/main/assets/preview.png',
            imageAlt: 'LaTeX Studio for Google Antigravity split-screen editor and vector PDF preview',
            schematic: 'latex'
        },
        {
            id: 'rentledger',
            tier: 'flagship',
            category: 'backend',
            categoryLabel: 'Full-Stack & Backend',
            year: '2026',
            stars: 0,
            title: 'RentLedger BD',
            subtitle: 'Equipment Rental Ledger, RAG & MCP Server',
            shortDesc: 'Production-grade FastAPI + PostgreSQL (pgvector) SaaS backend for Bangladesh event rental shops featuring double-booking prevention, deterministic BDT deposit math, bilingual Bangla/English AI chat, and dual HTTP/stdio MCP server.',
            fullDesc: 'Engineered to replace error-prone paper ledgers and WhatsApp agreements for sound, lighting, camera, and catering rental shops in Bangladesh. Combines strict transactional booking logic with multilingual policy RAG and official MCP integration.',
            highlights: [
                'Async SQLAlchemy 2.0 + Alembic migrations across 7 normalized PostgreSQL 16 tables with pgvector embeddings.',
                'Live date-range availability engine returning HTTP 409 Conflict on weekend overbooking, plus exact BDT late-fee & deposit refund settlement ledger.',
                'Argon2 password hashing + HS256 JWT with per-request DB-backed RBAC (admin vs staff).',
                'Dedicated FastEmbed microservice (384-dim multilingual MiniLM-L12-v2) powering Bangla/English policy RAG + Groq → Gemini tool-calling fallback.',
                'Official MCP server exposed via both POST /mcp (JSON-RPC 2.0) and stdio with 3 tools, 1 resource, and 1 dispute-helper prompt.'
            ],
            tags: ['FastAPI', 'PostgreSQL', 'pgvector', 'RAG', 'MCP', 'Docker'],
            github: 'https://github.com/Mahbub0001/rentledger-bd',
            live: 'https://rentledger-bd.vercel.app/',
            liveLabel: 'Live Demo',
            schematic: 'rentledger'
        },
        {
            id: 'aurora',
            tier: 'selected',
            category: 'edtech',
            categoryLabel: 'EdTech & Space',
            year: '2026',
            stars: 0,
            title: 'Project Aurora',
            subtitle: 'NASA Space Apps Challenge 2026 · Team MathaiBlock',
            shortDesc: 'Interactive 3D WebGL (Three.js) space mission engineering simulator modeling Tsiolkovsky Δv tradeoffs, 6-stage flight ops, 4-player multi-crew mode, and live NASA telemetry with offline PDS fallback.',
            fullDesc: 'Created with Team MathaiBlock for the NASA Space Apps Challenge 2026. Players configure 9 spacecraft subsystems under realistic NASA mission budgets, fly 6-stage campaigns to Earth/LEO, Moon, Mars, Asteroid Belt, and Europa, and examine real spectroscopy datasets.',
            highlights: [
                'Interactive Three.js 3D flight simulation with procedural Web Audio API soundscapes and half-resolution bloom.',
                '9 configurable subsystems balancing wet mass, cost caps, and ideal Δv via the Tsiolkovsky rocket equation.',
                '4-player collaborative multi-crew mode with GO/NO-GO roll-call and specialized stations.',
                'Backed by custom NASA Mission Data API microservice plus embedded verified NASA PDS offline cache.',
                'Verified with an automated Node.js test suite (131 passed / 0 failed).'
            ],
            tags: ['JavaScript', 'Three.js', 'REST API', 'Web Audio'],
            github: 'https://github.com/Mahbub0001/mission-forge-project-aurora',
            live: 'https://mission-forge-project-aurora-taupe.vercel.app/',
            liveLabel: 'Play Live',
            schematic: 'aurora'
        },
        {
            id: 'nasa-api',
            tier: 'selected',
            category: 'backend',
            categoryLabel: 'Backend & APIs',
            year: '2026',
            stars: 0,
            title: 'NASA Mission Data API',
            subtitle: 'Scientific REST Microservice & Orbital Proxy',
            shortDesc: 'FastAPI REST backend unifying NASA JPL SBDB, CAD close-approach radar, Mission Design Lambert Porkchop plots, Horizons 3D ephemeris vectors, and NSSDC NEAR telemetry with LRU caching.',
            fullDesc: 'Built to eliminate CORS barriers, heterogeneous formats, and rate limits across NASA/JPL solar system services so web simulators and 3D games can query live astronomical telemetry reliably.',
            highlights: [
                'Unifies 6 official upstream NASA/JPL services into clean CORS-enabled JSON endpoints.',
                'Thread-safe in-memory LRU cache with stale fallback for resilience against upstream latency.',
                'Full interactive Swagger UI (/docs), ReDoc (/redoc), and OpenAPI JSON schema deployed on Vercel.'
            ],
            tags: ['Python', 'FastAPI', 'REST API', 'Vercel'],
            github: 'https://github.com/Mahbub0001/nasa-mission-data-api',
            live: 'https://nasa-mission-data-api.vercel.app/',
            liveLabel: 'Live API',
            schematic: 'nasaapi'
        },
        {
            id: 'novamart',
            tier: 'selected',
            category: 'backend',
            categoryLabel: 'Full-Stack',
            year: '2026',
            stars: 3,
            title: 'NovaMart',
            subtitle: 'Full-Stack MERN E-Commerce + NovaBot AI',
            shortDesc: 'Production-style shopping platform with JWT + bcrypt auth, filtering, wishlist, cart/checkout, order tracking, admin management dashboard, and the catalog-aware NovaBot assistant.',
            fullDesc: 'Second-most starred repository on my GitHub (3 stars). A complete monorepo MERN application engineered with responsive React 18 + Tailwind UI, Framer Motion transitions, role-protected admin dashboards, and an embedded shopping assistant.',
            highlights: [
                'Customer & Admin workflows: authentication, product search/filters, cart, checkout, wishlist, order tracking, and inventory CRUD.',
                'NovaBot floating shopping assistant grounded in catalog data for need/budget recommendations.',
                'Clean React Context state architecture + Express MVC API with Mongoose validation and dark/light theming.'
            ],
            tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
            github: 'https://github.com/Mahbub0001/E-commerce-MERN-',
            live: 'https://nibir-bhuiyan-ecommerce-projects.vercel.app/',
            liveLabel: 'Live Demo',
            schematic: 'novamart'
        },
        {
            id: 'docforge',
            tier: 'selected',
            category: 'tools',
            categoryLabel: 'Developer Tools',
            year: '2026',
            stars: 0,
            title: 'DocForge Office',
            subtitle: 'Web + Offline Desktop Document Conversion Suite',
            shortDesc: 'Unified Next.js 16 + Python 3.14 FastAPI + Electron toolbox for DOCX/PPTX/XLSX/PDF conversions, hybrid Bangla/English OCR, password unlock, and PDF utilities via Vercel Services & local COM.',
            fullDesc: 'DocForge runs from a single codebase both on Vercel (using Vercel Services with containerized LibreOffice, Tesseract ben+eng, RapidOCR, and Private Vercel Blob) and as an installable offline Electron desktop app leveraging Windows Microsoft Office COM automation.',
            highlights: [
                'Supports Office↔PDF, editable DOCX/PDF→PPTX pagination, Merge/Split/Compress PDF, and encrypted OOXML/PDF unlock.',
                'Hybrid OCR with RapidOCR + Tesseract (Bangla & English) and Noto Bangla fonts bundled in Docker.',
                'Ephemeral session-scoped HMAC cookies with 20-minute TTL auto-cleanup and GitHub Actions installer CI (.exe & .AppImage).'
            ],
            tags: ['Next.js', 'FastAPI', 'Docker', 'Electron', 'Python'],
            github: 'https://github.com/Mahbub0001/docforge-office',
            live: 'https://docforge-office.vercel.app/',
            liveLabel: 'Live App',
            schematic: 'docforge'
        },
        {
            id: 'bangla-explainer',
            tier: 'selected',
            category: 'ai',
            categoryLabel: 'AI & Agents',
            year: '2026',
            stars: 1,
            title: 'Bangla Page Explainer',
            subtitle: 'Cross-Browser AI RAG Extension (MV3)',
            shortDesc: 'Explain any webpage in fluent Bangla with on-demand BM25 + lazy Gemini embeddings (90%+ quota savings), NDJSON token streaming, and clickable inline source citations.',
            fullDesc: 'A Manifest V3 browser extension for Chrome, Edge, Brave, and Firefox paired with a FastAPI + LangChain + Gemini 2.5 Flash backend. Pages are indexed strictly on demand with ephemeral TTL memory storage and sensitive-page protections.',
            highlights: [
                'Lazy hybrid embedding pipeline: BM25 pre-filters top-12 candidate chunks before calling Gemini Embeddings, saving 90%+ API quota.',
                'Recursive Bangla Danda chunking, NDJSON streaming responses, and jump-to-passage citation chips.',
                'Zero background tracking, automatic password/login-page blocking, pure XSS-safe DOM rendering, and 25 passing pytest tests.'
            ],
            tags: ['JavaScript', 'FastAPI', 'LangChain', 'RAG', 'Gemini Live'],
            github: 'https://github.com/Mahbub0001/page-explainer-bangla',
            live: 'https://github.com/Mahbub0001/page-explainer-bangla#quick-start',
            liveLabel: 'Guide',
            image: 'https://raw.githubusercontent.com/Mahbub0001/page-explainer-bangla/main/assets/demo.png',
            imageAlt: 'Bangla Page Explainer Chrome extension explaining a technical article in Bengali',
            schematic: 'explainer'
        },
        {
            id: 'edubridge',
            tier: 'selected',
            category: 'edtech',
            categoryLabel: 'EdTech & Full-Stack',
            year: '2026',
            stars: 1,
            title: 'EduBridge',
            subtitle: 'Full-Stack MOOC & Learning Management Platform',
            shortDesc: 'Role-based LMS built with React + TypeScript, FastAPI, and Firebase Auth/Firestore supporting courses, modules, quizzes, assignments, and grading-gated certificates.',
            fullDesc: 'Directly aligned with my Educational Technology and Engineering degree at UFTB. EduBridge connects students, instructors, and admins in a structured blended-learning platform deployed across Vercel (frontend) and Render (FastAPI backend).',
            highlights: [
                'Student, Instructor, and Admin workflows backed by Firebase Authentication and Cloud Firestore.',
                'Structured courses, modules, lessons, quizzes, assignments, announcements, and grading-gated completion certificates.',
                'Idempotent database seed script and graceful wake-up health checks for free-tier cloud deployment.'
            ],
            tags: ['TypeScript', 'React', 'FastAPI', 'Firebase'],
            github: 'https://github.com/Mahbub0001/EduBridge',
            live: 'https://edu-bridge-ecru.vercel.app/',
            liveLabel: 'Live Demo',
            schematic: 'edubridge'
        }
    ];

    const ARCHIVE_PROJECTS = [
        { name: 'Kotha Barta (কথাবার্তা)', cat: 'WebRTC · Chat', desc: 'Full-stack real-time messaging app with React 19, TypeScript, Supabase Realtime, voice messages, reactions, and peer-to-peer WebRTC calls.', repo: 'https://github.com/Mahbub0001/Social_messeging_platform', live: 'https://mahbub-social-messeging-platform.vercel.app/' },
        { name: 'Napkin Visuals Skill', cat: 'Agent Skill', desc: 'Zero-dependency MIT-licensed universal AI agent skill for diagrams, flowcharts, and slide visuals via Napkin API v1.2.2 with CI across 3 OSes.', repo: 'https://github.com/Mahbub0001/napkin-visuals-skill' },
        { name: 'RAG PDF QA', cat: 'AI · RAG', desc: 'End-to-end PDF question answering using FastAPI, Streamlit, LangChain, FAISS vector index, Hugging Face embeddings, and Groq.', repo: 'https://github.com/Mahbub0001/RAG_QA' },
        { name: 'UFTB Math Club Quiz', cat: 'EdTech · WS', desc: 'Kahoot-inspired live classroom quiz platform built with FastAPI WebSockets, SQLAlchemy, and React + Vite.', repo: 'https://github.com/Mahbub0001/realtime_quiz_web', live: 'https://uftb-math-club-quiz.vercel.app/' },
        { name: 'UniCloud', cat: 'Cloud · DevOps', desc: 'Educational cloud storage & assignment portal using React, Express, MongoDB, AWS LocalStack (S3, Lambda, DynamoDB), WAF, and Docker.', repo: 'https://github.com/Mahbub0001/UniCloud' },
        { name: 'Noor Clock', cat: 'Android · Kotlin', desc: 'Islamic prayer companion, smart alarm clock & checklist app in 100% Kotlin, Jetpack Compose (M3), Room DB, and Coroutines.', repo: 'https://github.com/Mahbub0001/noor_clock' },
        { name: 'Crop Recommendation ML', cat: 'ML · Notebook', desc: 'Random Forest classifier recommending 22 crops from NPK & weather inputs (99.32% test accuracy) with Gradio UI.', repo: 'https://github.com/Mahbub0001/Crop_prediction_model' },
        { name: 'Fake News Detection ML', cat: 'NLP · ML', desc: 'TF-IDF + XGBoost classifier trained on 44,898 articles (99.69% accuracy) with interactive Gradio interface.', repo: 'https://github.com/Mahbub0001/Fake_news_predictive_model' },
        { name: 'Hospital Management System', cat: 'Django', desc: 'Full-stack Django + DRF system covering patients, doctors, appointments, prescriptions, billing, and Chart.js dashboards.', repo: 'https://github.com/Mahbub0001/Hospital_Management_System' }
    ];

    const SKILL_GROUPS = [
        {
            cat: 'ai',
            icon: 'fa-brain',
            title: 'AI, Multi-Agent & Deep Learning',
            skills: [
                { name: 'PyTorch', filter: 'PyTorch' },
                { name: 'LangChain', filter: 'LangChain' },
                { name: 'RAG', filter: 'RAG' },
                { name: 'MCP', filter: 'MCP' },
                { name: 'Gemini Live', filter: 'Gemini Live' },
                { name: 'Grad-CAM', filter: 'Grad-CAM' },
                { name: 'Scikit-learn', filter: '' },
                { name: 'XGBoost', filter: '' },
                { name: 'OpenCV', filter: '' },
                { name: 'FAISS', filter: '' }
            ]
        },
        {
            cat: 'backend',
            icon: 'fa-server',
            title: 'Backend, Systems & Databases',
            skills: [
                { name: 'Python', filter: 'Python' },
                { name: 'FastAPI', filter: 'FastAPI' },
                { name: 'Rust', filter: 'Rust' },
                { name: 'Node.js', filter: 'Node.js' },
                { name: 'Express', filter: 'Express' },
                { name: 'Django', filter: '' },
                { name: 'PostgreSQL', filter: 'PostgreSQL' },
                { name: 'pgvector', filter: 'pgvector' },
                { name: 'MongoDB', filter: 'MongoDB' },
                { name: 'Supabase', filter: 'Supabase' },
                { name: 'Firebase', filter: 'Firebase' }
            ]
        },
        {
            cat: 'frontend',
            icon: 'fa-desktop',
            title: 'Frontend, 3D & Mobile',
            skills: [
                { name: 'React', filter: 'React' },
                { name: 'Next.js', filter: 'Next.js' },
                { name: 'TypeScript', filter: 'TypeScript' },
                { name: 'JavaScript', filter: 'JavaScript' },
                { name: 'Tailwind CSS', filter: 'Tailwind CSS' },
                { name: 'Three.js', filter: 'Three.js' },
                { name: 'PDF.js', filter: 'PDF.js' },
                { name: 'Web Audio', filter: 'Web Audio' },
                { name: 'Kotlin / Compose', filter: '' },
                { name: 'Flutter / Dart', filter: '' }
            ]
        },
        {
            cat: 'devops',
            icon: 'fa-gears',
            title: 'DevOps, Cloud & Tooling',
            skills: [
                { name: 'Docker', filter: 'Docker' },
                { name: 'Vercel', filter: 'Vercel' },
                { name: 'Electron', filter: 'Electron' },
                { name: 'XeTeX', filter: 'XeTeX' },
                { name: 'SyncTeX', filter: 'SyncTeX' },
                { name: 'REST API', filter: 'REST API' },
                { name: 'Git & GitHub Actions', filter: '' },
                { name: 'Render', filter: '' },
                { name: 'Linux', filter: '' },
                { name: 'Playwright', filter: '' }
            ]
        }
    ];

    const CERTS = [
        { src: 'ai.jpg', caption: 'Advanced Certification in AI & Deep Learning — WINGS THE DIGITAL WORLD (Spring 2025)' },
        { src: 'Wadhwani Foundation Certificate - 654b9062196de8ddecf1cd93 (1)_page-0001.jpg', caption: '21st Century Employability Skilling Program (Intermediate) — Wadhwani Foundation (Nov 08, 2023)' },
        { src: '653bc943b11a5fcadb0ae1f9_page-0001.jpg', caption: 'Pathway to Software Engineering — Bohubrihi (Oct 27, 2023)' }
    ];

    // State
    let state = {
        category: 'all',
        search: '',
        skill: '',
        view: 'grid',
        skillTab: 'all',
        filteredIds: PROJECTS.map(p => p.id),
        modalIdx: 0,
        lastFocus: null,
        cmdSelected: 0,
        cmdItems: []
    };

    // Helpers
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s || '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

    function showToast(msg) {
        const box = $('toast-container');
        if (!box) return;
        const el = document.createElement('div');
        el.className = 'toast';
        el.innerHTML = `<i class="fas fa-check-circle" aria-hidden="true"></i><span>${esc(msg)}</span>`;
        box.appendChild(el);
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 2600);
    }

    function copyText(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => showToast(label || `Copied: ${text}`))
                .catch(() => fallbackCopy(text, label));
        } else {
            fallbackCopy(text, label);
        }
    }

    function fallbackCopy(text, label) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast(label || `Copied: ${text}`);
        } catch {
            showToast('Select and copy manually');
        }
        ta.remove();
    }

    // Theme management
    function syncThemeIcons(theme) {
        const isDark = theme === 'dark';
        [$('theme-toggle'), $('theme-toggle-mobile')].forEach((btn) => {
            if (!btn) return;
            const icon = btn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-sun', isDark);
                icon.classList.toggle('fa-moon', !isDark);
            }
            btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        });
    }

    function toggleTheme() {
        const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch { /* ignore */ }
        syncThemeIcons(next);
        showToast(`Switched to ${next} mode`);
    }

    // Render project card
    function renderProjectCard(p) {
        const mediaInner = p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" data-fallback="${esc(p.schematic)}">`
            : makeSchematic(p.schematic);
        const starBadge = p.stars > 0
            ? `<span class="badge-chip badge-star"><i class="fas fa-star" aria-hidden="true"></i> ${Number(p.stars)}</span>`
            : '';
        const tagsHtml = p.tags.slice(0, p.tier === 'flagship' ? 6 : 4)
            .map(t => `<button type="button" class="tech-tag" data-skill-filter="${esc(t)}" title="Filter projects using ${esc(t)}">${esc(t)}</button>`)
            .join('');
        const liveBtn = p.live
            ? `<a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer" class="card-btn"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i><span>${esc(p.liveLabel || 'Live')}</span></a>`
            : '';
        return `
            <article class="project-card" data-id="${esc(p.id)}">
                <div class="card-media" data-open-project="${esc(p.id)}" role="button" tabindex="0" aria-label="Open case study for ${esc(p.title)}">
                    ${mediaInner}
                    <div class="card-badge-row">
                        <span class="badge-chip">${esc(p.categoryLabel)}</span>
                        ${starBadge}
                    </div>
                </div>
                <div class="card-body">
                    <div class="card-title-row">
                        <h3 class="card-title">${esc(p.title)}</h3>
                        <span class="card-year">${esc(p.year)}</span>
                    </div>
                    <p class="card-subtitle">${esc(p.subtitle)}</p>
                    <p class="card-desc">${esc(p.shortDesc)}</p>
                    <div class="tag-row">${tagsHtml}</div>
                    <div class="card-actions">
                        <button type="button" class="card-btn card-btn-accent" data-open-project="${esc(p.id)}">
                            <i class="fas fa-circle-info" aria-hidden="true"></i><span>Case Study</span>
                        </button>
                        ${liveBtn}
                        <a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="card-btn">
                            <i class="fab fa-github" aria-hidden="true"></i><span>Code</span>
                        </a>
                    </div>
                </div>
            </article>`;
    }

    function wireImageFallbacks(container) {
        container.querySelectorAll('img[data-fallback]').forEach((img) => {
            img.addEventListener('error', () => {
                const kind = img.getAttribute('data-fallback');
                const parent = img.parentElement;
                if (parent) {
                    const tmp = document.createElement('div');
                    tmp.innerHTML = makeSchematic(kind);
                    const svg = tmp.firstElementChild;
                    if (svg) img.replaceWith(svg);
                }
            }, { once: true });
        });
    }

    function renderProjects() {
        const q = state.search.trim().toLowerCase();
        const matches = PROJECTS.filter((p) => {
            if (state.category !== 'all' && p.category !== state.category) return false;
            if (state.skill && !p.tags.some(t => t.toLowerCase() === state.skill.toLowerCase())) return false;
            if (q) {
                const hay = `${p.title} ${p.subtitle} ${p.shortDesc} ${p.categoryLabel} ${p.tags.join(' ')}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        state.filteredIds = matches.map(p => p.id);
        const flagships = matches.filter(p => p.tier === 'flagship');
        const selected = matches.filter(p => p.tier === 'selected');

        const fw = $('flagship-wrapper');
        const sw = $('selected-wrapper');
        const fg = $('flagship-grid');
        const sg = $('selected-grid');
        const empty = $('projects-empty');

        fg.innerHTML = flagships.map(renderProjectCard).join('');
        sg.innerHTML = selected.map(renderProjectCard).join('');
        wireImageFallbacks(fg);
        wireImageFallbacks(sg);

        fw.hidden = flagships.length === 0;
        sw.hidden = selected.length === 0;
        empty.hidden = matches.length > 0;

        $('flagship-count').textContent = `${flagships.length} ${flagships.length === 1 ? 'project' : 'projects'}`;
        $('selected-count').textContent = `${selected.length} ${selected.length === 1 ? 'project' : 'projects'}`;

        const banner = $('active-skill-banner');
        if (state.skill) {
            banner.hidden = false;
            $('active-skill-label').textContent = state.skill;
        } else {
            banner.hidden = true;
        }

        const section = $('projects');
        if (section) section.classList.toggle('list-mode', state.view === 'list');
    }

    function renderArchive() {
        const grid = $('archive-grid');
        if (!grid) return;
        grid.innerHTML = ARCHIVE_PROJECTS.map((item) => `
            <article class="archive-item">
                <div class="archive-item-head">
                    <h4>${esc(item.name)}</h4>
                    <span class="archive-cat">${esc(item.cat)}</span>
                </div>
                <p>${esc(item.desc)}</p>
                <div class="archive-links">
                    <a href="${esc(item.repo)}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i> Repo</a>
                    ${item.live ? `<a href="${esc(item.live)}" target="_blank" rel="noopener noreferrer"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Live</a>` : ''}
                </div>
            </article>`).join('');
    }

    function applySkillFilter(skillName, shouldScroll) {
        state.skill = skillName;
        state.category = 'all';
        document.querySelectorAll('.filter-tab').forEach(tab => {
            const active = tab.dataset.filter === 'all';
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-selected', String(active));
        });
        renderProjects();
        if (shouldScroll) {
            const el = $('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Project Modal
    function openProjectModal(projectId) {
        const list = state.filteredIds.length ? state.filteredIds : PROJECTS.map(p => p.id);
        const idx = list.indexOf(projectId);
        state.modalIdx = idx >= 0 ? idx : 0;
        state.lastFocus = document.activeElement;
        renderModalContent(list);
        $('project-modal').hidden = false;
        document.body.classList.add('modal-open');
        $('pm-close').focus();
    }

    function renderModalContent(list) {
        const activeList = list || (state.filteredIds.length ? state.filteredIds : PROJECTS.map(p => p.id));
        const id = activeList[state.modalIdx];
        const p = PROJECTS.find(item => item.id === id);
        if (!p) return;

        $('pm-counter').textContent = `${state.modalIdx + 1} / ${activeList.length}`;
        $('pm-prev').disabled = activeList.length <= 1;
        $('pm-next').disabled = activeList.length <= 1;

        const media = p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" data-fallback="${esc(p.schematic)}">`
            : makeSchematic(p.schematic);

        const starCount = Number(p.stars);
        const starLabel = starCount === 1 ? 'star' : 'stars';

        const body = $('pm-body');
        body.innerHTML = `
            <div class="pm-hero-media">${media}</div>
            <div class="pm-eyebrow">
                <span>${esc(p.categoryLabel)}</span>
                <span>&middot;</span>
                <span>${esc(p.year)}</span>
                ${starCount > 0 ? `<span>&middot; <i class="fas fa-star" style="color:#fbbf24" aria-hidden="true"></i> ${starCount} ${starLabel}</span>` : ''}
            </div>
            <h3 class="pm-title" id="pm-title">${esc(p.title)}</h3>
            <p class="pm-sub">${esc(p.subtitle)}</p>
            <p class="pm-summary">${esc(p.fullDesc)}</p>
            <div class="pm-highlights">
                <h4>Key Engineering Highlights</h4>
                <ul>${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>
            </div>
            <div class="pm-tags">${p.tags.map(t => `<span class="tech-tag">${esc(t)}</span>`).join('')}</div>
            <div class="pm-actions">
                <a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    <i class="fab fa-github" aria-hidden="true"></i><span>View Source on GitHub</span>
                </a>
                ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i><span>${esc(p.liveLabel || 'Live Demo')}</span></a>` : ''}
            </div>`;
        wireImageFallbacks(body);
    }

    function stepModal(dir) {
        const list = state.filteredIds.length ? state.filteredIds : PROJECTS.map(p => p.id);
        if (list.length <= 1) return;
        state.modalIdx = (state.modalIdx + dir + list.length) % list.length;
        renderModalContent(list);
    }

    function closeProjectModal() {
        const modal = $('project-modal');
        if (modal.hidden) return;
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
    }

    // Lightbox
    function openLightbox(idx) {
        const cert = CERTS[Number(idx)];
        if (!cert) return;
        state.lastFocus = document.activeElement;
        const img = $('lb-img');
        img.src = cert.src;
        img.alt = cert.caption;
        $('lb-caption').textContent = cert.caption;
        $('lightbox-modal').hidden = false;
        document.body.classList.add('modal-open');
        $('lb-close').focus();
    }

    function closeLightbox() {
        const lb = $('lightbox-modal');
        if (lb.hidden) return;
        lb.hidden = true;
        document.body.classList.remove('modal-open');
        if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
    }

    // Skills Matrix
    function countProjectsWithSkill(filterName) {
        if (!filterName) return 0;
        const needle = filterName.toLowerCase();
        return PROJECTS.filter(p => p.tags.some(t => t.toLowerCase() === needle)).length;
    }

    function renderSkills() {
        const panel = $('skills-panel');
        if (!panel) return;
        const groups = state.skillTab === 'all'
            ? SKILL_GROUPS
            : SKILL_GROUPS.filter(g => g.cat === state.skillTab);

        panel.innerHTML = groups.map(g => `
            <div class="skill-group">
                <div class="skill-group-head">
                    <i class="fas ${esc(g.icon)}" aria-hidden="true"></i>
                    <h3>${esc(g.title)}</h3>
                </div>
                <div class="skill-chips">
                    ${g.skills.map(s => {
                        const cnt = countProjectsWithSkill(s.filter);
                        if (cnt > 0) {
                            return `<button type="button" class="skill-chip" data-skill-jump="${esc(s.filter)}" title="Show ${cnt} matching project(s)">
                                <span>${esc(s.name)}</span>
                                <span class="chip-count">${cnt}</span>
                            </button>`;
                        }
                        return `<span class="skill-chip">${esc(s.name)}</span>`;
                    }).join('')}
                </div>
            </div>`).join('');
    }

    // GitHub Telemetry Charts
    function renderStats(data, isLive) {
        const repos = Number(data.own_public_repos) || FALLBACK_STATS.own_public_repos;
        const commits = Number(data.all_time_default_commits) || FALLBACK_STATS.all_time_default_commits;
        const contribs = Number(data.total_contribs_1y) || FALLBACK_STATS.total_contribs_1y;
        const stars = Number(data.total_stars) || FALLBACK_STATS.total_stars;
        const streak = Number(data.longest_streak) || FALLBACK_STATS.longest_streak;
        const activeDays = Number(data.active_days) || FALLBACK_STATS.active_days;

        document.querySelectorAll('[data-stat="repos"]').forEach(el => { el.textContent = repos; });
        document.querySelectorAll('[data-stat="commits"]').forEach(el => { el.textContent = commits; });
        document.querySelectorAll('[data-stat="stars"]').forEach(el => { el.textContent = stars; });

        $('kpi-repos').textContent = repos;
        $('kpi-commits').textContent = commits;
        $('kpi-contribs').textContent = contribs;
        $('kpi-stars').textContent = stars;
        $('kpi-streak').textContent = `${streak}d`;
        $('kpi-active-days').textContent = `${activeDays} active days`;
        $('activity-updated').textContent = String(data.updated_label || FALLBACK_STATS.updated_label);
        const srcBadge = $('activity-source');
        if (srcBadge) srcBadge.textContent = isLive ? 'Live' : 'Snapshot';

        // Monthly chart
        const monthly = Array.isArray(data.monthly) && data.monthly.length ? data.monthly : FALLBACK_STATS.monthly;
        const maxM = Math.max(1, ...monthly.map(item => Number(item[1]) || 0));
        const tip = $('monthly-tooltip');
        const chart = $('monthly-chart');
        chart.innerHTML = monthly.map(([ym, count]) => {
            const val = Number(count) || 0;
            const mIdx = Math.max(0, Math.min(11, (parseInt(String(ym).split('-')[1], 10) || 1) - 1));
            const label = MONTH_NAMES[mIdx];
            const pct = val > 0 ? Math.max(5, Math.round((val / maxM) * 100)) : 2;
            return `
                <div class="m-bar-wrap" tabindex="0" data-tip="${esc(label)} ${esc(String(ym).slice(0, 4))}: ${val} contributions">
                    <span class="m-val">${val > 0 ? val : ''}</span>
                    <div class="m-track"><div class="m-bar" style="height:${pct}%"></div></div>
                    <span class="m-lbl">${esc(label)}</span>
                </div>`;
        }).join('');

        chart.querySelectorAll('.m-bar-wrap').forEach((bar) => {
            const updateTip = () => { if (tip) tip.textContent = bar.dataset.tip; };
            bar.addEventListener('mouseenter', updateTip);
            bar.addEventListener('focus', updateTip);
            bar.addEventListener('click', updateTip);
        });

        // Languages
        const langs = Array.isArray(data.top_langs) && data.top_langs.length ? data.top_langs : FALLBACK_STATS.top_langs;
        const totalL = Math.max(1, langs.reduce((acc, l) => acc + (Number(l.count) || 0), 0));
        $('lang-bar').innerHTML = langs.map(l => {
            const pct = ((Number(l.count) || 0) / totalL) * 100;
            return `<div class="lang-seg" style="width:${pct.toFixed(2)}%;background:${esc(l.color || '#64748b')}" title="${esc(l.name)}: ${Number(l.count)} repos"></div>`;
        }).join('');
        $('lang-legend').innerHTML = langs.map(l => {
            const pct = Math.round(((Number(l.count) || 0) / totalL) * 100);
            return `
                <div class="lang-item">
                    <span class="lang-item-left">
                        <span class="lang-dot" style="background:${esc(l.color || '#64748b')}"></span>
                        <span>${esc(l.name)}</span>
                    </span>
                    <span class="lang-pct">${Number(l.count)} (${pct}%)</span>
                </div>`;
        }).join('');

        // Coding windows
        const windows = Array.isArray(data.windows) && data.windows.length ? data.windows : FALLBACK_STATS.windows;
        const maxW = Math.max(1, ...windows.map(w => Number(w[2]) || 0));
        $('peak-window-meta').textContent = `Peak: ${String(data.peak_window || 'Evening')} (${String(data.peak_hour ?? 20).padStart(2, '0')}:00 UTC+6)`;
        $('window-chart').innerHTML = windows.map(([name, hrs, cnt, color]) => {
            const val = Number(cnt) || 0;
            const pct = Math.round((val / maxW) * 100);
            return `
                <div class="win-row">
                    <span class="win-label">${esc(name)} <span style="color:var(--muted);font-size:0.72em">${esc(hrs)}</span></span>
                    <div class="win-track"><div class="win-fill" style="width:${pct}%;background:${esc(color || '#2dd4bf')}"></div></div>
                    <span class="win-count">${val}</span>
                </div>`;
        }).join('');
    }

    function loadLiveStats() {
        renderStats(FALLBACK_STATS, false);
        fetch(STATS_URL, { cache: 'no-cache' })
            .then(res => res.ok ? res.json() : Promise.reject(new Error('HTTP ' + res.status)))
            .then(json => {
                if (json && typeof json.own_public_repos === 'number') {
                    renderStats(json, true);
                }
            })
            .catch(() => { /* Graceful fallback already rendered */ });
    }

    // Command Palette
    function buildCommands() {
        const navCmds = [
            { label: 'Go to Projects', cat: 'Section', icon: 'fa-layer-group', run: () => location.hash = '#projects' },
            { label: 'Go to Live GitHub Activity', cat: 'Section', icon: 'fa-chart-column', run: () => location.hash = '#activity' },
            { label: 'Go to About & Journey', cat: 'Section', icon: 'fa-user', run: () => location.hash = '#about' },
            { label: 'Go to Technical Stack', cat: 'Section', icon: 'fa-code', run: () => location.hash = '#skills' },
            { label: 'Go to Certifications', cat: 'Section', icon: 'fa-certificate', run: () => location.hash = '#certifications' },
            { label: 'Go to Contact', cat: 'Section', icon: 'fa-envelope', run: () => location.hash = '#contact' }
        ];
        const projCmds = PROJECTS.map(p => ({
            label: `${p.title} — ${p.subtitle}`,
            cat: 'Project',
            icon: 'fa-diagram-project',
            run: () => openProjectModal(p.id)
        }));
        const actions = [
            { label: 'Toggle Dark / Light Theme', cat: 'Action', icon: 'fa-circle-half-stroke', run: toggleTheme },
            { label: 'Copy Academic Email (mahbub0001@uftb.ac.bd)', cat: 'Action', icon: 'fa-copy', run: () => copyText('mahbub0001@uftb.ac.bd', 'Academic email copied!') },
            { label: 'Copy Direct Email (nibirbhuiyan18@gmail.com)', cat: 'Action', icon: 'fa-copy', run: () => copyText('nibirbhuiyan18@gmail.com', 'Direct email copied!') },
            { label: 'Download CV (PDF)', cat: 'Action', icon: 'fa-file-arrow-down', run: () => { const a = document.createElement('a'); a.href = 'nibir_cv%20.pdf'; a.download = 'Mahbub_Ul_Alam_Bhuiyan_CV.pdf'; a.click(); } },
            { label: 'Open GitHub (@Mahbub0001)', cat: 'Link', icon: 'fa-arrow-up-right-from-square', run: () => window.open('https://github.com/Mahbub0001', '_blank', 'noopener,noreferrer') },
            { label: 'Open LinkedIn Profile', cat: 'Link', icon: 'fa-arrow-up-right-from-square', run: () => window.open('https://www.linkedin.com/in/mahbub-ul-alam-bhuiyan-289bb8294/', '_blank', 'noopener,noreferrer') }
        ];
        return [...navCmds, ...projCmds, ...actions];
    }

    const ALL_COMMANDS = buildCommands();

    function renderCmdList(query) {
        const q = (query || '').trim().toLowerCase();
        state.cmdItems = ALL_COMMANDS.filter(c => !q || `${c.label} ${c.cat}`.toLowerCase().includes(q));
        state.cmdSelected = 0;
        const list = $('cmd-list');
        if (!state.cmdItems.length) {
            list.innerHTML = `<li class="cmd-item" style="justify-content:center;color:var(--muted);cursor:default">No matching commands</li>`;
            return;
        }
        list.innerHTML = state.cmdItems.map((c, i) => `
            <li class="cmd-item${i === 0 ? ' selected' : ''}" role="option" data-cmd-idx="${i}">
                <span class="cmd-item-left"><i class="fas ${esc(c.icon)}" aria-hidden="true"></i><span>${esc(c.label)}</span></span>
                <span class="cmd-item-cat">${esc(c.cat)}</span>
            </li>`).join('');
    }

    function openCmdPalette() {
        state.lastFocus = document.activeElement;
        $('cmd-backdrop').hidden = false;
        document.body.classList.add('modal-open');
        const input = $('cmd-input');
        input.value = '';
        renderCmdList('');
        input.focus();
    }

    function closeCmdPalette() {
        const box = $('cmd-backdrop');
        if (box.hidden) return;
        box.hidden = true;
        document.body.classList.remove('modal-open');
    }

    function executeCmd(idx) {
        const cmd = state.cmdItems[idx];
        if (!cmd) return;
        closeCmdPalette();
        cmd.run();
    }

    // Subtle Role Rotator
    function startRoleRotator() {
        const el = $('role-rotator');
        if (!el) return;
        const roles = [
            'Multi-Agent AI Systems',
            'FastAPI + Rust Backend',
            'RAG & MCP Servers',
            'Medical Vision & Deep Learning',
            'AI Developer Tooling'
        ];
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let idx = 0;
        setInterval(() => {
            idx = (idx + 1) % roles.length;
            el.style.opacity = '0';
            setTimeout(() => {
                el.textContent = roles[idx];
                el.style.opacity = '1';
            }, 220);
        }, 3200);
    }

    // Contact Form
    function initContactForm() {
        const form = $('contact-form');
        const status = $('form-status');
        if (!form) return;

        function getDraft() {
            return {
                name: ($('name').value || '').trim(),
                email: ($('email').value || '').trim(),
                subject: ($('subject').value || '').trim(),
                message: ($('message').value || '').trim()
            };
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const d = getDraft();
            if (!d.name || !d.email || !d.subject || !d.message) {
                status.className = 'form-status error';
                status.textContent = 'Please fill in all fields before sending.';
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
                status.className = 'form-status error';
                status.textContent = 'Please enter a valid email address.';
                return;
            }
            const body = `Name: ${d.name}\nEmail: ${d.email}\n\n${d.message}`;
            window.location.href = `mailto:mahbub0001@uftb.ac.bd?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
            status.className = 'form-status';
            status.textContent = 'Opening your email app with the pre-filled message.';
        });

        $('copy-message-btn').addEventListener('click', () => {
            const d = getDraft();
            const text = `To: mahbub0001@uftb.ac.bd\nSubject: ${d.subject || '(Subject)'}\nFrom: ${d.name || '(Name)'} <${d.email || ''}>\n\n${d.message || ''}`;
            copyText(text, 'Draft copied to clipboard!');
            status.className = 'form-status';
            status.textContent = 'Message draft copied — paste into Gmail or any email client.';
        });
    }

    // Init
    document.addEventListener('DOMContentLoaded', () => {
        syncThemeIcons(document.documentElement.getAttribute('data-theme') || 'dark');
        $('current-year').textContent = String(new Date().getFullYear());

        renderProjects();
        renderArchive();
        renderSkills();
        loadLiveStats();
        initContactForm();
        startRoleRotator();

        // Theme buttons
        [$('theme-toggle'), $('theme-toggle-mobile')].forEach(b => b && b.addEventListener('click', toggleTheme));

        // Mobile Drawer
        const hamburger = $('hamburger');
        const navMenu = $('nav-menu');
        const closeDrawer = () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        };
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = navMenu.classList.toggle('active');
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', String(open));
        });
        navMenu.querySelectorAll('a, button').forEach(el => el.addEventListener('click', closeDrawer));
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                closeDrawer();
            }
        });

        // Scroll progress + Active nav link spy
        const progress = $('scroll-progress');
        const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
        const sections = navLinks.map(l => $(l.dataset.section)).filter(Boolean);
        window.addEventListener('scroll', () => {
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = docH > 0 ? `${Math.min(100, (window.scrollY / docH) * 100)}%` : '0%';
            let activeId = '';
            const offset = window.scrollY + 140;
            sections.forEach(s => { if (s.offsetTop <= offset) activeId = s.id; });
            navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === activeId));
        }, { passive: true });

        // Copy buttons
        document.addEventListener('click', (e) => {
            const copyBtn = e.target.closest('.copy-btn');
            if (copyBtn && copyBtn.dataset.copy) {
                copyText(copyBtn.dataset.copy, `Copied: ${copyBtn.dataset.copy}`);
                return;
            }
            const openBtn = e.target.closest('[data-open-project]');
            if (openBtn && openBtn.dataset.openProject) {
                openProjectModal(openBtn.dataset.openProject);
                return;
            }
            const skillTag = e.target.closest('[data-skill-filter]');
            if (skillTag && skillTag.dataset.skillFilter) {
                applySkillFilter(skillTag.dataset.skillFilter, false);
                return;
            }
            const skillJump = e.target.closest('[data-skill-jump]');
            if (skillJump && skillJump.dataset.skillJump) {
                applySkillFilter(skillJump.dataset.skillJump, true);
                return;
            }
            const certCard = e.target.closest('.cert-card[data-cert-idx]');
            if (certCard) {
                openLightbox(certCard.dataset.certIdx);
                return;
            }
            const cmdItem = e.target.closest('.cmd-item[data-cmd-idx]');
            if (cmdItem) {
                executeCmd(Number(cmdItem.dataset.cmdIdx));
            }
        });

        // Keyboard activate for card-media & certs
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const media = document.activeElement && document.activeElement.closest('.card-media[data-open-project]');
                if (media) { e.preventDefault(); openProjectModal(media.dataset.openProject); return; }
                const cert = document.activeElement && document.activeElement.closest('.cert-card[data-cert-idx]');
                if (cert) { e.preventDefault(); openLightbox(cert.dataset.certIdx); return; }
            }
        });

        // Filters
        $('project-filters').addEventListener('click', (e) => {
            const tab = e.target.closest('.filter-tab');
            if (!tab) return;
            state.category = tab.dataset.filter;
            state.skill = '';
            document.querySelectorAll('.filter-tab').forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            renderProjects();
        });

        $('project-search').addEventListener('input', (e) => {
            state.search = e.target.value;
            renderProjects();
        });

        $('clear-skill-filter').addEventListener('click', () => {
            state.skill = '';
            renderProjects();
        });

        $('reset-filters-btn').addEventListener('click', () => {
            state.category = 'all';
            state.search = '';
            state.skill = '';
            $('project-search').value = '';
            document.querySelectorAll('.filter-tab').forEach(t => {
                const active = t.dataset.filter === 'all';
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            renderProjects();
        });

        // View toggle
        $('view-grid-btn').addEventListener('click', () => {
            state.view = 'grid';
            $('view-grid-btn').classList.add('active');
            $('view-grid-btn').setAttribute('aria-pressed', 'true');
            $('view-list-btn').classList.remove('active');
            $('view-list-btn').setAttribute('aria-pressed', 'false');
            renderProjects();
        });
        $('view-list-btn').addEventListener('click', () => {
            state.view = 'list';
            $('view-list-btn').classList.add('active');
            $('view-list-btn').setAttribute('aria-pressed', 'true');
            $('view-grid-btn').classList.remove('active');
            $('view-grid-btn').setAttribute('aria-pressed', 'false');
            renderProjects();
        });

        // Archive toggle
        const archiveBtn = $('archive-toggle');
        const archivePanel = $('archive-panel');
        archiveBtn.addEventListener('click', () => {
            const expanded = archiveBtn.getAttribute('aria-expanded') === 'true';
            archiveBtn.setAttribute('aria-expanded', String(!expanded));
            archivePanel.hidden = expanded;
        });

        // Skills tabs
        $('skills-tabs').addEventListener('click', (e) => {
            const tab = e.target.closest('.skill-tab');
            if (!tab) return;
            state.skillTab = tab.dataset.skillCat;
            document.querySelectorAll('.skill-tab').forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            renderSkills();
        });

        // Modal controls
        $('pm-close').addEventListener('click', closeProjectModal);
        $('pm-prev').addEventListener('click', () => stepModal(-1));
        $('pm-next').addEventListener('click', () => stepModal(1));
        $('project-modal').addEventListener('click', (e) => { if (e.target === $('project-modal')) closeProjectModal(); });

        $('lb-close').addEventListener('click', closeLightbox);
        $('lightbox-modal').addEventListener('click', (e) => { if (e.target === $('lightbox-modal')) closeLightbox(); });

        // Command palette controls
        [$('cmd-trigger'), $('cmd-trigger-mobile')].forEach(b => b && b.addEventListener('click', openCmdPalette));
        $('cmd-close').addEventListener('click', closeCmdPalette);
        $('cmd-backdrop').addEventListener('click', (e) => { if (e.target === $('cmd-backdrop')) closeCmdPalette(); });
        $('cmd-input').addEventListener('input', (e) => renderCmdList(e.target.value));
        $('cmd-input').addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (!state.cmdItems.length) return;
                state.cmdSelected = (state.cmdSelected + 1) % state.cmdItems.length;
                document.querySelectorAll('.cmd-item').forEach((el, i) => el.classList.toggle('selected', i === state.cmdSelected));
                const sel = document.querySelector('.cmd-item.selected');
                if (sel) sel.scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (!state.cmdItems.length) return;
                state.cmdSelected = (state.cmdSelected - 1 + state.cmdItems.length) % state.cmdItems.length;
                document.querySelectorAll('.cmd-item').forEach((el, i) => el.classList.toggle('selected', i === state.cmdSelected));
                const sel = document.querySelector('.cmd-item.selected');
                if (sel) sel.scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                e.preventDefault();
                executeCmd(state.cmdSelected);
            }
        });

        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if ($('cmd-backdrop').hidden) openCmdPalette();
                else closeCmdPalette();
                return;
            }
            if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && $('cmd-backdrop').hidden && $('project-modal').hidden && $('lightbox-modal').hidden) {
                e.preventDefault();
                openCmdPalette();
                return;
            }
            if (e.key === 'Escape') {
                closeCmdPalette();
                closeProjectModal();
                closeLightbox();
                closeDrawer();
                return;
            }
            if (!$('project-modal').hidden) {
                if (e.key === 'ArrowLeft') stepModal(-1);
                if (e.key === 'ArrowRight') stepModal(1);
            }
        });
    });
})();
