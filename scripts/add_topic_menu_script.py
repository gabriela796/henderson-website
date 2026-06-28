from pathlib import Path

root = Path(r'D:\Henderson\henderson-website')
changed = []

for p in sorted(root.rglob('*.html')):
    text = p.read_text(encoding='utf-8', errors='ignore')
    orig = text

    if 'data-topic-menu' in text and '/blogs/topic-page.js' not in text and 'blogs/topic-page.js' not in text:
        if '/blogs/blog-data.js' in text:
            text = text.replace('</body>', '<script src="/blogs/topic-page.js"></script></body>')
        elif 'blogs/blog-data.js' in text:
            text = text.replace('</body>', '<script src="blogs/topic-page.js"></script></body>')
        elif '../blogs/blog-data.js' in text:
            text = text.replace('</body>', '<script src="../blogs/topic-page.js"></script></body>')

    if text != orig:
        p.write_text(text, encoding='utf-8')
        changed.append(str(p))

print('\n'.join(changed))
