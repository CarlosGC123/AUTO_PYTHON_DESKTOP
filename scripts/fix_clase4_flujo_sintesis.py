"""
Fix clase4.tex (Python Desktop):
  1. Redesign Flujo Completo tikzpicture (taller boxes, separators, better fonts/arrows)
  2. Split Sintesis frame: remove warningbox and create separate 'Proxima Clase' frame
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO PYTHON DESKTOP\clase4.tex'

with open(path, 'r', encoding='utf-8', newline='') as f:
    lines = f.readlines()

def find_frame(lines, title_substr, start=0):
    s = e = None
    for i, ln in enumerate(lines):
        if i < start:
            continue
        if '\\begin{frame}' in ln and title_substr in ln:
            s = i
        if s is not None and i > s and '\\end{frame}' in ln:
            e = i
            break
    return s, e

def nl(text):
    return text + '\r\n'

# ── 1. Flujo Completo ────────────────────────────────────────────────────────
s1, e1 = find_frame(lines, 'Flujo Completo')
print(f'Flujo Completo: L{s1+1} to L{e1+1}')

new_flujo = [
    nl(r'	\begin{frame}{\faExchange\ Flujo Completo con las tres capas}'),
    nl(r'		\vspace{-0.7em}'),
    nl(r'		\begin{center}'),
    nl(r'			\begin{tikzpicture}[scale=1.0]'),
    nl(r'				%% === Guiones de Prueba ==='),
    nl(r'				\draw[fill=primaryblue!15, rounded corners=5pt] (0,5.05) rectangle (14,6.3);'),
    nl(r'				\draw[primaryblue!30, line width=0.5pt] (2.7,5.05) -- (2.7,6.3);'),
    nl(r"				\node[font=\small\bfseries, text=primaryblue, align=center] at (1.35,5.675) {\faFileText\\Guiones};"),
    nl(r'				\node[font=\footnotesize] at (4.2,5.9) {\texttt{.feature}};'),
    nl(r'				\draw[->, thick, primaryblue!70] (5.2,5.675) -- (5.9,5.675);'),
    nl(r'				\node[font=\footnotesize] at (8.0,5.9) {\texttt{steps/ given, when, then}};'),
    nl(r'				\draw[->, thick, primaryblue!70] (10.2,5.675) -- (10.9,5.675);'),
    nl(r'				\node[font=\footnotesize] at (12.3,5.9) {\texttt{context.gestor}};'),
    nl(r"				\node[font=\scriptsize, text=deepgray] at (8.4,5.35) {Orquesta sin l\'ogica t\'ecnica --- sin tocar el SUT};"),
    nl(r'				'),
    nl(r'				\draw[->, line width=1.5pt, deepgray] (7.0,5.05) -- (7.0,4.6);'),
    nl(r'				'),
    nl(r"				%% === Librer\'ias Base ==="),
    nl(r'				\draw[fill=premiumgold!20, rounded corners=5pt] (0,3.4) rectangle (14,4.6);'),
    nl(r'				\draw[premiumgold!50, line width=0.5pt] (2.7,3.4) -- (2.7,4.6);'),
    nl(r"				\node[font=\small\bfseries, text=premiumgold!80!black, align=center] at (1.35,4.0) {\faWrench\\Librer\'ias};"),
    nl(r'				\node[font=\footnotesize] at (4.5,4.3) {\texttt{behave.ini}};'),
    nl(r'				\node[font=\footnotesize] at (8.3,4.3) {\texttt{HooksCicloVida.py}};'),
    nl(r"				\node[font=\footnotesize] at (12.0,4.3) {\texttt{LectorConfig $\rightarrow$ settings.yaml}};"),
    nl(r"				\node[font=\scriptsize, text=deepgray] at (8.0,3.68) {Soporte transversal --- sin conocer al SUT};"),
    nl(r'				'),
    nl(r'				\draw[->, line width=1.5pt, deepgray] (7.0,3.4) -- (7.0,2.95);'),
    nl(r'				'),
    nl(r"				%% === L\'ogica de Negocio ==="),
    nl(r'				\draw[fill=successgreen!15, rounded corners=5pt] (0,1.75) rectangle (14,2.95);'),
    nl(r'				\draw[successgreen!35, line width=0.5pt] (2.7,1.75) -- (2.7,2.95);'),
    nl(r"				\node[font=\small\bfseries, text=successgreen!80!black, align=center] at (1.35,2.35) {\faBuilding\\Negocio};"),
    nl(r'				\node[font=\footnotesize] at (4.8,2.65) {\texttt{HacerClick.Ejecutar()}};'),
    nl(r'				\draw[->, thick, successgreen!80!black] (6.85,2.35) -- (7.55,2.35);'),
    nl(r'				\node[font=\footnotesize] at (9.2,2.65) {\texttt{CalculadoraPage}};'),
    nl(r'				\draw[->, thick, successgreen!80!black] (10.85,2.35) -- (11.55,2.35);'),
    nl(r"				\node[font=\footnotesize] at (12.8,2.65) {\texttt{ElementoEsVisible}};"),
    nl(r"				\node[font=\scriptsize, text=deepgray] at (8.5,2.0) {\'Unico punto de contacto con el SUT};"),
    nl(r'				'),
    nl(r'				\draw[->, line width=1.5pt, deepgray] (7.0,1.75) -- (7.0,1.3);'),
    nl(r'				'),
    nl(r'				%% === SUT ==='),
    nl(r'				\draw[fill=deepgray!15, rounded corners=5pt] (0,0.1) rectangle (14,1.3);'),
    nl(r'				\draw[deepgray!35, line width=0.5pt] (2.7,0.1) -- (2.7,1.3);'),
    nl(r'				\node[font=\small\bfseries, align=center] at (1.35,0.7) {\faDesktop\\SUT};'),
    nl(r"				\node[font=\footnotesize] at (8.5,0.7) {pywinauto\ \texttt{click\_input()} / \texttt{exists()} $\rightarrow$ App Windows};"),
    nl(r'			\end{tikzpicture}'),
    nl(r'		\end{center}'),
    nl(r'	\end{frame}'),
]

lines = lines[:s1] + new_flujo + lines[e1+1:]
print(f'  -> {len(lines)} lines after Flujo replacement')

# ── 2. Síntesis: remove warningbox, add new frame ────────────────────────────
s2, e2 = find_frame(lines, 'ntesis')
print(f'Sintesis: L{s2+1} to L{e2+1}')

# Find warningbox boundaries within the frame
wb_s = wb_e = None
for i in range(s2, e2+1):
    if '\\begin{warningbox}' in lines[i]:
        wb_s = i
    if wb_s is not None and i > wb_s and '\\end{warningbox}' in lines[i]:
        wb_e = i
        break
print(f'  Warningbox: L{wb_s+1} to L{wb_e+1}')

# After warningbox: \t\t\end{columns} then \t\end{frame}
# We keep lines s2..wb_s-1, then close columns+frame, then add new frame
new_proxima = [
    nl('\t\t\\end{columns}'),
    nl('\t\\end{frame}'),
    nl(''),
    nl("\t\\begin{frame}{\\faArrowRight\\ Pr\\'oxima Clase: Clase 5 --- BDD con Behave}"),
    nl('\t\t\\begin{columns}'),
    nl('\t\t\t\\column{0.5\\textwidth}'),
    nl('\t\t\t\\begin{keybox}'),
    nl("\t\t\t\t\\textbf{\\faBullseye\\ Temas de la Clase 5:}"),
    nl('\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryblue}{\\faArrowRight}, leftmargin=*]'),
    nl("\t\t\t\t\t\\item Scenarios avanzados y Scenario Outline"),
    nl("\t\t\t\t\t\\item DataTables y transformaci\\'on de datos"),
    nl("\t\t\t\t\t\\item Tags: filtrado y ejecuci\\'on selectiva"),
    nl("\t\t\t\t\t\\item Hooks avanzados con contexto"),
    nl('\t\t\t\t\\end{itemize}'),
    nl('\t\t\t\\end{keybox}'),
    nl('\t\t\t\\column{0.5\\textwidth}'),
    nl('\t\t\t\\begin{warningbox}'),
    nl("\t\t\t\t\\textbf{\\faExclamationTriangle\\ Requisito previo:}\\\\[3pt]"),
    nl("\t\t\t\tTener claro el flujo de las tres capas: Feature $\\rightarrow$ Steps $\\rightarrow$ Tasks/Interactions $\\rightarrow$ SUT.\\\\[5pt]"),
    nl("\t\t\t\t\\textbf{\\faCheckCircle\\ Al terminar Clase 5} "
       "sabrás escribir pruebas BDD profesionales con Behave usando el framework."),
    nl('\t\t\t\\end{warningbox}'),
    nl('\t\t\\end{columns}'),
    nl('\t\\end{frame}'),
]

lines = lines[:wb_s] + new_proxima + lines[e2+1:]
print(f'  -> {len(lines)} lines after Sintesis split')

# ── Write ─────────────────────────────────────────────────────────────────────
with open(path, 'w', encoding='utf-8', newline='') as f:
    f.writelines(lines)

# Verify
print('\nVerification - frame titles around changes:')
for i, ln in enumerate(lines, 1):
    if '\\begin{frame}' in ln and any(k in ln for k in ['Flujo','ntesis','xima','Puntos Clave']):
        print(f'  L{i}: {ln.rstrip()[:80]}')
print(f'\nTotal lines: {len(lines)}')
