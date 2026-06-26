/* ============================================
   非遗茶韵 - 主交互脚本
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initBackToTop();
  initMobileMenu();
  initCountUp();
  initFilterTabs();
  initChatBot();
  initTeaSimulator();
  initGallery3D();
  initSmoothScroll();
  initParallax();
});

/* ---------- 导航栏滚动效果 ---------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ---------- 移动端菜单 ---------- */
function initMobileMenu() {
  const hamburger = document.querySelector('.nav-hamburger');
  const menu = document.querySelector('.nav-menu');
  if (!hamburger || !menu) return;

  hamburger.addEventListener('click', () => {
    menu.classList.toggle('active');
    const isOpen = menu.classList.contains('active');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // 点击菜单项关闭
  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
    });
  });

  // 点击外部关闭
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !hamburger.contains(e.target)) {
      menu.classList.remove('active');
    }
  });
}

/* ---------- 滚动揭示动画 ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* ---------- 回到顶部 ---------- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- 数字滚动动画 ---------- */
function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

/* ---------- 筛选标签 ---------- */
function initFilterTabs() {
  const tabGroups = document.querySelectorAll('.filter-tabs, .era-tabs');
  tabGroups.forEach(group => {
    const tabs = group.querySelectorAll('.filter-tab, .era-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // 触发自定义事件
        const event = new CustomEvent('filterChange', {
          detail: { filter: tab.dataset.filter, tab: tab.textContent }
        });
        group.dispatchEvent(event);
      });
    });
  });
}

