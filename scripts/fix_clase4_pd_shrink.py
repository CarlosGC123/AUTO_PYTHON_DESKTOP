"""
Fix overflowing frames in AUTO PYTHON DESKTOP/clase4.tex
Adds [shrink=N] and inserts \vspace{-0.5em} where needed.
Frames skipped: Puntos Clave and final plain frame.
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO PYTHON DESKTOP\clase4.tex'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

original = content

# ── Simple title replacements (just add [shrink=N]) ──────────────────────────
simple_shrinks = [
    # Frames that already have \vspace after the title
    (
        r'\begin{frame}{\faCubes\ \textquestiondown Por qu\'e separar en tres capas?}',
        r'\begin{frame}[shrink=15]{\faCubes\ \textquestiondown Por qu\'e separar en tres capas?}',
    ),
    (
        r'\begin{frame}{\faFileText\ Guiones de Prueba: \texttt{features/} --- Gherkin}',
        r'\begin{frame}[shrink=15]{\faFileText\ Guiones de Prueba: \texttt{features/} --- Gherkin}',
    ),
    (
        r'\begin{frame}{\faWrench\ Guiones de Prueba: \texttt{behave.ini} y \texttt{environment.py}}',
        r'\begin{frame}[shrink=15]{\faWrench\ Guiones de Prueba: \texttt{behave.ini} y \texttt{environment.py}}',
    ),
    (
        r'\begin{frame}{\faCode\ Guiones de Prueba: \texttt{steps/} --- Mapeo Gherkin $\rightarrow$ Framework}',
        r'\begin{frame}[shrink=25]{\faCode\ Guiones de Prueba: \texttt{steps/} --- Mapeo Gherkin $\rightarrow$ Framework}',
    ),
    (
        r'\begin{frame}{\faWrench\ Librer\'ias Base: \texttt{util/} --- Helpers del Framework}',
        r'\begin{frame}[shrink=20]{\faWrench\ Librer\'ias Base: \texttt{util/} --- Helpers del Framework}',
    ),
    (
        r'\begin{frame}{\faExchange\ Flujo Completo: C\'omo Fluyen las Tres Capas}',
        r'\begin{frame}[shrink=15]{\faExchange\ Flujo Completo: C\'omo Fluyen las Tres Capas}',
    ),
    (
        r'\begin{frame}{\faStar\ S\'intesis: Las Tres Capas en el Framework Python Desktop}',
        r'\begin{frame}[shrink=15]{\faStar\ S\'intesis: Las Tres Capas en el Framework Python Desktop}',
    ),
    (
        r'\begin{frame}{\faBookmark\ Lecciones Aprendidas}',
        r'\begin{frame}[shrink=15]{\faBookmark\ Lecciones Aprendidas}',
    ),
]

# ── Replacements that also insert \vspace{-0.5em} after the title ────────────
# Pattern: \begin{frame}{TITLE}\n\t\tCONTENT → \begin{frame}[shrink=N]{TITLE}\n\t\t\vspace{-0.5em}\n\t\tCONTENT
vspace_shrinks = [
    # Capas ISTQB overview (starts with \begin{infobox})
    (
        '\t\\begin{frame}{\\faCubes\\ Capas del framework seg\\\'un ISTQB CTAL-TAE v2.0}\n\t\t\\begin{infobox}',
        '\t\\begin{frame}[shrink=10]{\\faCubes\\ Capas del framework seg\\\'un ISTQB CTAL-TAE v2.0}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{infobox}',
    ),
    # hooks/HooksCicloVida.py (starts with \begin{infobox})
    (
        '\t\\begin{frame}{\\faWrench\\ Librer\\\'ias Base: \\texttt{hooks/HooksCicloVida.py}}\n\t\t\\begin{infobox}',
        '\t\\begin{frame}[shrink=20]{\\faWrench\\ Librer\\\'ias Base: \\texttt{hooks/HooksCicloVida.py}}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{infobox}',
    ),
    # config/settings-*.yaml (starts with \begin{columns}[t])
    (
        '\t\\begin{frame}{\\faCog\\ Librer\\\'ias Base: \\texttt{config/settings-*.yaml} y \\texttt{requirements.txt}}\n\t\t\\begin{columns}[t]',
        '\t\\begin{frame}[shrink=20]{\\faCog\\ Librer\\\'ias Base: \\texttt{config/settings-*.yaml} y \\texttt{requirements.txt}}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{columns}[t]',
    ),
    # page/ (starts with \begin{infobox})
    (
        '\t\\begin{frame}{\\faBuilding\\ L\\\'ogica de Negocio: \\texttt{page/} --- Targets del SUT}\n\t\t\\begin{infobox}',
        '\t\\begin{frame}[shrink=20]{\\faBuilding\\ L\\\'ogica de Negocio: \\texttt{page/} --- Targets del SUT}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{infobox}',
    ),
    # tasks/CargarDriver.py (starts with \begin{infobox})
    (
        '\t\\begin{frame}{\\faBuilding\\ L\\\'ogica de Negocio: \\texttt{tasks/CargarDriver.py}}\n\t\t\\begin{infobox}',
        '\t\\begin{frame}[shrink=20]{\\faBuilding\\ L\\\'ogica de Negocio: \\texttt{tasks/CargarDriver.py}}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{infobox}',
    ),
    # interaction/HacerClick.py (starts with \begin{infobox})
    (
        '\t\\begin{frame}{\\faMousePointer\\ L\\\'ogica de Negocio: \\texttt{interaction/HacerClick.py}}\n\t\t\\begin{infobox}',
        '\t\\begin{frame}[shrink=20]{\\faMousePointer\\ L\\\'ogica de Negocio: \\texttt{interaction/HacerClick.py}}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{infobox}',
    ),
    # question/ElementoEsVisible.py (starts with \begin{infobox})
    (
        '\t\\begin{frame}{\\faSearch\\ L\\\'ogica de Negocio: \\texttt{question/ElementoEsVisible.py}}\n\t\t\\begin{infobox}',
        '\t\\begin{frame}[shrink=20]{\\faSearch\\ L\\\'ogica de Negocio: \\texttt{question/ElementoEsVisible.py}}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{infobox}',
    ),
    # Flujo Completo (starts with \begin{center})
    (
        '\t\\begin{frame}{\\faExchange\\ Flujo Completo: C\\\'omo Fluyen las Tres Capas}\n\t\t\\begin{center}',
        '\t\\begin{frame}[shrink=15]{\\faExchange\\ Flujo Completo: C\\\'omo Fluyen las Tres Capas}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{center}',
    ),
    # Sintesis (starts with \begin{columns})
    (
        '\t\\begin{frame}{\\faStar\\ S\\\'intesis: Las Tres Capas en el Framework Python Desktop}\n\t\t\\begin{columns}',
        '\t\\begin{frame}[shrink=15]{\\faStar\\ S\\\'intesis: Las Tres Capas en el Framework Python Desktop}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{columns}',
    ),
    # Lecciones Aprendidas (starts with \begin{infobox})
    (
        '\t\\begin{frame}{\\faBookmark\\ Lecciones Aprendidas}\n\t\t\\begin{infobox}',
        '\t\\begin{frame}[shrink=15]{\\faBookmark\\ Lecciones Aprendidas}\n\t\t\\vspace{-0.5em}\n\t\t\\begin{infobox}',
    ),
]

changes = 0

# Apply vspace_shrinks first (they are more specific and won't conflict with simple_shrinks)
for old, new in vspace_shrinks:
    if old in content:
        content = content.replace(old, new, 1)
        print(f'  [OK] vspace+shrink applied for: {old[:60].strip()!r}')
        changes += 1
    else:
        print(f'  [MISS] vspace+shrink NOT found: {old[:60].strip()!r}')

# Apply simple shrinks (for frames already having vspace)
for old, new in simple_shrinks:
    if old in content:
        content = content.replace(old, new, 1)
        print(f'  [OK] shrink applied for: {old[:60].strip()!r}')
        changes += 1
    else:
        print(f'  [MISS] shrink NOT found: {old[:60].strip()!r}')

if changes == 0:
    print('WARNING: No changes made!')
else:
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'\nSaved {changes} changes to {path}')

# Verify: count [shrink] occurrences
shrink_count = content.count('[shrink=')
print(f'Total [shrink=...] frames in file: {shrink_count}')
