/**
 * @file src/components/TemplateVisualPreview.tsx
 * @description High-fidelity vector visual previews for all 12+ LaTeX resume templates.
 * Renders authentic layout architectures (two-column sidebars, terminal monospace, executive callouts, serif rules, etc.)
 */

import React, { useState } from 'react';

interface Props {
  templateId: string;
  className?: string;
  size?: 'thumb' | 'card' | 'full';
}

export const TemplateVisualPreview: React.FC<Props> = ({
  templateId,
  className = '',
  size = 'thumb',
}) => {
  const isThumb = size === 'thumb';
  const isCard = size === 'card';
  const isFull = size === 'full';

  // Check for static template preview image (e.g., in /public/previews/{templateId}.png)
  const [imgError, setImgError] = useState<boolean>(false);
  const staticImgPath = `/previews/${templateId}.png`;

  if (!imgError) {
    return (
      <div
        className={`relative bg-stone-50 border border-stone-200 rounded overflow-hidden flex items-center justify-center ${className} ${
          isThumb ? 'h-36' : isCard ? 'h-52' : 'min-h-[480px]'
        }`}
      >
        <img
          src={staticImgPath}
          alt={`${templateId} resume template preview`}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain bg-white transition-opacity duration-200"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Return specific visual architecture based on templateId
  switch (templateId) {
    // 1. DEEDY ASYMMETRIC TWO-COLUMN (TWO-SIDED)
    case 'deedy_two_column':
    case 'deedy_style':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-800 ${className} ${
            isThumb
              ? 'p-1.5 text-[6px] h-32'
              : isCard
              ? 'p-2.5 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          {/* Header */}
          <div className="border-b border-teal-600 pb-1 mb-1.5">
            <div className="flex justify-between items-baseline">
              <span className="font-extrabold text-teal-900 tracking-tight uppercase" style={{ fontSize: isFull ? '16px' : isCard ? '10px' : '7.5px' }}>
                ALEX DEEDY
              </span>
              <span className="text-stone-500 font-mono text-[5px] sm:text-[7px]">alex@cs.cornell.edu • github.com/alexd</span>
            </div>
          </div>

          {/* 2-Column Split: 32% Left Sidebar + 68% Main Column */}
          <div className="grid grid-cols-12 gap-1.5 flex-1">
            {/* Left Sidebar */}
            <div className="col-span-4 bg-teal-50/40 border-r border-teal-200/80 pr-1 space-y-1.5">
              <div>
                <div className="font-bold text-teal-800 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-teal-300/60 pb-0.5 mb-0.5">
                  EDUCATION
                </div>
                <div className="font-bold text-[5.5px] sm:text-[7px]">Cornell University</div>
                <div className="text-stone-500 text-[5px] sm:text-[6px]">B.S. in Computer Science</div>
                <div className="text-teal-700 font-mono text-[4.5px] sm:text-[5.5px]">GPA: 3.92 • Dean's List</div>
              </div>

              <div>
                <div className="font-bold text-teal-800 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-teal-300/60 pb-0.5 mb-0.5">
                  SKILLS & STACK
                </div>
                <div className="space-y-0.5 text-[5px] sm:text-[6.5px] text-stone-700">
                  <div><span className="font-semibold text-teal-950">Languages:</span> TypeScript, Python, C++, Go</div>
                  <div><span className="font-semibold text-teal-950">Frameworks:</span> React, Node, Next.js, Express</div>
                  <div><span className="font-semibold text-teal-950">Cloud:</span> AWS, Docker, Kubernetes, CI/CD</div>
                </div>
              </div>

              <div>
                <div className="font-bold text-teal-800 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-teal-300/60 pb-0.5 mb-0.5">
                  LINKS
                </div>
                <div className="text-[5px] sm:text-[6px] text-teal-700 font-mono space-y-0.5 truncate">
                  <div>linkedin.com/in/alexd</div>
                  <div>github.com/alexd</div>
                </div>
              </div>
            </div>

            {/* Right Main Column */}
            <div className="col-span-8 pl-0.5 space-y-1.5">
              <div>
                <div className="font-bold text-stone-900 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-300 pb-0.5 mb-0.5">
                  EXPERIENCE
                </div>
                <div className="space-y-1">
                  <div>
                    <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                      <span>Senior SWE — Stripe</span>
                      <span className="text-stone-500 font-mono text-[5px] sm:text-[6px]">2022 – Pres</span>
                    </div>
                    <div className="text-[5px] sm:text-[6.5px] text-stone-600 space-y-0.5">
                      <div>▸ Architected distributed settlement ledger processing $40M/day.</div>
                      <div>▸ Cut API p99 latency from 180ms to 42ms via Redis cache pipeline.</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                      <span>Software Engineer — Google</span>
                      <span className="text-stone-500 font-mono text-[5px] sm:text-[6px]">2020 – 2022</span>
                    </div>
                    <div className="text-[5px] sm:text-[6.5px] text-stone-600">
                      <div>▸ Built real-time indexing pipeline in Go & Spanner.</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="font-bold text-stone-900 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-300 pb-0.5 mb-0.5">
                  FEATURED PROJECTS
                </div>
                <div className="text-[5px] sm:text-[6.5px] text-stone-700">
                  <span className="font-bold">Distributed Vector Search [Rust, WASM]:</span> Fast SIMD search engine with sub-5ms k-NN query throughput.
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 2. EXECUTIVE SIDEBAR PRO (TWO-COLUMN)
    case 'modern_sidebar':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-800 ${className} ${
            isThumb
              ? 'text-[6px] h-32'
              : isCard
              ? 'text-[7px] h-48'
              : 'text-[10px] min-h-[480px]'
          }`}
        >
          {/* Dark Navy Top Banner */}
          <div className="bg-slate-900 text-slate-50 p-2 sm:p-3 flex justify-between items-center">
            <div>
              <div className="font-bold tracking-tight uppercase" style={{ fontSize: isFull ? '15px' : isCard ? '9.5px' : '7px' }}>
                MICHAEL V. STERLING
              </div>
              <div className="text-slate-300 text-[5px] sm:text-[6.5px]">VP of Engineering & Distributed Systems Lead</div>
            </div>
            <div className="text-right text-[4.5px] sm:text-[6px] text-slate-400 font-mono">
              michael@sterling.tech • (555) 019-2834 • San Francisco, CA
            </div>
          </div>

          <div className="grid grid-cols-12 flex-1">
            {/* Dark Slate Left Sidebar */}
            <div className="col-span-4 bg-slate-100 p-1.5 sm:p-2 border-r border-slate-300 space-y-1.5">
              <div>
                <div className="font-bold text-slate-900 uppercase text-[5.5px] sm:text-[7px] border-b border-slate-300 pb-0.5 mb-0.5">
                  CORE EXPERTISE
                </div>
                <div className="text-[5px] sm:text-[6px] text-slate-700 space-y-0.5">
                  <div>• Engineering Leadership</div>
                  <div>• Cloud Infrastructure</div>
                  <div>• Multi-Tenant SaaS</div>
                  <div>• High-Throughput APIs</div>
                </div>
              </div>

              <div>
                <div className="font-bold text-slate-900 uppercase text-[5.5px] sm:text-[7px] border-b border-slate-300 pb-0.5 mb-0.5">
                  CREDENTIALS
                </div>
                <div className="text-[5px] sm:text-[6px] text-slate-700 space-y-0.5">
                  <div className="font-semibold">M.S. in CS — Stanford</div>
                  <div>AWS Solutions Architect Pro</div>
                </div>
              </div>
            </div>

            {/* Right Column Executive Experience */}
            <div className="col-span-8 p-1.5 sm:p-2 space-y-1.5">
              <div>
                <div className="font-bold text-slate-900 uppercase text-[5.5px] sm:text-[7px] border-b border-blue-900 pb-0.5 mb-0.5">
                  EXECUTIVE LEADERSHIP & IMPACT
                </div>
                <div className="space-y-1">
                  <div>
                    <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                      <span>Staff Software Engineer — Datadog</span>
                      <span className="text-slate-500 font-mono text-[4.5px] sm:text-[5.5px]">2021 – Present</span>
                    </div>
                    <div className="text-[5px] sm:text-[6px] text-slate-600 space-y-0.5">
                      <div>▪ Directed 14-engineer team building distributed query engine.</div>
                      <div>▪ Reduced cloud operational expenses by $1.8M annually.</div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                      <span>Lead Architect — Snowflake</span>
                      <span className="text-slate-500 font-mono text-[4.5px] sm:text-[5.5px]">2018 – 2021</span>
                    </div>
                    <div className="text-[5px] sm:text-[6px] text-slate-600">
                      <div>▪ Scaled multi-region telemetry pipeline across 4 AWS availability zones.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 3. JAKE'S RESUME (GITHUB / REDDIT SWE STANDARD)
    case 'jakes_resume':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          {/* Centered Name and Pipe Separators */}
          <div className="text-center border-b border-stone-900 pb-1 mb-1.5">
            <div className="font-extrabold uppercase tracking-wide" style={{ fontSize: isFull ? '16px' : isCard ? '10px' : '8px' }}>
              JAKE R. MORRISON
            </div>
            <div className="text-stone-600 text-[5px] sm:text-[6.5px] mt-0.5">
              (555) 123-4567 | jake@example.com | linkedin.com/in/jake | github.com/jake
            </div>
          </div>

          {/* Education */}
          <div className="space-y-1">
            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-300 pb-0.5">
              EDUCATION
            </div>
            <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
              <span>University of Texas at Austin</span>
              <span className="text-stone-600 font-normal">Aug 2018 -- May 2022</span>
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-600">Bachelor of Science in Computer Science | GPA: 3.90</div>

            {/* Experience */}
            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-300 pb-0.5 pt-0.5">
              EXPERIENCE
            </div>
            <div>
              <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                <span>Software Engineer -- Meta</span>
                <span className="text-stone-600 font-normal">June 2022 -- Present</span>
              </div>
              <div className="text-[5px] sm:text-[6px] text-stone-500 italic">Full Stack & Infrastructure</div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-700 pl-1.5 space-y-0.5 mt-0.5">
                <div>• Developed responsive graph query microservices using GraphQL and Hack/PHP.</div>
                <div>• Optimized memory usage across cluster servers, lowering peak footprint by 24%.</div>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-300 pb-0.5 pt-0.5">
              TECHNICAL SKILLS
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-800 leading-tight">
              <span className="font-bold">Languages:</span> C++, Python, TypeScript, Java, SQL, Go<br />
              <span className="font-bold">Developer Tools:</span> Git, Docker, Kubernetes, AWS, Terraform
            </div>
          </div>
        </div>
      );

    // 4. DEVELOPER CODE TERMINAL MONOSPACE
    case 'developer_mono':
      return (
        <div
          className={`bg-stone-900 text-stone-100 border border-stone-700 rounded shadow-xs overflow-hidden flex flex-col font-mono select-none ${className} ${
            isThumb
              ? 'p-2 text-[5.5px] h-32'
              : isCard
              ? 'p-3 text-[6.5px] h-48'
              : 'p-6 text-[9.5px] min-h-[480px]'
          }`}
        >
          {/* Terminal Title Bar */}
          <div className="border-b border-stone-700 pb-1 mb-1 flex justify-between items-center text-emerald-400">
            <span className="font-bold">// ROOT@TERMINAL: RESUME.C</span>
            <span className="text-[5px] sm:text-[6px] text-stone-400">STATUS: 200 OK</span>
          </div>

          <div className="text-stone-200">
            <div className="text-amber-300 font-bold" style={{ fontSize: isFull ? '14px' : isCard ? '9px' : '7px' }}>
              # ELIOT ANDERSON
            </div>
            <div className="text-stone-400 text-[5px] sm:text-[6px]">
              &gt; systems_engineer | eliot@null.org | github.com/eliot
            </div>
          </div>

          <div className="space-y-1 mt-1.5 flex-1">
            <div className="text-emerald-400 font-bold border-b border-stone-800 pb-0.5 text-[5.5px] sm:text-[7px]">
              // 01. WORK EXPERIENCE
            </div>
            <div className="text-[5px] sm:text-[6px]">
              <span className="text-blue-300 font-bold">const company</span> = &quot;Cloudflare&quot;; // 2022 - Present
              <div className="text-stone-300 pl-1 space-y-0.5">
                <div>&gt; Engineered edge caching proxy in Rust handling 2.4M req/sec.</div>
                <div>&gt; Patched zero-day memory vulnerability in TLS handshake parser.</div>
              </div>
            </div>

            <div className="text-emerald-400 font-bold border-b border-stone-800 pb-0.5 pt-0.5 text-[5.5px] sm:text-[7px]">
              // 02. STACK &amp; PACKAGES
            </div>
            <div className="text-stone-300 text-[5px] sm:text-[6px]">
              [Rust] [Go] [C++] [Linux-Kernel] [eBPF] [Docker] [Kubernetes]
            </div>
          </div>
        </div>
      );

    // 5. RENDERCV / HARVARD CLASSIC ACADEMIC
    case 'rendercv_classic':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-serif select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          {/* Centered Academic Serif Name */}
          <div className="text-center pb-1 mb-1 border-b-2 border-stone-900">
            <div className="font-bold tracking-widest uppercase" style={{ fontSize: isFull ? '16px' : isCard ? '10px' : '8px' }}>
              VICTORIA L. CHEN
            </div>
            <div className="text-stone-600 text-[5px] sm:text-[6.5px] italic">
              Cambridge, MA • vchen@post.harvard.edu • (617) 555-0149
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-400 pb-0.5">
              Education
            </div>
            <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
              <span>Harvard University</span>
              <span className="font-normal italic">2018 -- 2022</span>
            </div>
            <div className="text-[5px] sm:text-[6px] text-stone-600">A.B. in Applied Mathematics &amp; Economics, Magna Cum Laude</div>

            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-400 pb-0.5 pt-0.5">
              Professional Experience
            </div>
            <div>
              <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                <span>Quantitative Research Analyst — Citadel</span>
                <span className="font-normal italic">2022 -- Present</span>
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-700 pl-1.5 space-y-0.5">
                <div>• Modeled statistical arbitrage algorithms generating 18.4% annualized Sharpe ratio.</div>
                <div>• Backtested equities execution pipeline across 10-year tick-level data.</div>
              </div>
            </div>

            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-400 pb-0.5 pt-0.5">
              Technical &amp; Quantitative Skills
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-800">
              Python, C++, R, SQL, MATLAB, Bloomberg Terminal, Stochastic Calculus
            </div>
          </div>
        </div>
      );

    // 6. AWESOME CV SLATE ASYMMETRIC
    case 'awesome_clean':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          {/* Asymmetric Header */}
          <div className="flex justify-between items-start border-b border-slate-300 pb-1.5 mb-1.5">
            <div>
              <div className="font-extrabold text-slate-900 tracking-tight" style={{ fontSize: isFull ? '16px' : isCard ? '10px' : '8px' }}>
                JORDAN REED
              </div>
              <div className="text-slate-500 font-semibold uppercase tracking-wider text-[5px] sm:text-[6.5px]">
                SENIOR FULL STACK ARCHITECT
              </div>
            </div>
            <div className="text-right text-slate-500 text-[4.5px] sm:text-[6px] font-mono">
              jordan@reed.dev<br />San Francisco, CA
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-bold text-slate-800 uppercase tracking-wider text-[6px] sm:text-[7.5px] flex items-center gap-1 border-b border-slate-200 pb-0.5">
              <span className="w-1.5 h-1.5 bg-slate-800 inline-block"></span>
              Work Experience
            </div>
            <div>
              <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                <span className="text-slate-900">Lead Engineer — Airbnb</span>
                <span className="text-slate-500 font-normal">2021 – Present</span>
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-600 pl-1.5 space-y-0.5">
                <div>◆ Shipped next-gen checkout flow used by 40M+ global travelers.</div>
                <div>◆ Mentored 8 junior and mid-level software engineers.</div>
              </div>
            </div>

            <div className="font-bold text-slate-800 uppercase tracking-wider text-[6px] sm:text-[7.5px] flex items-center gap-1 border-b border-slate-200 pb-0.5 pt-0.5">
              <span className="w-1.5 h-1.5 bg-slate-800 inline-block"></span>
              Technical Competencies
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-slate-700">
              TypeScript, React, GraphQL, Node.js, Postgres, AWS ECS, Terraform
            </div>
          </div>
        </div>
      );

    // 7. TECH LEAD EXECUTIVE WITH SUMMARY CONTAINER
    case 'tech_lead_executive':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          {/* Header */}
          <div className="flex justify-between items-baseline border-b-2 border-blue-900 pb-1 mb-1">
            <div>
              <span className="font-bold text-blue-950 uppercase tracking-tight" style={{ fontSize: isFull ? '15px' : isCard ? '9.5px' : '7.5px' }}>
                DAVID S. KAUFMAN
              </span>
              <div className="text-blue-900 font-medium text-[5px] sm:text-[6px]">Staff Software Engineer &amp; Tech Lead</div>
            </div>
            <div className="text-right text-[4.5px] sm:text-[6px] text-stone-500 font-mono">
              david@kaufman.org • (555) 018-9321
            </div>
          </div>

          {/* Executive Callout Summary Box */}
          <div className="bg-blue-50/60 border border-blue-200 rounded p-1 sm:p-1.5 text-[5px] sm:text-[6.5px] text-blue-950 mb-1 leading-snug">
            <span className="font-bold">Executive Profile:</span> 12+ years designing planet-scale microservices, managing $8M cloud budgets, and leading distributed orgs across Americas &amp; EMEA.
          </div>

          <div className="space-y-1">
            <div className="font-bold text-blue-900 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-200 pb-0.5">
              Leadership &amp; Career History
            </div>
            <div>
              <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                <span>Staff Infrastructure Engineer — Uber</span>
                <span className="text-stone-500 font-normal">2020 – Present</span>
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-700 pl-1.5 space-y-0.5">
                <div>▪ Spearheaded migration of 400+ microservices to Kubernetes clusters.</div>
                <div>▪ Decreased cloud incident MTTR by 52% through automated failover.</div>
              </div>
            </div>
          </div>
        </div>
      );

    // 8. MODERN SWE ROYAL NAVY
    case 'modern_swe':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          <div className="border-b-2 border-blue-800 pb-1 mb-1 flex justify-between items-baseline">
            <span className="font-extrabold text-blue-900 tracking-tight" style={{ fontSize: isFull ? '15px' : isCard ? '9.5px' : '7.5px' }}>
              ETHAN CHADWICK
            </span>
            <span className="text-[5px] sm:text-[6px] text-stone-500 font-mono">ethan.dev • github.com/ethan</span>
          </div>

          <div className="space-y-1">
            <div className="font-bold text-blue-800 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-blue-200 pb-0.5">
              Experience
            </div>
            <div>
              <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                <span>Senior Software Engineer — Vercel</span>
                <span className="text-stone-500 font-normal">2022 – Pres</span>
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-700 pl-1 space-y-0.5">
                <div>▪ Built Next.js edge runtime optimizations lowering cold starts by 45%.</div>
              </div>
            </div>

            <div className="font-bold text-blue-800 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-blue-200 pb-0.5 pt-0.5">
              Tech Stack
            </div>
            <div className="flex flex-wrap gap-0.5">
              {['TypeScript', 'Next.js', 'Rust', 'Docker', 'PostgreSQL'].map((t) => (
                <span key={t} className="bg-blue-50 text-blue-800 px-1 py-0.2 rounded text-[4.5px] sm:text-[5.5px] font-semibold border border-blue-200">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    // 9. COMPACT 1-PAGE HIGH DENSITY
    case 'compact_onepage':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-1.5 text-[5.5px] h-32'
              : isCard
              ? 'p-2 text-[6.5px] h-48'
              : 'p-4 text-[9px] min-h-[480px]'
          }`}
        >
          <div className="flex justify-between items-baseline border-b border-stone-800 pb-0.5 mb-1">
            <span className="font-bold tracking-tight text-[7px] sm:text-[9px]">SARAH CONNOR — SENIOR SWE</span>
            <span className="text-[4.5px] sm:text-[6px] text-stone-500 font-mono">sarah@sf.io • (555) 012-3920</span>
          </div>

          <div className="grid grid-cols-2 gap-1 border-b border-stone-200 pb-1 mb-1">
            <div className="text-[5px] sm:text-[6px]">
              <span className="font-bold">Education:</span> B.S. CS, UC Berkeley (3.95)
            </div>
            <div className="text-[5px] sm:text-[6px]">
              <span className="font-bold">Stack:</span> Go, C++, Python, TS, Docker
            </div>
          </div>

          <div className="space-y-1 text-[5px] sm:text-[6px]">
            <div className="font-bold uppercase text-stone-900 border-b border-stone-300 pb-0.5">Experience (Dense Fit)</div>
            <div>
              <div className="flex justify-between font-bold">
                <span>Principal Engineer — OpenAI</span>
                <span>2022 - Present</span>
              </div>
              <div className="text-stone-700 pl-1">
                • Scaled inference server cluster handling 100M+ queries daily.
              </div>
            </div>
            <div>
              <div className="flex justify-between font-bold">
                <span>Staff Systems Engineer — Apple</span>
                <span>2019 - 2022</span>
              </div>
              <div className="text-stone-700 pl-1">
                • Built core memory allocator in iOS kernel layer.
              </div>
            </div>
          </div>
        </div>
      );

    // 10. FORMAL SERIF CLASSIC (OXFORD / IVY LEAGUE)
    case 'simple_serif':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-serif select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          <div className="text-center border-b border-stone-700 pb-1 mb-1">
            <div className="font-bold tracking-widest text-[7.5px] sm:text-[9.5px]">
              LORD ARTHUR PENDRAGON
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-600">
              Oxford, UK ⋄ arthur@oxon.org ⋄ +44 20 7946 0912
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-bold text-center uppercase tracking-widest text-[6px] sm:text-[7.5px] text-stone-800 border-b border-stone-300 pb-0.5">
              ⋄ Education ⋄
            </div>
            <div className="text-center text-[5px] sm:text-[6.5px]">
              <span className="font-bold">University of Oxford</span> — M.Sc. in Computer Science with Distinction
            </div>

            <div className="font-bold text-center uppercase tracking-widest text-[6px] sm:text-[7.5px] text-stone-800 border-b border-stone-300 pb-0.5 pt-0.5">
              ⋄ Experience ⋄
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-700 pl-1">
              <div className="flex justify-between font-bold">
                <span>Goldman Sachs — Quantitative Lead</span>
                <span className="italic font-normal">2021 – Present</span>
              </div>
              <div>⋄ Architected algorithmic liquidity routing platform.</div>
            </div>
          </div>
        </div>
      );

    // 11. SILICON VALLEY SANS MINIMALIST
    case 'minimalist_sans':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          <div className="pb-1 mb-1 border-b border-stone-100">
            <div className="font-semibold text-stone-900 tracking-tight text-[8px] sm:text-[10px]">
              Maya Lin
            </div>
            <div className="text-stone-500 text-[5px] sm:text-[6.5px]">
              Product Engineer • San Francisco • maya@lin.design
            </div>
          </div>

          <div className="space-y-1.5">
            <div>
              <div className="text-stone-400 font-medium tracking-wider uppercase text-[5.5px] sm:text-[6.5px] mb-0.5">
                Work
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-800">
                <div className="font-semibold flex justify-between">
                  <span>Linear — Product Engineer</span>
                  <span className="text-stone-400 font-normal">2022 – Pres</span>
                </div>
                <div className="text-stone-600 mt-0.5">
                  Crafted real-time sync engine and collaborative editor views.
                </div>
              </div>
            </div>

            <div>
              <div className="text-stone-400 font-medium tracking-wider uppercase text-[5.5px] sm:text-[6.5px] mb-0.5">
                Skills
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-600">
                TypeScript, React, WebGL, Node.js, Tailwind, Figma
              </div>
            </div>
          </div>
        </div>
      );

    // 12. EDITORIAL TERRACOTTA ACCENT
    case 'creative_accent':
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          <div className="border-t-2 border-orange-700 pt-1 pb-1 mb-1 flex justify-between items-baseline">
            <span className="font-extrabold text-orange-950 tracking-tight" style={{ fontSize: isFull ? '15px' : isCard ? '9.5px' : '7.5px' }}>
              CHLOE V. DUVAL
            </span>
            <span className="text-[5px] sm:text-[6px] text-orange-800 font-mono">Design Systems &amp; UI Tech</span>
          </div>

          <div className="space-y-1">
            <div className="font-bold text-orange-900 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-orange-200 pb-0.5">
              Experience
            </div>
            <div>
              <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                <span className="text-stone-900">Design Technologist — Figma</span>
                <span className="text-stone-500 font-normal">2021 – Present</span>
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-700 pl-1 space-y-0.5">
                <div>• Engineered design tokens compiler supporting React, Swift &amp; Android.</div>
              </div>
            </div>

            <div className="font-bold text-orange-900 uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-orange-200 pb-0.5 pt-0.5">
              Core Technologies
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-800">
              TypeScript, Rust, Canvas API, Design Systems, CSS Architecture
            </div>
          </div>
        </div>
      );

    // 13. MINIMAL ATS FAST-TRACK (DEFAULT FALLBACK)
    case 'minimal_ats':
    default:
      return (
        <div
          className={`bg-white border border-stone-300 rounded shadow-xs overflow-hidden flex flex-col font-sans select-none text-stone-900 ${className} ${
            isThumb
              ? 'p-2 text-[6px] h-32'
              : isCard
              ? 'p-3 text-[7px] h-48'
              : 'p-6 text-[10px] min-h-[480px]'
          }`}
        >
          <div className="text-center border-b border-stone-400 pb-1 mb-1">
            <div className="font-bold uppercase tracking-wider text-[7.5px] sm:text-[9.5px]">
              FIRSTNAME LASTNAME
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-600">
              email@domain.com | (555) 000-0000 | Location, State
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-300 pb-0.5">
              WORK EXPERIENCE
            </div>
            <div>
              <div className="flex justify-between font-bold text-[5.5px] sm:text-[7px]">
                <span>Job Title — Company Name</span>
                <span className="font-normal text-stone-500">2022 - Present</span>
              </div>
              <div className="text-[5px] sm:text-[6.5px] text-stone-700 pl-1 space-y-0.5">
                <div>• Delivered core functional requirements with high quality code.</div>
                <div>• Reduced operational downtime through proactive monitoring.</div>
              </div>
            </div>

            <div className="font-bold uppercase tracking-wider text-[6px] sm:text-[7.5px] border-b border-stone-300 pb-0.5 pt-0.5">
              TECHNICAL SKILLS
            </div>
            <div className="text-[5px] sm:text-[6.5px] text-stone-800">
              Programming Languages, Frameworks, Cloud Platforms, Databases
            </div>
          </div>
        </div>
      );
  }
};
