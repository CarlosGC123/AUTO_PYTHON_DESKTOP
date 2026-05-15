"""Fix clase5.tex: split remaining 2 overflowing frames (CRLF-aware)."""
import sys

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO JAVA WEB\clase5.tex'
with open(path, 'rb') as f:
    raw = f.read()
text = raw.decode('utf-8')

CR = '\r\n'

def C(s):
    return s.replace('\n', CR)

# ============================================================
# SPLIT 1: Questions frame
# Match from the second column start to the end of the frame
# and replace with: close first frame + open second frame
# ============================================================
old_q = C(
    '\t\t\\texttt{Text.ofEach(TABLA.FILAS)}\n'
    '\t\t\\end{keybox}\n'
    '\t\t\\column{0.5\\textwidth}\n'
    '\t\t\\textbf{\\faCode\\ Uso con actor.should():}\n'
    '\t\t\\begin{keybox}\n'
    '\t\t\t\\texttt{actor.should(}\\\\\n'
    '\t\t\t\\texttt{\\ seeThat(}\\\\\n'
    '\t\t\t\\texttt{\\ \\ Text.of(PANEL.TITULO),}\\\\\n'
    '\t\t\t\\texttt{\\ \\ equalTo("Panel de Admin")))}\\\\\n'
    '\t\t\t\\texttt{);}\\\\[4pt]\n'
    '\t\t\t\\texttt{actor.should(}\\\\\n'
    '\t\t\t\\texttt{\\ seeThat(}\\\\\n'
    '\t\t\t\\texttt{\\ \\ Visibility.of(MENSAJE.EXITO),}\\\\\n'
    '\t\t\t\\texttt{\\ \\ is(true)))}\\\\\n'
    '\t\t\t\\texttt{);}\\\\[4pt]\n'
    '\t\t\t\\texttt{actor.should(}\\\\\n'
    '\t\t\t\\texttt{\\ seeThat(}\\\\\n'
    '\t\t\t\\texttt{\\ \\ CurrentPageTitle.displayed(),}\\\\\n'
    '\t\t\t\\texttt{\\ \\ containsString("Dashboard")))}\\\\\n'
    '\t\t\t\\texttt{;}\n'
    '\t\t\\end{keybox}\n'
    '\t\\end{columns}\n'
    '\\end{frame}'
)

# Find the exact text in the file for Questions frame second column
# (we search a bit to get the exact content)
idx_anchor = text.find('\t\t\\texttt{Text.ofEach(TABLA.FILAS)}' + CR + '\t\t\\end{keybox}' + CR + '\t\t\\column{0.5\\textwidth}')
if idx_anchor < 0:
    print("ERROR: Questions anchor not found!")
    sys.exit(1)

# Find the end of this frame: \end{frame} after this anchor
end_frame = text.find('\\end{frame}', idx_anchor)
if end_frame < 0:
    print("ERROR: end{frame} not found after Questions anchor!")
    sys.exit(1)

old_q_exact = text[idx_anchor:end_frame + len('\\end{frame}')]
print("Questions old text length:", len(old_q_exact))
print("First 100 chars:", repr(old_q_exact[:100]))
print("Last 100 chars:", repr(old_q_exact[-100:]))

new_q = C(
    '\t\t\\texttt{Text.ofEach(TABLA.FILAS)}\n'
    '\t\t\\end{keybox}\n'
    '\t\\end{columns}\n'
    '\\end{frame}\n'
    '\n'
    '\\begin{frame}{\\faQuestionCircle\\ Questions: Verificaci\\\'on con \\texttt{actor.should()}}\n'
    '\t\\textbf{\\faCode\\ Uso con actor.should():}\n'
    '\t\\begin{keybox}\n'
    '\t\t\\small\n'
    '\t\t\\texttt{actor.should(seeThat(}\\\\\n'
    '\t\t\\texttt{\\ Text.of(PANEL.TITULO), equalTo("Panel de Admin"))); }\\\\[3pt]\n'
    '\t\t\\texttt{actor.should(seeThat(}\\\\\n'
    '\t\t\\texttt{\\ Visibility.of(MENSAJE.EXITO), is(true))); }\\\\[3pt]\n'
    '\t\t\\texttt{actor.should(seeThat(}\\\\\n'
    '\t\t\\texttt{\\ CurrentPageTitle.displayed(),}\\\\\n'
    '\t\t\\texttt{\\ containsString("Dashboard"))); }\n'
    '\t\\end{keybox}\n'
    '\\end{frame}'
)

