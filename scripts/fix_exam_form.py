import re

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO JAVA WEB\EXAMEN_AutoJavaWeb_AppScript.gs'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Replace '1. [K' -> 'PREGUNTA 1 [K' in all question titles
content = re.sub(r"'(\d+)\. \[K", lambda m: "'PREGUNTA " + m.group(1) + " [K", content)

# 2. Remove all .setRequired(true); lines
content = re.sub(r'\n[ \t]+\.setRequired\(true\);', '', content)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print('Done')
