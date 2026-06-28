(function () {
  function resolveHref(href) {
    if (href.startsWith('/')) return href;
    return '/sred-resources/' + href.replace(/^blogs\//, '').replace(/\.html$/, '');
  }

  function renderArticleCard(article, headingTag) {
    const heading = headingTag || 'h2';

    return `
      <article class="blog-card bg-white border border-navy-100 p-8">
        <p class="text-sm font-semibold text-navy-500 uppercase tracking-wide mb-4">${article.category}</p>
        <${heading} class="text-2xl font-serif text-navy-900 leading-snug mb-4">${article.title}</${heading}>
        <p class="text-navy-700 leading-relaxed mb-6">${article.summary}</p>
        <a href="${resolveHref(article.href)}" class="inline-flex items-center text-navy-900 font-semibold hover:text-navy-700">
          Read more <i class="fas fa-arrow-right ml-2 text-sm"></i>
        </a>
      </article>
    `;
  }

  function ensurePopularSidebarStyles() {
    if (document.getElementById('popular-sidebar-styles')) return;

    const style = document.createElement('style');
    style.id = 'popular-sidebar-styles';
    style.textContent = `
      .popular-sidebar-shell {
        transform: translateX(22rem);
        transition: transform 300ms ease;
      }

      .popular-sidebar-shell:hover,
      .popular-sidebar-shell:focus-within {
        transform: translateX(0);
      }

      .popular-sidebar-label {
        writing-mode: vertical-rl;
        transform: rotate(180deg);
      }

      .popular-sidebar-handle-inner {
        min-height: 9rem;
      }

      .popular-sidebar-panel {
        width: 22rem;
      }
    `;
    document.head.appendChild(style);
  }

  function renderPopularSidebar(blogData) {
    if (document.getElementById('popular-sidebar')) return;
    ensurePopularSidebarStyles();

    const popularArticles = blogData.articles
      .filter((article) => [
        'blogs/what-is-sred-tax-credit-canada.html',
        'blogs/sred-claim-process-canada.html',
        'blogs/how-much-sred-refund-canada.html'
      ].includes(article.href))
      .slice(0, 3);

    const sidebar = document.createElement('aside');
    sidebar.id = 'popular-sidebar';
    sidebar.className = 'popular-sidebar hidden lg:block fixed right-0 top-1/2 -translate-y-1/2 z-40';
    sidebar.setAttribute('aria-label', 'Popular SR&ED articles');
    sidebar.innerHTML = `
      <div class="popular-sidebar-shell flex items-stretch">
        <div class="popular-sidebar-handle bg-navy-900 text-white border border-navy-800 border-r-0 shadow-lg">
          <div class="popular-sidebar-handle-inner h-full w-12 flex flex-col items-center justify-center gap-3">
            <i class="fas fa-chart-line text-sm" aria-hidden="true"></i>
            <span class="popular-sidebar-label text-xs font-semibold uppercase tracking-wide">Popular</span>
          </div>
        </div>
        <div class="popular-sidebar-panel bg-white border border-navy-100 shadow-2xl p-6">
          <p class="text-xs font-semibold text-navy-500 uppercase tracking-wide mb-3">Popular reads</p>
          <h2 class="text-xl font-serif text-navy-900 leading-snug mb-5">Frequently viewed SR&ED articles</h2>
          <div class="space-y-4">
            ${popularArticles.map((article) => `
              <a href="${resolveHref(article.href)}" class="block border-l-2 border-navy-200 pl-4 hover:border-navy-900 transition">
                <span class="block text-xs font-semibold text-navy-500 uppercase tracking-wide mb-1">${article.category}</span>
                <span class="block text-navy-900 font-semibold leading-snug">${article.title}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(sidebar);
  }

  function renderTopicPager(blogData, activeTopicKey, grid) {
    if (document.getElementById('topic-pager')) return;

    const order = blogData.topicOrder;
    const currentIndex = order.indexOf(activeTopicKey);
    if (currentIndex < 0) return;

    const previousKey = order[(currentIndex - 1 + order.length) % order.length];
    const nextKey = order[(currentIndex + 1) % order.length];
    const previousTopic = blogData.topics[previousKey];
    const nextTopic = blogData.topics[nextKey];

    const pager = document.createElement('nav');
    pager.id = 'topic-pager';
    pager.className = 'mt-10 grid grid-cols-1 md:grid-cols-2 gap-3';
    pager.setAttribute('aria-label', 'Topic navigation');
    pager.innerHTML = `
      <a href="/sred-resources/${previousKey}/" class="group bg-white border border-navy-100 px-5 py-4 hover:border-navy-300 hover:shadow-md transition">
        <span class="flex items-center text-xs font-semibold text-navy-500 uppercase tracking-wide mb-2">
          <i class="fas fa-arrow-left mr-2 text-[10px]" aria-hidden="true"></i>
          Previous topic
        </span>
        <span class="block text-lg font-serif text-navy-900 leading-snug group-hover:text-navy-700">${previousTopic.label}</span>
      </a>
      <a href="/sred-resources/${nextKey}/" class="group bg-white border border-navy-100 px-5 py-4 hover:border-navy-300 hover:shadow-md transition md:text-right">
        <span class="flex items-center md:justify-end text-xs font-semibold text-navy-500 uppercase tracking-wide mb-2">
          Next topic
          <i class="fas fa-arrow-right ml-2 text-[10px]" aria-hidden="true"></i>
        </span>
        <span class="block text-lg font-serif text-navy-900 leading-snug group-hover:text-navy-700">${nextTopic.label}</span>
      </a>
    `;

    grid.insertAdjacentElement('afterend', pager);
  }

  function renderTopicMenus(blogData, activeTopicKey) {
    const dropdowns = document.querySelectorAll('[data-topic-menu]');
    if (!dropdowns.length) return;

    dropdowns.forEach((menu) => {
      menu.innerHTML = blogData.topicOrder.map((key) => {
        const label = blogData.topics[key].label;
        const current = key === activeTopicKey ? ' bg-navy-50 text-navy-900 font-semibold' : ' text-navy-700 hover:bg-navy-50 hover:text-navy-900';
        return `<a href="/sred-resources/${key}/" class="block px-5 py-3 transition${current}">${label}</a>`;
      }).join('');
    });
  }

  function renderTopicPage() {
    const blogData = window.HCSA_BLOG_DATA;
    if (!blogData) return;

    const topicKey = document.body.dataset.topic;
    const hasTopicPageShell = !!document.getElementById('article-grid');
    const activeTopicKey = blogData.topics[topicKey] ? topicKey : 'sred-guide';

    renderTopicMenus(blogData, activeTopicKey);

    if (!hasTopicPageShell) return;

    const topic = blogData.topics[topicKey] || blogData.topics['sred-guide'];
    const title = document.getElementById('topic-title');
    const description = document.getElementById('topic-description');
    const grid = document.getElementById('article-grid');
    const articles = blogData.articles.filter((article) => article.topics.includes(activeTopicKey));

    // Only set title if static title is empty/missing — otherwise respect server-rendered SEO title
    if (!document.title || !document.title.trim()) {
      document.title = topic.label + ' | Henderson Associates';
    }
    // Only fill H1 if it's empty in static HTML (preserves server-rendered SEO content)
    if (!title.textContent.trim()) {
      title.textContent = topic.label;
    }
    if (!description.textContent.trim()) {
      description.textContent = topic.description;
    }

    grid.innerHTML = articles.map((article) => renderArticleCard(article, 'h2')).join('');
    renderTopicPager(blogData, activeTopicKey, grid);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderTopicPage);
  } else {
    renderTopicPage();
  }
})();
