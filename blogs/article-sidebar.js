(function () {
  function articleUrl(article) {
    if (article.href.startsWith('/')) return article.href;
    return '/sred-resources/' + article.href.replace(/^blogs\//, '').replace(/\.html$/, '');
  }

  function normalizePath(pathname) {
    const decoded = decodeURIComponent(pathname).replace(/\/$/, '');
    if (decoded.startsWith('/sred-resources/')) {
      return 'blogs/' + decoded.replace('/sred-resources/', '') + '.html';
    }
    if (decoded.startsWith('/blogs/')) {
      return 'blogs/' + decoded.replace('/blogs/', '').replace(/\.html$/, '') + '.html';
    }
    // Root-level canonical URL: /article-slug
    const slug = decoded.replace(/^\//, '');
    if (slug && !slug.includes('/')) {
      return 'blogs/' + slug + '.html';
    }
    return slug;
  }

  function findCurrentArticle(articles) {
    const currentPath = normalizePath(window.location.pathname);
    return articles.find((article) => article.href === currentPath);
  }

  function isBlogArticle(article) {
    return article.href && article.href.startsWith('blogs/') && article.href.endsWith('.html');
  }

  function findRelatedArticles(currentArticle, articles) {
    const currentTopics = new Set(currentArticle.topics || []);
    return articles
      .filter((article) => article.href !== currentArticle.href)
      .filter(isBlogArticle)
      .filter((article) => (article.topics || []).some((topic) => currentTopics.has(topic)))
      .slice(0, 4);
  }

  function findTopicArticles(topicKey, articles) {
    return articles
      .filter(isBlogArticle)
      .filter((article) => (article.topics || []).includes(topicKey))
      .slice(0, 4);
  }

  function ensureStyles() {
    if (document.getElementById('related-sidebar-styles')) return;
    const style = document.createElement('style');
    style.id = 'related-sidebar-styles';
    style.textContent = `
      /* ---- Article + sidebar layout (desktop two-column, mobile stacked) ---- */
      .article-layout {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 3rem;
        align-items: start;
        width: 100%;
        max-width: 100%;
      }

      /* When the article container sits inside the grid, drop its capped width
         so it fills the 2fr column fluidly. */
      .article-layout > .article-main {
        min-width: 0;
        max-width: 100%;
        width: 100%;
        margin: 0;
      }

      .article-sidebar {
        width: 100%;
        max-width: 100%;
        position: sticky;
        top: 6rem;
        align-self: start;
      }

      .article-sidebar-panel {
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 100%;
      }

      /* Tablet: keep two columns but tighten the gap and drop the sticky to
         avoid awkward overlap with shorter articles. */
      @media (max-width: 1024px) {
        .article-layout {
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }
        .article-sidebar {
          position: static;
        }
      }

      /* Mobile: single-column stack — main content first, sidebar below.
         Per spec: switch grid to a single 1fr column (block flow), full-width
         children, and 16px side padding. */
      @media (max-width: 768px) {
        .article-layout {
          display: block;
          grid-template-columns: 1fr;
          gap: 0;
          padding-left: 16px;
          padding-right: 16px;
        }
        .article-layout > .article-main {
          width: 100%;
          max-width: 100%;
          padding: 0;
        }
        .article-sidebar {
          position: static;
          width: 100%;
          max-width: 100%;
          margin-top: 2.5rem;
        }
        .article-sidebar-panel,
        .article-sidebar-panel > * {
          width: 100%;
          max-width: 100%;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function buildSidebarMarkup(relatedArticles) {
    return `
      <div class="article-sidebar-panel">

        <div class="bg-navy-900 p-6">
          <p class="text-xs font-semibold text-navy-300 uppercase tracking-wide mb-2">Need help with your claim?</p>
          <h2 class="text-lg font-serif text-white leading-snug mb-3">Talk to Henderson's SR&ED advisory team</h2>
          <p class="text-navy-300 text-sm leading-relaxed mb-4">Get guidance on eligibility, documentation, and the right next step for your business.</p>
          <a href="/#contact" class="flex items-center justify-between w-full bg-white hover:bg-navy-100 text-navy-900 px-4 py-3 font-semibold transition text-sm">
            Schedule a Consultation
            <i class="fas fa-arrow-right text-xs"></i>
          </a>
        </div>

        <div class="bg-white border-x border-b border-navy-100 p-5 flex-1">
          <p class="text-xs font-semibold text-navy-500 uppercase tracking-wide mb-1">You may also like</p>
          <div class="divide-y divide-navy-100">
            ${relatedArticles.map((article) => `
              <a href="${articleUrl(article)}" class="flex items-start justify-between gap-3 group py-3">
                <span>
                  <span class="block text-xs text-navy-400 uppercase tracking-wide mb-0.5">${article.category}</span>
                  <span class="block text-sm font-medium text-navy-900 leading-snug group-hover:text-navy-600 transition">${article.title}</span>
                </span>
                <i class="fas fa-arrow-right text-xs text-navy-300 group-hover:text-navy-600 transition flex-shrink-0 mt-1"></i>
              </a>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  }

  function renderSidebar(relatedArticles) {
    if (document.getElementById('related-article-sidebar')) return;
    ensureStyles();

    // Remove any legacy popular-articles sidebar so we don't double-render.
    const popularSidebar = document.getElementById('popular-sidebar');
    if (popularSidebar) popularSidebar.remove();

    const main = document.querySelector('main');
    if (!main) return;

    // The article wrapper on every blog page is `<div class="max-w-4xl mx-auto">`.
    const articleContainer = main.querySelector('[class*="max-w-4xl"]');
    if (!articleContainer) return;

    const parent = articleContainer.parentNode;
    if (!parent) return;

    // Build the grid layout in place of the old centered article container.
    const layout = document.createElement('div');
    layout.className = 'article-layout';
    parent.insertBefore(layout, articleContainer);

    // Mark the article so our CSS can override its capped max-width inside
    // the grid cell. DOM order is article first → sidebar second, which is
    // exactly the order we want when the layout collapses on mobile.
    articleContainer.classList.add('article-main');
    layout.appendChild(articleContainer);

    const sidebar = document.createElement('aside');
    sidebar.id = 'related-article-sidebar';
    sidebar.className = 'article-sidebar';
    sidebar.setAttribute('aria-label', 'Related resources');
    sidebar.innerHTML = buildSidebarMarkup(relatedArticles);

    layout.appendChild(sidebar);
  }

  function init() {
    const blogData = window.HCSA_BLOG_DATA;
    if (!blogData || !Array.isArray(blogData.articles)) return;

    const currentArticle = findCurrentArticle(blogData.articles);
    const topicKey = document.body.dataset.topic;
    const relatedArticles = currentArticle
      ? findRelatedArticles(currentArticle, blogData.articles)
      : findTopicArticles(topicKey, blogData.articles);
    if (!relatedArticles.length) return;

    renderSidebar(relatedArticles);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
