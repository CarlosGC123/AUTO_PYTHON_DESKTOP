import re, sys

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO JAVA WEB\clase5.tex'
with open(path, 'rb') as f:
    raw = f.read()
text = raw.decode('utf-8')

crlf = '\r\n'
def C(s):
    return s.replace('\n', crlf)

# ---- Debug: search for known anchors ----
anchor1 = C('\t\t\\texttt{Text.ofEach(TABLA.FILAS)}\n\t\t\\end{keybox}\n\t\t\\column{0.5\\textwidth}')
anchor2 = C('\t\t\\end{keybox}\n\t\t\\column{0.5\\textwidth}\n\t\t\\begin{keybox}\n\t\t\t\\textbf{Step Definition con Question:}')
print('anchor1 found:', anchor1 in text)
print('anchor2 found:', anchor2 in text)

# Find exact text around Text.ofEach
idx = text.find('Text.ofEach(TABLA.FILAS)')
if idx >= 0:
    snippet = text[idx-3:idx+200]
    print('snippet around anchor1:')
    print(repr(snippet[:150]))
    print()

# Find exact text around Step Definition
idx2 = text.find('Step Definition con Question:')
if idx2 >= 0:
    snippet2 = text[idx2-100:idx2+50]
    print('snippet around anchor2:')
    print(repr(snippet2))
