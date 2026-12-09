"""Assemble sections/*.html, css/base.css + css/sections/*.css and js/sections/*.js
into index.html, css/style.css and js/main.js."""
import glob, os, re

root = os.path.dirname(os.path.abspath(__file__))
os.chdir(root)

secs = sorted(glob.glob("sections/*.html"))
css_files = ["css/base.css"] + sorted(glob.glob("css/sections/*.css"))
js_files = sorted(glob.glob("js/sections/*.js"))

def read(p):
    with open(p, encoding="utf8") as f:
        return f.read()

css = "\n".join(f"/* ===== {os.path.basename(p)} ===== */\n{read(p)}" for p in css_files)
with open("css/style.css", "w", encoding="utf8") as f:
    f.write(css)

js = "\n".join(f"/* ===== {os.path.basename(p)} ===== */\n(function(){{\n{read(p)}\n}})();" for p in js_files)
with open("js/main.js", "w", encoding="utf8") as f:
    f.write(js)

header = [p for p in secs if "header" in os.path.basename(p) and "countdown" not in p][:1]
footer = [p for p in secs if os.path.basename(p).startswith("47-")]
body = [p for p in secs if p not in header + footer]

parts = []
for p in header:
    parts.append(read(p))
parts.append("<main>")
for p in body:
    parts.append(read(p))
parts.append("</main>")
for p in footer:
    parts.append(read(p))

html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Landing Page</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&family=Rubik:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
{chr(10).join(parts)}
<script src="js/main.js" defer></script>
</body>
</html>
"""
with open("index.html", "w", encoding="utf8") as f:
    f.write(html)

leftover = re.findall(r"figma\.com/api/mcp/asset", html + css)
print(f"sections: {len(secs)}, css: {len(css_files)}, js: {len(js_files)}, figma urls left: {len(leftover)}")