/* ---------- AI 聊天机器人 ---------- */
function initChatBot() {
  const chatInput = document.querySelector('.chat-input');
  const chatSend = document.querySelector('.chat-send');
  const chatMessages = document.querySelector('.chat-messages');
  if (!chatInput || !chatSend || !chatMessages) return;

  // 茶知识库
  const teaKnowledge = [
    {
      keywords: ['龙井', '西湖龙井'],
      answer: '西湖龙井产于浙江杭州西湖山区，是中国十大名茶之一。其制作技艺于2008年列入国家级非物质文化遗产名录。龙井茶以"色绿、香郁、味甘、形美"四绝著称，最佳冲泡水温为80-85°C，建议使用玻璃杯冲泡，可观赏茶叶在水中舒展的美态。'
    },
    {
      keywords: ['普洱', '普洱茶'],
      answer: '普洱茶主要产于云南省，分为生茶和熟茶两大类。普洱茶制作技艺（贡茶制作技艺）于2008年列入国家级非遗名录。生茶口感清爽回甘，熟茶口感醇厚顺滑。冲泡普洱茶建议使用紫砂壶或盖碗，水温95-100°C，可多次冲泡，每次浸泡时间逐渐延长。'
    },
    {
      keywords: ['铁观音', '安溪'],
      answer: '铁观音产于福建安溪，属于乌龙茶类。安溪铁观音制作技艺于2008年列入国家级非遗名录。其独特之处在于"做青"工艺，使茶叶兼具绿茶的清香和红茶的甘醇。冲泡建议水温95°C左右，使用盖碗或紫砂壶，可冲泡7-8次。'
    },
    {
      keywords: ['武夷', '岩茶', '大红袍'],
      answer: '武夷岩茶产于福建武夷山，属乌龙茶类。武夷岩茶（大红袍）制作技艺于2006年列入首批国家级非遗名录。其核心工艺"做青"包括摇青和做青两道工序，赋予岩茶独特的"岩韵"。冲泡水温建议95-100°C，使用紫砂壶或盖碗。'
    },
    {
      keywords: ['泡茶', '冲泡', '怎么泡'],
      answer: '泡茶的基本要素包括：\n1. 水温：绿茶80-85°C，乌龙茶90-95°C，红茶/黑茶95-100°C\n2. 茶水比：一般1:30至1:50\n3. 器具：绿茶用玻璃杯，乌龙茶用盖碗或紫砂壶\n4. 时间：第一泡快速出汤，后续每泡延长5-10秒\n建议先温杯、投茶、注水、出汤，享受完整的泡茶仪式。'
    },
    {
      keywords: ['六堡茶', '六堡'],
      answer: '六堡茶产于广西梧州市苍梧县六堡镇，属黑茶类。六堡茶制作技艺于2011年列入国家级非遗名录。其核心工艺"渥堆"使茶叶产生独特的"槟榔香"。六堡茶具有消暑祛湿、暖胃消滞的功效，适合饭后饮用。冲泡水温100°C，可煮饮。'
    },
    {
      keywords: ['白茶', '福鼎', '白毫银针'],
      answer: '白茶主要产于福建福鼎和政和，以"萎凋"和"干燥"为主要工艺，制作最为自然简约。福鼎白茶制作技艺于2022年列入国家级非遗名录。白茶按嫩度分为白毫银针、白牡丹、寿眉等。冲泡建议水温85-90°C，使用盖碗或玻璃杯。白茶有"一年茶、三年药、七年宝"的说法。'
    },
    {
      keywords: ['非遗', '传承'],
      answer: '截至目前，中国茶类相关国家级非物质文化遗产代表性项目共有数十项，涵盖绿茶、红茶、乌龙茶、白茶、黑茶、黄茶六大茶类的传统制作技艺。这些技艺承载着千年的制茶智慧，是中华茶文化的活态传承。本平台致力于数字化记录与传播这些珍贵的非遗技艺。'
    }
  ];

  // 默认回复
  const defaultReplies = [
    '这是一个很好的问题！关于茶的知识博大精深，建议您浏览我们的"技艺图谱"页面了解更多六大茶类的非遗制作技艺详情。',
    '感谢您的提问！您可以尝试在"非遗茶史馆"中查找相关历史资料，或向我们的传承人专家提问。',
    '茶道之美在于体验。建议您尝试我们的"节气茶生活"功能，根据当前节气找到最适合的茶品和冲泡方式。'
  ];

  function findAnswer(input) {
    const text = input.toLowerCase();
    for (const item of teaKnowledge) {
      if (item.keywords.some(kw => text.includes(kw))) {
        return item.answer;
      }
    }
    return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
  }

  function addMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'chat-msg-avatar';
    avatar.textContent = type === 'bot' ? '🍵' : '👤';

    const bubble = document.createElement('div');
    bubble.className = 'chat-msg-bubble';
    bubble.textContent = text;

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatInput.value = '';

    // 显示加载状态
    const loading = document.createElement('div');
    loading.className = 'chat-msg bot';
    loading.innerHTML = `
      <div class="chat-msg-avatar">🍵</div>
      <div class="chat-msg-bubble">
        <div class="loading-dots"><span></span><span></span><span></span></div>
      </div>
    `;
    chatMessages.appendChild(loading);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // 模拟AI回复延迟
    setTimeout(() => {
      chatMessages.removeChild(loading);
      const answer = findAnswer(text);
      addMessage(answer, 'bot');
    }, 800 + Math.random() * 1200);
  }

  chatSend.addEventListener('click', handleSend);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });
}

/* ---------- 虚拟泡茶模拟器 ---------- */
function initTeaSimulator() {
  const steps = document.querySelectorAll('.simulator-step');
  const panels = document.querySelectorAll('.simulator-panel');
  if (!steps.length) return;

  let currentStep = 0;

  steps.forEach((step, index) => {
    step.addEventListener('click', () => {
      if (index > currentStep) return; // 不能跳步

      currentStep = index;
      updateSimulator();
    });
  });

  function updateSimulator() {
    steps.forEach((step, index) => {
      step.classList.remove('active', 'completed');
      if (index < currentStep) step.classList.add('completed');
      if (index === currentStep) step.classList.add('active');
    });

    panels.forEach((panel, index) => {
      panel.style.display = index === currentStep ? 'block' : 'none';
    });
  }

  updateSimulator();
}

