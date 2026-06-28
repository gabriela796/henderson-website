from pathlib import Path

root = Path(r'D:\Henderson\henderson-website\blogs')
for p in sorted(root.glob('*.html')):
    text = p.read_text(encoding='utf-8', errors='ignore')
    missing = []
    if '</html>' not in text:
        missing.append('missing </html>')
    if '/blogs/blog-data.js' not in text:
        missing.append('missing blog-data.js')
    if '/blogs/article-sidebar.js' not in text:
        missing.append('missing article-sidebar.js')
    if '/blogs/topic-page.js' not in text:
        missing.append('missing topic-page.js')
    if missing:
        print(f'{p.name}: ' + ', '.join(missing))
