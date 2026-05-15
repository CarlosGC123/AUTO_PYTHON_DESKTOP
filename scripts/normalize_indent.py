"""
Normaliza la indentación de un archivo .tex de Beamer basándose en el nivel
real de anidamiento de entornos LaTeX.
"""
import re
import sys
import shutil
from pathlib import Path


# Entornos cuyo \begin y \end NO cambian el nivel de profundidad
# (el contenido interior queda en el mismo nivel que sus delimitadores)
NO_CHANGE_ENVS = {'tikzpicture', 'axis', 'scope', 'pgfonlayer'}


def normalize(filepath: str) -> None:
    path = Path(filepath)
    # Backup
    backup = path.with_suffix(path.suffix + '.bak')
    shutil.copy2(path, backup)
    print(f"Backup: {backup}")

    with open(path, encoding='utf-8') as f:
        lines = f.readlines()

    result = []
    in_doc = False
    depth = 0

    begin_re = re.compile(r'\\begin\{(\w+[\*]?)\}')
    end_re   = re.compile(r'\\end\{(\w+[\*]?)\}')

    for line in lines:
        content = line.rstrip('\n').rstrip('\r').strip()

        # ── Preamble (before \begin{document}) ──────────────────────────────
        if not in_doc:
            result.append(line)
            if r'\begin{document}' in content:
                in_doc = True
                depth = 1
            continue

        # ── \end{document}: close block ──────────────────────────────────────
        if r'\end{document}' in content:
            result.append(r'\end{document}' + '\n')
            in_doc = False
            continue

        # ── Blank / whitespace-only line ─────────────────────────────────────
        if not content:
            result.append('\n')
            continue

        # ── Depth adjustment for \end{X} (BEFORE printing) ──────────────────
        m_end = end_re.match(content)
        if m_end:
            env = m_end.group(1)
            if env not in NO_CHANGE_ENVS:
                depth = max(1, depth - 1)

        # ── Write line at current depth ──────────────────────────────────────
        result.append('\t' * depth + content + '\n')

        # ── Depth adjustment for \begin{X} (AFTER printing) ─────────────────
        m_beg = begin_re.match(content)
        if m_beg:
            env = m_beg.group(1)
            if env not in NO_CHANGE_ENVS:
                depth += 1

    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.writelines(result)

    print(f"Normalizado: {path}  ({len(result)} líneas)")


if __name__ == '__main__':
    target = sys.argv[1] if len(sys.argv) > 1 else (
        r'Materiales_Docs/AUTO PYTHON DESKTOP/clase4.tex'
    )
    normalize(target)