/* ---------- 3D 展厅横向滚动 ---------- */
function initGallery3D() {
  const gallery = document.querySelector('.gallery-3d');
  if (!gallery) return;

  // 鼠标拖拽滚动
  let isDown = false;
  let startX;
  let scrollLeft;

  gallery.addEventListener('mousedown', (e) => {
    isDown = true;
    gallery.style.cursor = 'grabbing';
    startX = e.pageX - gallery.offsetLeft;
    scrollLeft = gallery.scrollLeft;
  });

  gallery.addEventListener('mouseleave', () => {
    isDown = false;
    gallery.style.cursor = 'grab';
  });

  gallery.addEventListener('mouseup', () => {
    isDown = false;
    gallery.style.cursor = 'grab';
  });

  gallery.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - gallery.offsetLeft;
    const walk = (x - startX) * 2;
    gallery.scrollLeft = scrollLeft - walk;
  });

  gallery.style.cursor = 'grab';
}

/* ---------- 平滑滚动 ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80; // 导航栏高度
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ---------- 视差效果 ---------- */
function initParallax() {
  const parallaxElements = document.querySelectorAll('.parallax-layer');
  if (!parallaxElements.length) return;

  window.addEventListener('scroll', () => {
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.speed) || 0.5;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const windowCenter = window.innerHeight / 2;
      const offset = (centerY - windowCenter) * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });
}

/* ---------- 通知提示 ---------- */
function showToast(message, type = 'success') {
  // 移除已有的toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

/* ---------- 课程章节展开/折叠 ---------- */
document.addEventListener('click', (e) => {
  const chapterHeader = e.target.closest('.course-chapter-header');
  if (!chapterHeader) return;

  const chapter = chapterHeader.closest('.course-chapter');
  chapter.classList.toggle('open');
});

/* ---------- 产品选项选择 ---------- */
document.addEventListener('click', (e) => {
  const choice = e.target.closest('.product-option-choice');
  if (!choice) return;

  const group = choice.closest('.product-option');
  group.querySelectorAll('.product-option-choice').forEach(c => c.classList.remove('active'));
  choice.classList.add('active');
});

/* ---------- 数量选择器 ---------- */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.quantity-btn');
  if (!btn) return;

  const selector = btn.closest('.quantity-selector');
  const valueEl = selector.querySelector('.quantity-value');
  let value = parseInt(valueEl.textContent);

  if (btn.classList.contains('plus')) {
    value = Math.min(value + 1, 99);
  } else if (btn.classList.contains('minus')) {
    value = Math.max(value - 1, 1);
  }

  valueEl.textContent = value;
});

/* ---------- 加入购物车 ---------- */
document.addEventListener('click', (e) => {
  const cartBtn = e.target.closest('.btn-cart');
  if (!cartBtn) return;

  showToast('已加入购物车');
});

/* ---------- 图片懒加载 ---------- */
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imageObserver.observe(img));
}

