"""
Split the Target (I/II) frame in clase5.tex into two frames.
Copies original lines where content is unchanged to avoid CRLF issues.
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO JAVA WEB\clase5.tex'

with open(path, 'r', encoding='utf-8', newline='') as f:
    lines = f.readlines()

# Find the Target (I/II) frame boundaries (0-indexed)
s = e = None
for i, ln in enumerate(lines):
    if '\\begin{frame}' in ln and 'El Localizador' in ln and '(I/II)' in ln:
        s = i
    if s is not None and i > s and '\\end{frame}' in ln:
        e = i
        break

print(f'Frame found: L{s+1} to L{e+1}')
for off, label in [(0,'frame-start'),(6,'heading'),(9,'comment1'),(13,'comment2'),
                   (17,'btn-last'),(21,'end-kbox1'),(22,'col-right'),(38,'end-cols'),(39,'end-frame')]:
    print(f'  s+{off:2d} ({label}): {lines[s+off].rstrip()[:80]}')


def nl(text):
    return text + '\r\n'


# ── Frame (I/II) ──────────────────────────────────────────────────────────────
f1 = []
f1 += [lines[s], lines[s+1], lines[s+2], lines[s+3], lines[s+4], lines[s+5]]
# Changed heading
f1.append(nl('\t\t\t\\textbf{\\faCode\\ Targets con cadena XPath:}'))
f1 += [lines[s+7], lines[s+8]]          # \begin{keybox}, \small
# CAMPO_EMAIL (skip comment s+9)
f1 += [lines[s+10], lines[s+11], lines[s+12]]
# MENSAJE_ERROR (skip comment s+13)
f1 += [lines[s+18], lines[s+19], lines[s+20]]
f1.append(lines[s+21])                  # \end{keybox}
# New right column
f1.append(nl('\t\t\t\\column{0.5\\textwidth}'))
f1.append(nl('\t\t\t\\textbf{\\faCode\\ Target con objeto By de Selenium:}'))
f1.append(nl('\t\t\t\\begin{keybox}'))
f1.append(nl('\t\t\t\t\\small'))
# BTN_INGRESAR: s+14, s+15, s+16 (first 3 lines, no comment)
f1 += [lines[s+14], lines[s+15], lines[s+16]]
# Last BTN line: strip trailing \\[2pt]
btn = lines[s+17].rstrip('\r\n')
if btn.endswith('\\[2pt]'):
    btn = btn[:-7]
f1.append(btn + '\r\n')
f1.append(nl('\t\t\t\\end{keybox}'))
# Methods infobox
f1.append(nl('\t\t\t\\begin{infobox}'))
f1.append(nl('\t\t\t\t\\textbf{\\faArrowRight\\ M\\' + "'etodos:}\\\\[2pt]"))
f1.append(nl('\t\t\t\t\\texttt{.locatedBy("xpath")} --- XPath como cadena\\\\[2pt]'))
f1.append(nl('\t\t\t\t\\texttt{.located(By.x(...))} --- objeto By de Selenium'))
f1.append(nl('\t\t\t\\end{infobox}'))
f1.append(nl('\t\t\\end{columns}'))
f1.append(nl('\t\\end{frame}'))

# ── Frame (II/II) ─────────────────────────────────────────────────────────────
f2 = []
f2.append(nl(''))
title_ii = lines[s].rstrip('\r\n').replace('(I/II)', '(II/II)') + '\r\n'
f2.append(title_ii)
f2 += [lines[s+1], lines[s+2]]          # \begin{columns}, \column{0.5\textwidth}
f2 += [lines[s+23], lines[s+24], lines[s+25]]   # heading, \begin{keybox}, \small
# LoginPage content until \end{keybox}
for off in range(26, 50):
    f2.append(lines[s+off])
    if '\\end{keybox}' in lines[s+off]:
        break
# New right column
f2.append(nl('\t\t\t\\column{0.5\\textwidth}'))
f2.append(nl('\t\t\t\\begin{infobox}'))
f2.append(nl('\t\t\t\t\\textbf{\\faInfoCircle\\ Buena pr\\' + "'actica:} Agrupar los Targets"
             ' de una pantalla en clase est\\' + "'atica permite referenciarlos"
             ' como \\texttt{LoginPage.CAMPO\\_EMAIL} desde Task o Step Definition.'))
f2.append(nl('\t\t\t\\end{infobox}'))
f2.append(nl('\t\t\t\\begin{advantagebox}'))
f2.append(nl('\t\t\t\t\\textbf{\\faCheckCircle\\ Ventajas:}\\\\[2pt]'))
f2.append(nl('\t\t\t\t\\textbf{Mantenibilidad:} un lugar para cambiar localizadores\\\\[2pt]'))
f2.append(nl('\t\t\t\t\\textbf{Legibilidad:} nombres de negocio en reportes\\\\[2pt]'))
f2.append(nl('\t\t\t\t\\textbf{Reutilizaci\\' + "'on:} mismo Target en m\\'" + 'ultiples Tasks'))
f2.append(nl('\t\t\t\\end{advantagebox}'))
f2.append(nl('\t\t\\end{columns}'))
f2.append(nl('\t\\end{frame}'))

new_lines = lines[:s] + f1 + f2 + lines[e+1:]

with open(path, 'w', encoding='utf-8', newline='') as f:
    f.writelines(new_lines)

print(f'Done. Lines: {len(lines)} -> {len(new_lines)}')
# Verify new frame titles
for i, ln in enumerate(new_lines, 1):
    if 'El Localizador' in ln:
        print(f'  L{i}: {ln.rstrip()}')
