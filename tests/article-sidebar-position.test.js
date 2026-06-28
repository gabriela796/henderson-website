// Tigger: test article sidebar position
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

class FakeElement {
  constructor(tagName, options = {}) {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.className = '';
    this.dataset = {};
    this.id = '';
    this.innerHTML = '';
    this.offsetHeight = options.offsetHeight || 0;
    this.style = {};
  }

  appendChild(child) {
    this.children.push(child);
    return child;
  }

  getBoundingClientRect() {
    return { top: 0, right: 0 };
  }

  querySelector() {
    return null;
  }
 
  remove() {}

  setAttribute(name, value) {
    this[name] = value;
  }
}

function renderSidebarAt({
  anchorDocTop = 620,
  containerRight = 1000,
  innerHeight = 900,
  innerWidth = 1600,
  scrollY = 0,
  sidebarHeight = 520
} = {}) {
  const elementsById = new Map();
  const documentEvents = new Map();
  const windowEvents = new Map();

  const windowObject = {
    HCSA_BLOG_DATA: {
      articles: [
        {
          href: 'blogs/current.html',
          topics: ['claim-process'],
          category: 'Claim Process',
          title: 'Current Article'
        },
        {
          href: 'blogs/related.html',
          topics: ['claim-process'],
          category: 'Claim Process',
          title: 'Related Article'
        }
      ]
    },
    addEventListener(type, handler) {
      windowEvents.set(type, handler);
    },
    innerHeight,
    innerWidth,
    location: { pathname: '/sred-resources/current' },
    scrollY
  };

  const articleAnchor = new FakeElement('div');
  articleAnchor.getBoundingClientRect = () => ({
    top: anchorDocTop - windowObject.scrollY,
    right: 0
  });

  const articleContainer = new FakeElement('div');
  articleContainer.getBoundingClientRect = () => ({
    top: anchorDocTop - windowObject.scrollY,
    right: containerRight
  });

  const main = new FakeElement('main');
  main.querySelector = (selector) => (
    selector.includes('max-w-4xl') || selector.includes('max-w-3xl')
      ? articleContainer
      : null
  );

  const documentObject = {
    body: new FakeElement('body'),
    head: new FakeElement('head'),
    addEventListener(type, handler) {
      documentEvents.set(type, handler);
    },
    createElement(tagName) {
      return new FakeElement(tagName, {
        offsetHeight: tagName === 'aside' ? sidebarHeight : 0
      });
    },
    getElementById(id) {
      return elementsById.get(id) || null;
    },
    querySelector(selector) {
      if (selector === 'main') return main;
      if (selector === '.article-in-this-article') return articleAnchor;
      return null;
    }
  };

  const registerById = (element) => {
    if (element.id) elementsById.set(element.id, element);
  };

  documentObject.body.appendChild = (child) => {
    documentObject.body.children.push(child);
    registerById(child);
    return child;
  };

  documentObject.head.appendChild = (child) => {
    documentObject.head.children.push(child);
    registerById(child);
    return child;
  };

  const source = fs.readFileSync(
    path.join(__dirname, '..', 'blogs', 'article-sidebar.js'),
    'utf8'
  );

  vm.runInNewContext(source, {
    document: documentObject,
    window: windowObject
  });

  documentEvents.get('DOMContentLoaded')();

  return {
    styles: elementsById.get('related-sidebar-styles'),
    sidebar: elementsById.get('related-article-sidebar'),
    windowEvents,
    windowObject
  };
}

test('keeps the related sidebar anchored below the article start before it sticks', () => {
  const { sidebar } = renderSidebarAt();

  assert.equal(sidebar.style.top, '620px');
  assert.equal(sidebar.style.maxHeight, undefined);
});

test('sticks the related sidebar below the fixed header while reading the article', () => {
  const { sidebar } = renderSidebarAt({ scrollY: 600 });

  assert.equal(sidebar.style.top, '148px');
  assert.equal(sidebar.style.maxHeight, undefined);
});

test('does not make the related sidebar internally scrollable', () => {
  const { styles } = renderSidebarAt();

  assert.doesNotMatch(styles.textContent, /#related-article-sidebar\s*\{[^}]*overflow-y\s*:\s*auto/i);
});
