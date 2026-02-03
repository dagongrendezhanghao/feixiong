const articles = [
  {
    id: 'morning',
    title: '晨间读书计划',
    subtitle: '从 15 分钟开始，让阅读成为你的晨间仪式',
    tags: ['习惯', '时间管理'],
    chapters: [
      {
        heading: '准备一杯热饮',
        content:
          '将阅读与舒适的感官体验绑定。准备一杯喜欢的热饮，选择一个安静的角落，让大脑知道这是属于自己的阅读时间。',
      },
      {
        heading: '拆分阅读目标',
        content:
          '不要给自己太重的负担。把章节拆成 15 分钟即可完成的小目标。完成后记下三条关键句，收获成就感。',
      },
      {
        heading: '设定每日提醒',
        content:
          '在日历上标记每天的阅读时间，形成稳定节奏。连续完成 7 天，就能明显感觉到注意力提升。',
      },
    ],
  },
  {
    id: 'focus',
    title: '专注力恢复指南',
    subtitle: '低干扰环境如何帮助你读得更深',
    tags: ['效率', '专注'],
    chapters: [
      {
        heading: '从整理桌面开始',
        content:
          '视觉上的简洁能让注意力更集中。留下书本、笔记和一支笔，把其他杂物移开。',
      },
      {
        heading: '只保留一个窗口',
        content:
          '阅读时关闭无关标签页与提示，降低信息噪音。给自己留一段“空白”。',
      },
      {
        heading: '用 5 分钟回顾',
        content:
          '阅读后快速回顾一遍重点，形成记忆闭环。记下想法，可以作为下一次阅读的起点。',
      },
    ],
  },
  {
    id: 'notes',
    title: '高效读书笔记法',
    subtitle: '读完不是结束，整理才是开始',
    tags: ['笔记', '方法论'],
    chapters: [
      {
        heading: '双栏笔记法',
        content:
          '左侧记录书中原句，右侧记录你的理解和联想。用颜色标注，可以加深记忆。',
      },
      {
        heading: '每章三问',
        content:
          '每读完一章，问自己：作者的核心观点是什么？与我有什么关系？我可以如何实践？',
      },
      {
        heading: '建立关键词索引',
        content:
          '把读书笔记拆成关键词，便于后续检索。当知识形成网络，就能快速调用。',
      },
    ],
  },
];

const listEl = document.getElementById('articleList');
const titleEl = document.getElementById('articleTitle');
const subtitleEl = document.getElementById('articleSubtitle');
const bodyEl = document.getElementById('articleBody');
const badgeEl = document.getElementById('countBadge');
const readingTimeEl = document.getElementById('readingTime');
const chapterCountEl = document.getElementById('chapterCount');
const statusTextEl = document.getElementById('statusText');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');

const state = {
  activeId: articles[0]?.id ?? null,
  theme: 'light',
};

const estimateReadingTime = (chapters) => {
  const words = chapters.reduce((total, chapter) => {
    return total + chapter.content.replace(/\s+/g, '').length;
  }, 0);
  const minutes = Math.max(1, Math.round(words / 400));
  return `${minutes} 分钟`;
};

const renderList = (items) => {
  listEl.innerHTML = '';
  items.forEach((article) => {
    const li = document.createElement('li');
    li.className = 'article-item';
    li.dataset.id = article.id;
    li.innerHTML = `
      <h3>${article.title}</h3>
      <p>${article.subtitle}</p>
    `;
    if (article.id === state.activeId) {
      li.classList.add('active');
    }
    li.addEventListener('click', () => {
      state.activeId = article.id;
      renderActiveArticle();
      renderList(items);
    });
    listEl.appendChild(li);
  });
  badgeEl.textContent = `${items.length} 篇`;
};

const renderActiveArticle = () => {
  const active = articles.find((article) => article.id === state.activeId) || articles[0];
  if (!active) {
    titleEl.textContent = '未找到内容';
    subtitleEl.textContent = '请尝试其他关键词。';
    bodyEl.innerHTML = '';
    readingTimeEl.textContent = '--';
    chapterCountEl.textContent = '--';
    return;
  }
  titleEl.textContent = active.title;
  subtitleEl.textContent = active.subtitle;
  bodyEl.innerHTML = active.chapters
    .map(
      (chapter) => `
      <article>
        <h3>${chapter.heading}</h3>
        <p>${chapter.content}</p>
      </article>
    `,
    )
    .join('');
  readingTimeEl.textContent = estimateReadingTime(active.chapters);
  chapterCountEl.textContent = `${active.chapters.length} 章`;
  statusTextEl.textContent = `当前阅读：${active.title}`;
};

const applyTheme = () => {
  document.documentElement.dataset.theme = state.theme;
  themeToggle.textContent = state.theme === 'dark' ? '切换日间' : '切换夜间';
};

searchInput.addEventListener('input', (event) => {
  const keyword = event.target.value.trim();
  const filtered = articles.filter((article) => {
    return (
      article.title.includes(keyword) ||
      article.subtitle.includes(keyword) ||
      article.tags.some((tag) => tag.includes(keyword))
    );
  });
  if (!filtered.find((article) => article.id === state.activeId) && filtered[0]) {
    state.activeId = filtered[0].id;
  }
  renderList(filtered);
  renderActiveArticle();
  statusTextEl.textContent = keyword ? `搜索结果：${filtered.length} 篇` : `当前阅读：${state.activeId}`;
});

themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
});

applyTheme();
renderList(articles);
renderActiveArticle();
