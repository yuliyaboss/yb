# Собирает artifact.html (одна страница для Claude) из web/
import re
h=open('web/index.html').read()
style=re.search(r'<style>(.*?)</style>',h,re.S).group(1)
body=re.search(r'<body>(.*?)<script src',h,re.S).group(1)
style=style.replace(":root{",":root{color-scheme:dark;",1)
style=style.replace("body{padding:env(safe-area-inset-top) 0 calc(76px + env(safe-area-inset-bottom))}","body{padding-block:0 calc(76px + env(safe-area-inset-bottom,0px));padding-left:max(0px,env(safe-area-inset-left,0px));padding-right:max(0px,env(safe-area-inset-right,0px))}")
style=style.replace(".wrap{max-width:520px;margin:0 auto;padding:18px 16px}",".wrap{max-width:520px;margin:0 auto;padding-block:18px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}")
style=style.replace("nav{position:fixed;left:0;right:0;bottom:0;","nav{position:fixed;left:0;right:0;bottom:0;padding-left:max(8px,env(safe-area-inset-left,0px))!important;padding-right:max(8px,env(safe-area-inset-right,0px))!important;")
style+="\n.door:focus-visible,.btn:focus-visible,.chip:focus-visible,nav button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.door.today{animation:none}}"
data=open('web/data.js').read(); app=open('web/app.js').read()
app=app.replace("if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));","")
open('artifact.html','w').write(f'''<title>28 дней</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Manrope:wght@400;600;700;800&family=Playfair+Display:ital@1&display=swap" rel="stylesheet">
<style>{style}</style>
{body}
<script>{data}</script>
<script>{app}</script>
''')
