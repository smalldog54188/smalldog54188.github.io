window.SITE = {
  owner:     'malldog54188',
  repo:      'malldog54188.github.io',
  branch:    'main',
  postsDir:  'posts',
  indexFile: 'index.md',
  title:     '006_蛋小红',
  tagline:   '独立ai开发者 · 不说了我要在用deepseek了'
};

window.Blog = {
  contentsUrl() {
    const s = window.SITE;
    return `https://api.github.com/repos/${s.owner}/${s.repo}/contents/${s.postsDir}?ref=${s.branch}`;
  },

  rawUrl(file) {
    const s = window.SITE;
    return `https://raw.githubusercontent.com/${s.owner}/${s.repo}/${s.branch}/${s.postsDir}/${encodeURIComponent(file)}`;
  },

  rootRawUrl(file) {
    const s = window.SITE;
    return `https://raw.githubusercontent.com/${s.owner}/${s.repo}/${s.branch}/${encodeURIComponent(file)}?t=${Date.now()}`;
  },

  parseFrontmatter(text) {
    const m = text.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) return { data: {}, body: text };
    const data = {};
    m[1].split(/\r?\n/).forEach(line => {
      const i = line.indexOf(':');
      if (i < 0) return;
      const key = line.slice(0, i).trim();
      if (!key) return;
      data[key] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    });
    return { data, body: m[2] };
  },

  escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }
};