/* ---------- 今日茶笺动态内容 ---------- */
function getTodayTeaNote() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  // 简单的节气判断
  const solarTerms = [
    { name: '小寒', month: 1, day: 6, tea: '红茶·祁门红茶', desc: '小寒时节，宜饮温润红茶，暖身暖心' },
    { name: '大寒', month: 1, day: 20, tea: '黑茶·普洱熟茶', desc: '大寒之日，一壶熟普驱寒暖胃' },
    { name: '立春', month: 2, day: 4, tea: '花茶·茉莉花茶', desc: '立春饮花茶，顺应生发之气' },
    { name: '雨水', month: 2, day: 19, tea: '白茶·白牡丹', desc: '雨水时节，白牡丹清雅润心' },
    { name: '惊蛰', month: 3, day: 6, tea: '绿茶·碧螺春', desc: '惊蛰饮绿茶，清新醒脑' },
    { name: '春分', month: 3, day: 21, tea: '龙井·西湖龙井', desc: '春分品龙井，感受春意盎然' },
    { name: '清明', month: 4, day: 5, tea: '绿茶·明前龙井', desc: '清明茶最鲜，明前龙井为上品' },
    { name: '谷雨', month: 4, day: 20, tea: '乌龙·铁观音', desc: '谷雨时节，铁观音兰香四溢' },
    { name: '立夏', month: 5, day: 6, tea: '绿茶·黄山毛峰', desc: '立夏饮绿茶，消暑解渴' },
    { name: '小满', month: 5, day: 21, tea: '白茶·白毫银针', desc: '小满品银针，感受茶中精华' },
    { name: '芒种', month: 6, day: 6, tea: '绿茶·安吉白茶', desc: '芒种时节，安吉白茶鲜爽宜人' },
    { name: '夏至', month: 6, day: 21, tea: '绿茶·信阳毛尖', desc: '夏至饮绿茶，清热降火' },
    { name: '小暑', month: 7, day: 7, tea: '白茶·三年老白茶', desc: '小暑饮老白，清凉解暑' },
    { name: '大暑', month: 7, day: 23, tea: '绿茶·蒙顶甘露', desc: '大暑之日，甘露清心' },
    { name: '立秋', month: 8, day: 7, tea: '乌龙·凤凰单丛', desc: '立秋品单丛，秋意渐浓' },
    { name: '处暑', month: 8, day: 23, tea: '乌龙·武夷岩茶', desc: '处暑饮岩茶，岩韵悠长' },
    { name: '白露', month: 9, day: 8, tea: '乌龙·铁观音秋茶', desc: '白露秋茶香，铁观音正当时' },
    { name: '秋分', month: 9, day: 23, tea: '红茶·正山小种', desc: '秋分品红茶，温润平和' },
    { name: '寒露', month: 10, day: 8, tea: '红茶·金骏眉', desc: '寒露饮金骏眉，暖意融融' },
    { name: '霜降', month: 10, day: 23, tea: '红茶·滇红', desc: '霜降品滇红，醇厚温暖' },
    { name: '立冬', month: 11, day: 7, tea: '黑茶·六堡茶', desc: '立冬饮六堡，暖胃驱寒' },
    { name: '小雪', month: 11, day: 22, tea: '黑茶·安化黑茶', desc: '小雪品黑茶，暖身暖心' },
    { name: '大雪', month: 12, day: 7, tea: '红茶·祁门红茶', desc: '大雪围炉煮红茶，温暖整个冬天' },
    { name: '冬至', month: 12, day: 22, tea: '黑茶·普洱熟茶', desc: '冬至大如年，一壶熟普暖心田' }
  ];

  // 找到最近的节气
  let closest = solarTerms[0];
  let minDiff = Infinity;
  for (const term of solarTerms) {
    const termDate = new Date(now.getFullYear(), term.month - 1, term.day);
    const diff = Math.abs(now - termDate);
    if (diff < minDiff) {
      minDiff = diff;
      closest = term;
    }
  }

  return closest;
}

// 填充今日茶笺
const teaNoteEl = document.querySelector('.tea-note-dynamic');
if (teaNoteEl) {
  const note = getTodayTeaNote();
  teaNoteEl.innerHTML = `
    <div class="tea-note-icon">🍵</div>
    <div class="tea-note-content">
      <h3>今日茶笺 · ${note.name}</h3>
      <p>${note.desc}<br><strong>推荐茶品：${note.tea}</strong></p>
    </div>
  `;
}

