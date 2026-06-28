from pathlib import Path
import re

root = Path(r'D:\Henderson\henderson-website\blogs')

RELATIVE_PREFIX = {
    'root': '/'
}


def infer_prefix(text: str) -> str:
    if 'src="../js/site-config.js"' in text or "src='../js/site-config.js'" in text:
        return '../'
    if 'src="/js/site-config.js"' in text or "src='/js/site-config.js'" in text:
        return '/'
    return '../'


def build_tail(prefix: str) -> str:
    return f'''</ul>
        </div>
      </div>
    </div>

    <div class="border-t border-navy-800 pt-8">
      <div class="flex flex-col lg:flex-row justify-between items-center text-sm text-navy-400">
        <p data-i18n="footer.copyright">&copy; 2025 Henderson Consulting &amp; Associates. All rights reserved.</p>
        <span data-i18n="footer.tagline" class="mt-4 lg:mt-0">Funding Advisory &bull; Software &bull; ERP &bull; AI &bull; E-Commerce</span>
      </div>
    </div>
  </div>
</footer>

<script src="{prefix}js/site-config.js"></script>
<script src="{prefix}js/i18n.js"></script>
<script>
  document.getElementById('mobile-menu-btn').addEventListener('click', function() {{
    document.getElementById('mobile-menu').classList.toggle('hidden');
  }});
</script>

<script src="/blogs/blog-data.js"></script>
<script src="/blogs/article-sidebar.js"></script>
<script src="/blogs/topic-page.js"></script>
</body>
</html>
'''


for p in sorted(root.glob('*.html')):
    text = p.read_text(encoding='utf-8', errors='ignore')
    original = text
    prefix = infer_prefix(text)

    footer_marker = '<h4 data-i18n="footer.company" class="font-semibold text-lg mb-6">Company</h4>'
    idx = text.find(footer_marker)
    if idx == -1:
        continue

    start_ul = text.rfind('<ul class="space-y-3">', 0, idx)
    if start_ul == -1:
        continue

    text = text[:start_ul] + build_tail(prefix)

    if text != original:
        p.write_text(text, encoding='utf-8')
        print(p.name)
