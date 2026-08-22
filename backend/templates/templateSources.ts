/**
 * @file backend/templates/templateSources.ts
 * @description In-memory catalog of all 12+ LaTeX resume templates including Single-Column ATS,
 * Two-Column / Sidebar, Monospace Hacker, Executive Harvard, and Compact styles.
 * Provides zero-I/O, cross-runtime compatibility with Cloudflare Workers and Node.js.
 */

export const templateSources: Record<string, string> = {
  jakes_resume: `\\documentclass[letterpaper,11pt]{article}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}

\\pagestyle{fancy}
\\fancyhf{}
\\fancyfoot{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

\\addtolength{\\oddsidemargin}{-0.5in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1in}
\\addtolength{\\topmargin}{-.5in}
\\addtolength{\\textheight}{1.0in}

\\urlstyle{same}
\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

\\titleformat{\\section}{
  \\vspace{-4pt}\\scshape\\raggedright\\large
}{}{0em}{}[\\color{black}\\vline\\vspace{-5pt}\\hrule height 0.6pt]

\\newcommand{\\resumeItem}[1]{
  \\item\\small{#1 \\vspace{-2pt}}
}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-1pt}\\item
    \\begin{tabular*}{0.97\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
      \\textbf{#1} & #2 \\\\
      \\textit{\\small#3} & \\textit{\\small #4} \\\\
    \\end{tabular*}\\vspace{-5pt}
}

\\newcommand{\\resumeProjectHeading}[2]{
    \\vspace{-1pt}\\item
    \\begin{tabular*}{0.97\\textwidth}{l@{\\extracolsep{\\fill}}r}
      \\small#1 & #2 \\\\
    \\end{tabular*}\\vspace{-5pt}
}

\\newcommand{\\resumeSubItem}[1]{\\resumeItem{#1}\\vspace{-4pt}}
\\renewcommand\\labelitemii{$\\vcenter{\\hbox{\\tiny$\\bullet$}}$}
\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemList}}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemList}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}[leftmargin=*]}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

\\begin{document}

\\begin{center}
    \\textbf{\\Huge \\scshape {{FULL_NAME}}} \\\\ \\vspace{1pt}
    \\small {{LOCATION}} $|$ {{PHONE}} $|$ \\href{mailto:{{EMAIL}}}{{EMAIL}} $|$ 
    \\href{{{LINKEDIN}}}{LinkedIn} $|$
    \\href{{{GITHUB}}}{GitHub}
\\end{center}

{{#SUMMARY}}
\\section{Summary}
\\small{{{SUMMARY}}}
{{/SUMMARY}}

\\section{Education}
\\begin{itemize}[leftmargin=0.15in, label={}]
{{EDUCATION_ITEMS}}
\\end{itemize}

\\section{Experience}
\\begin{itemize}[leftmargin=0.15in, label={}]
{{EXPERIENCE_ITEMS}}
\\end{itemize}

\\section{Projects}
\\begin{itemize}[leftmargin=0.15in, label={}]
{{PROJECT_ITEMS}}
\\end{itemize}

\\section{Technical Skills}
 \\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
     {{#LANGUAGES}}\\textbf{Languages}{: {{LANGUAGES}}} \\\\{{/LANGUAGES}}
     {{#FRAMEWORKS}}\\textbf{Frameworks}{: {{FRAMEWORKS}}} \\\\{{/FRAMEWORKS}}
     {{#DATABASES}}\\textbf{Databases}{: {{DATABASES}}} \\\\{{/DATABASES}}
     {{#TOOLS}}\\textbf{Developer Tools}{: {{TOOLS}}} \\\\{{/TOOLS}}
     {{#CLOUD}}\\textbf{Cloud/DevOps}{: {{CLOUD}}}{{/CLOUD}}
    }}
 \\end{itemize}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications}
\\begin{itemize}[leftmargin=0.15in, label={}]
{{CERTIFICATION_ITEMS}}
\\end{itemize}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  deedy_two_column: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[margin=0.45in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage{xcolor}
\\usepackage[hidelinks]{hyperref}

\\definecolor{primary}{RGB}{15, 23, 42}
\\definecolor{accent}{RGB}{15, 118, 110}
\\definecolor{slate}{RGB}{71, 85, 105}

\\pagestyle{empty}
\\raggedbottom
\\raggedright

\\titleformat{\\section}{\\color{accent}\\scshape\\large\\bfseries}{}{0em}{}[\\color{accent}\\hrule height 0.8pt]
\\titlespacing*{\\section}{0pt}{8pt}{3pt}

\\setlist[itemize]{noitemsep, topsep=1pt, leftmargin=10pt}

\\begin{document}

% Top Header
\\begin{center}
    {\\Huge \\bfseries \\color{primary} {{FULL_NAME}}} \\\\[3pt]
    \\small \\color{slate} {{LOCATION}} ~$\\cdot$~ {{PHONE}} ~$\\cdot$~ \\href{mailto:{{EMAIL}}}{{EMAIL}} ~$\\cdot$~ \\href{{{LINKEDIN}}}{LinkedIn} ~$\\cdot$~ \\href{{{GITHUB}}}{GitHub}
\\end{center}
\\vspace{-4pt}

% Two-Column Body via Minipages
\\begin{minipage}[t]{0.32\\textwidth}
\\vspace{0pt}

\\section{Education}
{{EDUCATION_ITEMS_COMPACT}}

\\section{Skills}
\\small
{{#LANGUAGES}}\\textbf{Languages:}\\\\ {{LANGUAGES}} \\\\[3pt]{{/LANGUAGES}}
{{#FRAMEWORKS}}\\textbf{Frameworks:}\\\\ {{FRAMEWORKS}} \\\\[3pt]{{/FRAMEWORKS}}
{{#DATABASES}}\\textbf{Databases:}\\\\ {{DATABASES}} \\\\[3pt]{{/DATABASES}}
{{#TOOLS}}\\textbf{Dev Tools:}\\\\ {{TOOLS}} \\\\[3pt]{{/TOOLS}}
{{#CLOUD}}\\textbf{Cloud/DevOps:}\\\\ {{CLOUD}} \\\\[3pt]{{/CLOUD}}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications}
{{CERTIFICATION_ITEMS_COMPACT}}
{{/HAS_CERTIFICATIONS}}

\\section{Links}
\\small
{{#LINKEDIN}}\\href{{{LINKEDIN}}}{LinkedIn Profile}\\\\{{/LINKEDIN}}
{{#GITHUB}}\\href{{{GITHUB}}}{GitHub Portfolio}\\\\{{/GITHUB}}
{{#PORTFOLIO}}\\href{{{PORTFOLIO}}}{Personal Website}{{/PORTFOLIO}}

\\end{minipage}
\\hfill
\\begin{minipage}[t]{0.65\\textwidth}
\\vspace{0pt}

{{#SUMMARY}}
\\section{Professional Summary}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Experience}
{{EXPERIENCE_ITEMS}}

\\section{Key Projects}
{{PROJECT_ITEMS}}

\\end{minipage}

\\end{document}
`,

  modern_sidebar: `\\documentclass[letterpaper,10pt]{article}
\\usepackage[margin=0.45in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage{xcolor}
\\usepackage[hidelinks]{hyperref}

\\definecolor{brandNavy}{RGB}{20, 35, 60}
\\definecolor{royalBlue}{RGB}{37, 99, 235}
\\definecolor{darkText}{RGB}{30, 41, 59}

\\pagestyle{empty}
\\raggedbottom
\\raggedright

\\titleformat{\\section}{\\color{brandNavy}\\scshape\\large\\bfseries}{}{0em}{}[\\color{royalBlue}\\hrule height 1pt]
\\titlespacing*{\\section}{0pt}{9pt}{4pt}

\\setlist[itemize]{noitemsep, topsep=1.5pt, leftmargin=11pt}

\\begin{document}

% Header Block
{\\Huge \\bfseries \\color{brandNavy} {{FULL_NAME}}} \\\\[2pt]
{\\small \\color{royalBlue} \\textbf{Executive Software Engineer \\& Architect}} \\\\[2pt]
{\\small {{LOCATION}} ~|~ {{PHONE}} ~|~ \\href{mailto:{{EMAIL}}}{{EMAIL}} ~|~ \\href{{{LINKEDIN}}}{LinkedIn} ~|~ \\href{{{GITHUB}}}{GitHub}}
\\vspace{4pt}
\\hrule height 0.5pt
\\vspace{6pt}

% Two-Column Sidebar Architecture
\\begin{minipage}[t]{0.31\\textwidth}
\\vspace{0pt}

\\section{Core Stack}
\\small
{{#LANGUAGES}}\\textbf{Languages:}\\\\ {{LANGUAGES}} \\\\[3pt]{{/LANGUAGES}}
{{#FRAMEWORKS}}\\textbf{Frameworks:}\\\\ {{FRAMEWORKS}} \\\\[3pt]{{/FRAMEWORKS}}
{{#DATABASES}}\\textbf{Databases:}\\\\ {{DATABASES}} \\\\[3pt]{{/DATABASES}}
{{#TOOLS}}\\textbf{Tools:}\\\\ {{TOOLS}} \\\\[3pt]{{/TOOLS}}
{{#CLOUD}}\\textbf{Cloud Infrastructure:}\\\\ {{CLOUD}} \\\\[3pt]{{/CLOUD}}

\\section{Education}
{{EDUCATION_ITEMS_COMPACT}}

{{#HAS_CERTIFICATIONS}}
\\section{Credentials}
{{CERTIFICATION_ITEMS_COMPACT}}
{{/HAS_CERTIFICATIONS}}

\\end{minipage}
\\hfill
\\begin{minipage}[t]{0.66\\textwidth}
\\vspace{0pt}

{{#SUMMARY}}
\\section{Executive Summary}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Leadership \\& Experience}
{{EXPERIENCE_ITEMS}}

\\section{Technical Initiatives}
{{PROJECT_ITEMS}}

\\end{minipage}

\\end{document}
`,

  rendercv_classic: `\\documentclass[10pt, letterpaper]{article}
\\usepackage[margin=0.7in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}

\\pagestyle{empty}
\\raggedright

\\titleformat{\\section}{\\large\\bfseries\\uppercase}{}{0em}{}[\\titleline{\\hrule height 0.5pt}]
\\titlespacing*{\\section}{0pt}{12pt}{4pt}

\\setlist[itemize]{leftmargin=14pt, topsep=2pt, itemsep=1.5pt}

\\begin{document}

\\begin{center}
    {\\Large \\bfseries {{FULL_NAME}}} \\\\ \\vspace{2pt}
    \\small {{LOCATION}} $|$ {{PHONE}} $|$ {{EMAIL}} $|$ \\href{{{LINKEDIN}}}{LinkedIn} $|$ \\href{{{GITHUB}}}{GitHub}
\\end{center}

{{#SUMMARY}}
\\section{Summary}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Education}
{{EDUCATION_ITEMS}}

\\section{Professional Experience}
{{EXPERIENCE_ITEMS}}

\\section{Technical Projects}
{{PROJECT_ITEMS}}

\\section{Technical Skills}
\\small
\\begin{tabular}{@{}p{0.22\\textwidth}p{0.75\\textwidth}@{}}
{{#LANGUAGES}}\\textbf{Languages:} & {{LANGUAGES}} \\\\{{/LANGUAGES}}
{{#FRAMEWORKS}}\\textbf{Frameworks:} & {{FRAMEWORKS}} \\\\{{/FRAMEWORKS}}
{{#DATABASES}}\\textbf{Databases:} & {{DATABASES}} \\\\{{/DATABASES}}
{{#TOOLS}}\\textbf{Tools \\& Software:} & {{TOOLS}} \\\\{{/TOOLS}}
{{#CLOUD}}\\textbf{Cloud Systems:} & {{CLOUD}} \\\\{{/CLOUD}}
\\end{tabular}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  modern_swe: `\\documentclass[10pt,letterpaper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.6in]{geometry}
\\usepackage{hyperref}
\\usepackage{enumitem}
\\usepackage{xcolor}

\\definecolor{primary}{RGB}{30, 58, 138}
\\definecolor{darkgray}{RGB}{51, 51, 51}

\\hypersetup{
    colorlinks=true,
    linkcolor=primary,
    urlcolor=primary,
}

\\pagestyle{empty}
\\raggedright

\\newcommand{\\secheader}[1]{
  \\vspace{6pt}
  {\\large \\bfseries \\color{primary} #1}
  \\vspace{2pt}
  {\\color{primary}\\hrule height 1pt}
  \\vspace{4pt}
}

\\setlist[itemize]{leftmargin=*,itemsep=2pt,topsep=2pt,parsep=0pt}

\\begin{document}

\\begin{center}
    {\\huge \\bfseries \\color{primary} {{FULL_NAME}}} \\\\[4pt]
    \\color{darkgray}
    {{LOCATION}} ~|~ {{PHONE}} ~|~ \\href{mailto:{{EMAIL}}}{{EMAIL}} \\\\[3pt]
    \\href{{{LINKEDIN}}}{LinkedIn} ~|~ \\href{{{GITHUB}}}{GitHub} ~|~ \\href{{{PORTFOLIO}}}{Portfolio}
\\end{center}

{{#SUMMARY}}
\\secheader{Summary}
{{SUMMARY}}
{{/SUMMARY}}

\\secheader{Experience}
{{EXPERIENCE_ITEMS}}

\\secheader{Projects}
{{PROJECT_ITEMS}}

\\secheader{Skills \\& Expertise}
\\begin{itemize}
    {{#LANGUAGES}}\\item \\textbf{Programming Languages:} {{LANGUAGES}}{{/LANGUAGES}}
    {{#FRAMEWORKS}}\\item \\textbf{Frameworks \\& Libraries:} {{FRAMEWORKS}}{{/FRAMEWORKS}}
    {{#DATABASES}}\\item \\textbf{Databases \\& Storage:} {{DATABASES}}{{/DATABASES}}
    {{#TOOLS}}\\item \\textbf{Tools \\& Infrastructure:} {{TOOLS}}{{/TOOLS}}
    {{#CLOUD}}\\item \\textbf{Cloud \\& Architecture:} {{CLOUD}}{{/CLOUD}}
\\end{itemize}

\\secheader{Education}
{{EDUCATION_ITEMS}}

{{#HAS_CERTIFICATIONS}}
\\secheader{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  awesome_clean: `\\documentclass[10pt, letterpaper]{article}
\\usepackage[margin=0.65in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{xcolor}

\\definecolor{charcoal}{RGB}{44, 53, 64}
\\definecolor{subtext}{RGB}{85, 95, 110}

\\pagestyle{empty}
\\raggedright

\\titleformat{\\section}{\\color{charcoal}\\large\\bfseries\\scshape}{}{0em}{}[\\color{charcoal}\\hrule height 0.6pt]
\\titlespacing*{\\section}{0pt}{10pt}{5pt}

\\setlist[itemize]{leftmargin=12pt, topsep=1pt, itemsep=1.5pt}

\\begin{document}

{\\Huge \\bfseries \\color{charcoal} {{FULL_NAME}}} \\\\
\\vspace{2pt}
{\\small \\color{subtext} {{LOCATION}} \\quad $\\cdot$ \\quad {{PHONE}} \\quad $\\cdot$ \\quad \\href{mailto:{{EMAIL}}}{{EMAIL}} \\quad $\\cdot$ \\quad \\href{{{LINKEDIN}}}{LinkedIn} \\quad $\\cdot$ \\quad \\href{{{GITHUB}}}{GitHub}}

\\vspace{6pt}

{{#SUMMARY}}
\\section{Profile}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Experience}
{{EXPERIENCE_ITEMS}}

\\section{Projects}
{{PROJECT_ITEMS}}

\\section{Education}
{{EDUCATION_ITEMS}}

\\section{Skills}
\\small
\\begin{description}[font=\\normalfont\\bfseries, leftmargin=0pt, style=nextline]
{{#LANGUAGES}}\\item[Languages:] {{LANGUAGES}}{{/LANGUAGES}}
{{#FRAMEWORKS}}\\item[Frameworks \\& Libraries:] {{FRAMEWORKS}}{{/FRAMEWORKS}}
{{#DATABASES}}\\item[Databases:] {{DATABASES}}{{/DATABASES}}
{{#TOOLS}}\\item[Developer Tools:] {{TOOLS}}{{/TOOLS}}
{{#CLOUD}}\\item[Cloud Infrastructure:] {{CLOUD}}{{/CLOUD}}
\\end{description}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  tech_lead_executive: `\\documentclass[10pt, letterpaper]{article}
\\usepackage[margin=0.6in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{xcolor}

\\definecolor{navy}{RGB}{20, 35, 60}
\\definecolor{slate}{RGB}{70, 80, 95}

\\pagestyle{empty}
\\raggedright

\\titleformat{\\section}{\\color{navy}\\large\\bfseries\\uppercase}{}{0em}{}[\\color{slate}\\hrule height 0.7pt]
\\titlespacing*{\\section}{0pt}{11pt}{4pt}

\\setlist[itemize]{leftmargin=12pt, topsep=1pt, itemsep=1.5pt}

\\begin{document}

\\begin{center}
    {\\Huge \\bfseries \\color{navy} {{FULL_NAME}}} \\\\[2pt]
    {\\small \\color{slate} {{LOCATION}} ~|~ {{PHONE}} ~|~ \\href{mailto:{{EMAIL}}}{{EMAIL}} ~|~ \\href{{{LINKEDIN}}}{LinkedIn} ~|~ \\href{{{GITHUB}}}{GitHub}}
\\end{center}

{{#SUMMARY}}
\\section{Executive Summary}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Core Experience}
{{EXPERIENCE_ITEMS}}

\\section{Key Technical Projects}
{{PROJECT_ITEMS}}

\\section{Education \\& Academic Background}
{{EDUCATION_ITEMS}}

\\section{Domain Expertise \\& Core Stack}
\\small
{{#LANGUAGES}}\\textbf{Languages:} {{LANGUAGES}} \\\\{{/LANGUAGES}}
{{#FRAMEWORKS}}\\textbf{Frameworks \\& Libraries:} {{FRAMEWORKS}} \\\\{{/FRAMEWORKS}}
{{#DATABASES}}\\textbf{Databases \\& Storage:} {{DATABASES}} \\\\{{/DATABASES}}
{{#TOOLS}}\\textbf{Platforms \\& DevOps:} {{TOOLS}} \\\\{{/TOOLS}}
{{#CLOUD}}\\textbf{Cloud Infrastructure:} {{CLOUD}}{{/CLOUD}}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications \\& Credentials}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  developer_mono: `\\documentclass[10pt, letterpaper]{article}
\\usepackage[margin=0.65in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{xcolor}

\\definecolor{codebg}{RGB}{30, 30, 35}
\\definecolor{accent}{RGB}{180, 80, 50}

\\pagestyle{empty}
\\raggedright

\\titleformat{\\section}{\\large\\bfseries\\ttfamily}{}{0em}{}[\\hrule height 0.5pt]
\\titlespacing*{\\section}{0pt}{10pt}{4pt}

\\setlist[itemize]{leftmargin=12pt, topsep=1pt, itemsep=1.5pt}

\\begin{document}

{\\Huge \\bfseries \\ttfamily {{FULL_NAME}}} \\\\ \\vspace{2pt}
{\\small {{LOCATION}} $|$ {{PHONE}} $|$ \\href{mailto:{{EMAIL}}}{{EMAIL}} $|$ \\href{{{LINKEDIN}}}{LinkedIn} $|$ \\href{{{GITHUB}}}{GitHub}}

\\vspace{6pt}

{{#SUMMARY}}
\\section{// Profile Summary}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{// Experience}
{{EXPERIENCE_ITEMS}}

\\section{// Technical Projects}
{{PROJECT_ITEMS}}

\\section{// Education}
{{EDUCATION_ITEMS}}

\\section{// Skills Stack}
\\small
{{#LANGUAGES}}\\textbf{Languages:} {{LANGUAGES}} \\\\{{/LANGUAGES}}
{{#FRAMEWORKS}}\\textbf{Frameworks:} {{FRAMEWORKS}} \\\\{{/FRAMEWORKS}}
{{#DATABASES}}\\textbf{Databases:} {{DATABASES}} \\\\{{/DATABASES}}
{{#TOOLS}}\\textbf{Tools:} {{TOOLS}} \\\\{{/TOOLS}}
{{#CLOUD}}\\textbf{Cloud:} {{CLOUD}}{{/CLOUD}}

{{#HAS_CERTIFICATIONS}}
\\section{// Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  compact_onepage: `\\documentclass[9pt,letterpaper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.4in]{geometry}
\\usepackage{hyperref}
\\usepackage{enumitem}
\\usepackage{xcolor}

\\definecolor{navy}{RGB}{15, 23, 42}

\\hypersetup{
    colorlinks=true,
    linkcolor=navy,
    urlcolor=navy,
}

\\pagestyle{empty}
\\raggedright

\\newcommand{\\compactsection}[1]{
  \\vspace{4pt}
  {\\bfseries \\color{navy} \\MakeUppercase{#1}}
  \\vspace{1pt}
  \\hrule
  \\vspace{3pt}
}

\\setlist[itemize]{leftmargin=*,itemsep=1pt,topsep=1pt,parsep=0pt}

\\begin{document}

\\begin{center}
    {\\Large \\bfseries \\color{navy} {{FULL_NAME}}} \\\\[2pt]
    \\small {{LOCATION}} ~$\\cdot$~ {{PHONE}} ~$\\cdot$~ {{EMAIL}} ~$\\cdot$~ \\href{{{LINKEDIN}}}{LinkedIn} ~$\\cdot$~ \\href{{{GITHUB}}}{GitHub}
\\end{center}

\\compactsection{Skills}
\\small
\\textbf{Languages:} {{LANGUAGES}} ~$\\cdot$~ \\textbf{Frameworks:} {{FRAMEWORKS}} ~$\\cdot$~ \\textbf{Tools:} {{TOOLS}} ~$\\cdot$~ \\textbf{Cloud/DB:} {{CLOUD}}

\\compactsection{Experience}
{{EXPERIENCE_ITEMS}}

\\compactsection{Projects}
{{PROJECT_ITEMS}}

\\compactsection{Education}
{{EDUCATION_ITEMS}}

{{#HAS_CERTIFICATIONS}}
\\compactsection{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  simple_serif: `\\documentclass[11pt, letterpaper]{article}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}

\\pagestyle{empty}
\\raggedright

\\titleformat{\\section}{\\Large\\scshape\\center}{}{0em}{}[\\vspace{-4pt}\\hrule height 0.4pt]
\\titlespacing*{\\section}{0pt}{14pt}{6pt}

\\setlist[itemize]{leftmargin=16pt, topsep=2pt, itemsep=2pt}

\\begin{document}

\\begin{center}
    {\\Huge \\scshape {{FULL_NAME}}} \\\\[4pt]
    \\small {{LOCATION}} \\quad $\\diamond$ \\quad {{PHONE}} \\quad $\\diamond$ \\quad {{EMAIL}} \\\\
    \\small \\href{{{LINKEDIN}}}{LinkedIn} \\quad $\\diamond$ \\quad \\href{{{GITHUB}}}{GitHub}
\\end{center}

{{#SUMMARY}}
\\section{Objective}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Education}
{{EDUCATION_ITEMS}}

\\section{Experience}
{{EXPERIENCE_ITEMS}}

\\section{Projects}
{{PROJECT_ITEMS}}

\\section{Skills}
\\small
\\begin{description}[font=\\normalfont\\scshape, leftmargin=0pt]
{{#LANGUAGES}}\\item[Languages:] {{LANGUAGES}}{{/LANGUAGES}}
{{#FRAMEWORKS}}\\item[Frameworks:] {{FRAMEWORKS}}{{/FRAMEWORKS}}
{{#DATABASES}}\\item[Databases:] {{DATABASES}}{{/DATABASES}}
{{#TOOLS}}\\item[Tools:] {{TOOLS}}{{/TOOLS}}
{{#CLOUD}}\\item[Cloud:] {{CLOUD}}{{/CLOUD}}
\\end{description}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  minimalist_sans: `\\documentclass[10pt, letterpaper]{article}
\\usepackage[margin=0.6in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}

\\pagestyle{empty}
\\raggedright

\\titleformat{\\section}{\\large\\bfseries\\scshape}{}{0em}{}[\\rule{\\textwidth}{0.4pt}]
\\titlespacing*{\\section}{0pt}{10pt}{4pt}

\\setlist[itemize]{leftmargin=12pt, topsep=1pt, itemsep=1.5pt}

\\begin{document}

\\begin{center}
    {\\Huge \\bfseries {{FULL_NAME}}} \\\\ \\vspace{2pt}
    \\small {{LOCATION}} \\quad $\\bullet$ \\quad {{PHONE}} \\quad $\\bullet$ \\quad \\href{mailto:{{EMAIL}}}{{EMAIL}} \\\\
    \\small \\href{{{LINKEDIN}}}{LinkedIn} \\quad $\\bullet$ \\quad \\href{{{GITHUB}}}{GitHub}
\\end{center}

{{#SUMMARY}}
\\section{Summary}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Experience}
{{EXPERIENCE_ITEMS}}

\\section{Projects}
{{PROJECT_ITEMS}}

\\section{Education}
{{EDUCATION_ITEMS}}

\\section{Skills}
\\small
{{#LANGUAGES}}\\textbf{Languages:} {{LANGUAGES}} \\\\{{/LANGUAGES}}
{{#FRAMEWORKS}}\\textbf{Frameworks:} {{FRAMEWORKS}} \\\\{{/FRAMEWORKS}}
{{#DATABASES}}\\textbf{Databases:} {{DATABASES}} \\\\{{/DATABASES}}
{{#TOOLS}}\\textbf{Developer Tools:} {{TOOLS}} \\\\{{/TOOLS}}
{{#CLOUD}}\\textbf{Cloud Infrastructure:} {{CLOUD}}{{/CLOUD}}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  creative_accent: `\\documentclass[10pt, letterpaper]{article}
\\usepackage[margin=0.6in]{geometry}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{xcolor}

\\definecolor{terracotta}{RGB}{184, 80, 66}
\\definecolor{darkslate}{RGB}{40, 45, 52}

\\pagestyle{empty}
\\raggedright

\\titleformat{\\section}{\\color{terracotta}\\large\\bfseries\\scshape}{}{0em}{}[\\color{terracotta}\\hrule height 0.8pt]
\\titlespacing*{\\section}{0pt}{10pt}{4pt}

\\setlist[itemize]{leftmargin=12pt, topsep=1pt, itemsep=1.5pt}

\\begin{document}

{\\Huge \\bfseries \\color{darkslate} {{FULL_NAME}}} \\\\ \\vspace{2pt}
{\\small \\color{darkslate} {{LOCATION}} \\quad $\\cdot$ \\quad {{PHONE}} \\quad $\\cdot$ \\quad \\href{mailto:{{EMAIL}}}{{EMAIL}} \\quad $\\cdot$ \\quad \\href{{{LINKEDIN}}}{LinkedIn} \\quad $\\cdot$ \\quad \\href{{{GITHUB}}}{GitHub}}

\\vspace{6pt}

{{#SUMMARY}}
\\section{Summary}
\\small {{{SUMMARY}}}
{{/SUMMARY}}

\\section{Experience}
{{EXPERIENCE_ITEMS}}

\\section{Projects}
{{PROJECT_ITEMS}}

\\section{Education}
{{EDUCATION_ITEMS}}

\\section{Technical Skills}
\\small
{{#LANGUAGES}}\\textbf{Languages:} {{LANGUAGES}} \\\\{{/LANGUAGES}}
{{#FRAMEWORKS}}\\textbf{Frameworks:} {{FRAMEWORKS}} \\\\{{/FRAMEWORKS}}
{{#DATABASES}}\\textbf{Databases:} {{DATABASES}} \\\\{{/DATABASES}}
{{#TOOLS}}\\textbf{Tools:} {{TOOLS}} \\\\{{/TOOLS}}
{{#CLOUD}}\\textbf{Cloud:} {{CLOUD}}{{/CLOUD}}

{{#HAS_CERTIFICATIONS}}
\\section{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,

  minimal_ats: `\\documentclass[10pt,letterpaper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=0.5in]{geometry}
\\usepackage{hyperref}
\\usepackage{enumitem}
\\usepackage{xcolor}

\\hypersetup{
    colorlinks=true,
    linkcolor=black,
    filecolor=black,      
    urlcolor=blue!70!black,
}

\\pagestyle{empty}
\\raggedright
\\raggedbottom

% Custom section command for clean ATS line
\\newcommand{\\resumesection}[1]{
  \\vspace{8pt}
  {\\large \\bfseries \\MakeUppercase{#1}}
  \\vspace{2pt}
  \\hrule
  \\vspace{4pt}
}

\\setlist[itemize]{leftmargin=*,itemsep=1pt,topsep=1pt,parsep=0pt}

\\begin{document}

% HEADER
\\begin{center}
    {\\huge \\bfseries {{FULL_NAME}}} \\\\[4pt]
    {{LOCATION}} \\ \\textbullet\\ {{PHONE}} \\ \\textbullet\\ {{EMAIL}} \\\\[2pt]
    \\href{{{LINKEDIN}}}{LinkedIn} \\ \\textbullet\\ \\href{{{GITHUB}}}{GitHub} \\ \\textbullet\\ \\href{{{PORTFOLIO}}}{Portfolio}
\\end{center}

{{#SUMMARY}}
\\resumesection{Professional Summary}
{{SUMMARY}}
{{/SUMMARY}}

% EXPERIENCE
\\resumesection{Work Experience}
{{EXPERIENCE_ITEMS}}

% EDUCATION
\\resumesection{Education}
{{EDUCATION_ITEMS}}

% PROJECTS
\\resumesection{Technical Projects}
{{PROJECT_ITEMS}}

% SKILLS
\\resumesection{Technical Skills}
\\begin{itemize}
    {{#LANGUAGES}}\\item \\textbf{Languages:} {{LANGUAGES}}{{/LANGUAGES}}
    {{#FRAMEWORKS}}\\item \\textbf{Frameworks \\& Libraries:} {{FRAMEWORKS}}{{/FRAMEWORKS}}
    {{#DATABASES}}\\item \\textbf{Databases:} {{DATABASES}}{{/DATABASES}}
    {{#TOOLS}}\\item \\textbf{Tools \\& Platforms:} {{TOOLS}}{{/TOOLS}}
    {{#CLOUD}}\\item \\textbf{Cloud \\& DevOps:} {{CLOUD}}{{/CLOUD}}
    {{#OTHER_SKILLS}}\\item \\textbf{Other:} {{OTHER_SKILLS}}{{/OTHER_SKILLS}}
\\end{itemize}

% CERTIFICATIONS
{{#HAS_CERTIFICATIONS}}
\\resumesection{Certifications}
{{CERTIFICATION_ITEMS}}
{{/HAS_CERTIFICATIONS}}

\\end{document}
`,
};

// Aliases for compatibility
templateSources.deedy_style = templateSources.deedy_two_column;
