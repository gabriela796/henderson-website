from pathlib import Path

root = Path(r'D:\Henderson\henderson-website')
paths = sorted(root.rglob('*.html'))
changed = []

old = '<a data-i18n="nav.blogs" href="/sred-resources" class="nav-link text-navy-700 hover:text-navy-900 font-medium transition">SR&ED Knowledge</a>'
new = '<div class="blogs-nav-item relative"><a data-i18n="nav.blogs" href="/sred-resources" class="nav-link text-navy-700 hover:text-navy-900 font-medium transition inline-flex items-center">SR&ED Knowledge <i class="fas fa-chevron-down ml-2 text-xs"></i></a><div class="blogs-dropdown absolute right-0 top-full w-72 pt-4 opacity-0 invisible translate-y-2 pointer-events-none transition duration-200 z-50"><div data-topic-menu class="bg-white border border-navy-100 shadow-xl py-3"></div></div></div>'
old_active = '<a data-i18n="nav.blogs" href="/sred-resources" class="nav-link text-navy-900 font-medium">SR&ED Knowledge</a>'
new_active = '<div class="blogs-nav-item relative"><a data-i18n="nav.blogs" href="/sred-resources" class="nav-link text-navy-900 font-medium inline-flex items-center">SR&ED Knowledge <i class="fas fa-chevron-down ml-2 text-xs"></i></a><div class="blogs-dropdown absolute right-0 top-full w-72 pt-4 opacity-0 invisible translate-y-2 pointer-events-none transition duration-200 z-50"><div data-topic-menu class="bg-white border border-navy-100 shadow-xl py-3"></div></div></div>'
css_old = '.nav-link:hover::after { width: 100%; }'
css_add = '.nav-link:hover::after { width: 100%; } .blogs-nav-item:hover .blogs-dropdown, .blogs-nav-item:focus-within .blogs-dropdown { opacity: 1; visibility: visible; transform: translateY(0); pointer-events: auto; }'

for p in paths:
    text = p.read_text(encoding='utf-8', errors='ignore')
    orig = text

    if old in text:
        text = text.replace(old, new)
    if old_active in text:
        text = text.replace(old_active, new_active)

    if text != orig:
        if '.blogs-nav-item:hover .blogs-dropdown' not in text and css_old in text:
            text = text.replace(css_old, css_add)

        if 'data-topic-menu' in text and '/blogs/topic-page.js' not in text and 'blogs/topic-page.js' not in text:
            if '/blogs/blog-data.js' in text:
                text = text.replace('</body>', '<script src="/blogs/topic-page.js"></script></body>')
            elif 'blogs/blog-data.js' in text:
                text = text.replace('</body>', '<script src="blogs/topic-page.js"></script></body>')

        p.write_text(text, encoding='utf-8')
        changed.append(str(p))

print('\n'.join(changed))