/* ---------- 地图交互（简化版） ---------- */
function initMapInteraction() {
  const mapCanvas = document.querySelector('.map-canvas');
  if (!mapCanvas) return;

  const ctx = mapCanvas.getContext('2d');
  if (!ctx) return;

  // 茶产区数据
  const teaRegions = [
    { name: '西湖龙井', province: '浙江', lat: 30.2, lng: 120.1, tea: '绿茶', color: '#7A9E7E' },
    { name: '武夷山', province: '福建', lat: 27.8, lng: 118.0, tea: '乌龙茶', color: '#6B4F3A' },
    { name: '安溪', province: '福建', lat: 25.1, lng: 118.2, tea: '乌龙茶', color: '#6B4F3A' },
    { name: '云南普洱', province: '云南', lat: 22.8, lng: 100.5, tea: '黑茶', color: '#4A3525' },
    { name: '福鼎', province: '福建', lat: 27.3, lng: 120.2, tea: '白茶', color: '#C4BDB3' },
    { name: '祁门', province: '安徽', lat: 29.9, lng: 117.7, tea: '红茶', color: '#B85450' },
    { name: '洞庭碧螺春', province: '江苏', lat: 31.2, lng: 120.4, tea: '绿茶', color: '#7A9E7E' },
    { name: '六堡镇', province: '广西', lat: 23.4, lng: 111.3, tea: '黑茶', color: '#4A3525' },
  ];

  function resizeCanvas() {
    const rect = mapCanvas.parentElement.getBoundingClientRect();
    mapCanvas.width = rect.width;
    mapCanvas.height = rect.height;
    drawMap();
  }

  function drawMap() {
    const w = mapCanvas.width;
    const h = mapCanvas.height;

    // 背景
    ctx.fillStyle = '#1A1A1A';
    ctx.fillRect(0, 0, w, h);

    // 简化中国轮廓
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(197,165,90,0.3)';
    ctx.lineWidth = 1;
    // 简化版中国地图轮廓
    const chinaOutline = [
      [0.35, 0.1], [0.55, 0.08], [0.7, 0.12], [0.85, 0.15],
      [0.9, 0.25], [0.88, 0.35], [0.92, 0.45], [0.85, 0.55],
      [0.8, 0.6], [0.75, 0.65], [0.7, 0.7], [0.65, 0.75],
      [0.6, 0.8], [0.55, 0.85], [0.5, 0.9], [0.45, 0.85],
      [0.4, 0.8], [0.35, 0.75], [0.3, 0.65], [0.25, 0.55],
      [0.2, 0.45], [0.15, 0.35], [0.18, 0.25], [0.25, 0.15],
      [0.35, 0.1]
    ];

    ctx.moveTo(chinaOutline[0][0] * w, chinaOutline[0][1] * h);
    for (let i = 1; i < chinaOutline.length; i++) {
      ctx.lineTo(chinaOutline[i][0] * w, chinaOutline[i][1] * h);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(122,158,126,0.08)';
    ctx.fill();
    ctx.stroke();

    // 绘制茶产区
    teaRegions.forEach((region, index) => {
      const x = (region.lng - 95) / 30 * w * 0.7 + w * 0.15;
      const y = (45 - region.lat) / 25 * h * 0.7 + h * 0.15;

      // 光晕
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 25);
      gradient.addColorStop(0, region.color + '80');
      gradient.addColorStop(1, region.color + '00');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.fill();

      // 圆点
      ctx.fillStyle = region.color;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();

      // 标签
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = '12px "Noto Sans SC", sans-serif';
      ctx.fillText(region.name, x + 12, y + 4);
    });
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // 点击交互
  mapCanvas.addEventListener('click', (e) => {
    const rect = mapCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    teaRegions.forEach(region => {
      const rx = (region.lng - 95) / 30 * mapCanvas.width * 0.7 + mapCanvas.width * 0.15;
      const ry = (45 - region.lat) / 25 * mapCanvas.height * 0.7 + mapCanvas.height * 0.15;

      if (Math.abs(x - rx) < 20 && Math.abs(y - ry) < 20) {
        showToast(`${region.name}（${region.province}）— ${region.tea}产区`);
      }
    });
  });
}

// 延迟初始化地图
setTimeout(initMapInteraction, 500);