text = text[:idx_anchor] + new_q + text[end_frame + len('\\end{frame}'):]
print("Questions frame split: OK")

# ============================================================
# SPLIT 2: Custom Question frame
# Match from the second column start to the end of the frame
# ============================================================
idx_anchor2 = text.find(
    CR + '\t\t\\column{0.5\\textwidth}' + CR + '\t\t\\begin{keybox}' + CR + '\t\t\t\\textbf{Step Definition con Question:}'
)
if idx_anchor2 < 0:
    print("ERROR: Custom Question anchor not found!")
    sys.exit(1)

end_frame2 = text.find('\\end{frame}', idx_anchor2)
if end_frame2 < 0:
    print("ERROR: end{frame} not found after Custom Question anchor!")
    sys.exit(1)

old_cq_exact = text[idx_anchor2:end_frame2 + len('\\end{frame}')]
print("Custom Question old text length:", len(old_cq_exact))
print("First 100:", repr(old_cq_exact[:100]))

new_cq = C(
    '\n'
    '\t\\end{columns}\n'
    '\\end{frame}\n'
    '\n'
    '\\begin{frame}{\\faQuestionCircle\\ Question Personalizada: Uso en Step Definitions}\n'
    '\t\\begin{columns}[t]\n'
    '\t\t\\column{0.5\\textwidth}\n'
    '\t\t\\begin{keybox}\n'
    '\t\t\t\\textbf{\\faCode\\ Step Definition con Question:}\\\\[4pt]\n'
    '\t\t\t\\texttt{@Then("ve \\{int\\} productos en la lista")}\\\\\n'
    '\t\t\t\\texttt{public void veProductos(int n) \\{}\\\\\n'
    '\t\t\t\\texttt{\\ actor.should(}\\\\\n'
    '\t\t\t\\texttt{\\ \\ seeThat(}\\\\\n'
    '\t\t\t\\texttt{\\ \\ \\ ContadorDeItems.enLaTabla(),}\\\\\n'
    '\t\t\t\\texttt{\\ \\ \\ equalTo(n))}\\\\\n'
    '\t\t\t\\texttt{\\ );}\\\\\n'
    '\t\t\t\\texttt{\\}}\n'
    '\t\t\\end{keybox}\n'
    '\t\t\\column{0.5\\textwidth}\n'
    '\t\t\\begin{advantagebox}\n'
    '\t\t\t\\textbf{\\faCheckCircle\\ Matchers Hamcrest \\\'utiles:}\\\\[4pt]\n'
    '\t\t\t\\texttt{equalTo(v)} --- igual a v\\\\\n'
    '\t\t\t\\texttt{is(true / false)} --- verdadero/falso\\\\\n'
    '\t\t\t\\texttt{containsString("txt")} --- contiene\\\\\n'
    '\t\t\t\\texttt{greaterThan(n)} --- mayor que n\\\\\n'
    '\t\t\t\\texttt{hasSize(n)} --- tama\\~no de colecci\\\'on\\\\\n'
    '\t\t\t\\texttt{not(empty())} --- no vac\\\'io\n'
    '\t\t\\end{advantagebox}\n'
    '\t\\end{columns}\n'
    '\\end{frame}'
)

text = text[:idx_anchor2] + new_cq + text[end_frame2 + len('\\end{frame}'):]
print("Custom Question frame split: OK")

# Write back
with open(path, 'wb') as f:
    f.write(text.encode('utf-8'))
print("File written successfully.")
