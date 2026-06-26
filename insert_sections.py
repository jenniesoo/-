# -*- coding: utf-8 -*-
import os

dst = r'C:\Users\36350\AppData\Roaming\TRAE SOLO CN\ModularData\ai-agent\work-mode-projects\6a3c81f37e09c7e0860179bc\index.html'

with open(dst, 'r', encoding='utf-8') as f:
    content = f.read()

# CSS to insert before </style>
css_insert = '''
    /* ===== 新增板块：非遗茶文化精髓 ===== */
    #heritage-section { padding: 80px 0 60px; }
    .heritage-label {
      display: inline-block;
      font-size: 12px;
      color: #8B5A2B;
      letter-spacing: 3px;
      margin-bottom: 12px;
    }
    .heritage-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .heritage-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
      transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), box-shadow 0.35s;
    }
    .heritage-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 40px rgba(0,0,0,0.1);
    }
    .heritage-card-img-wrap {
      position: relative;
      height: 160px;
      overflow: hidden;
    }
    .heritage-card-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s;
    }
    .heritage-card:hover .heritage-card-img-wrap img {
      transform: scale(1.06);
    }
    .heritage-tag {
      position: absolute;
      top: 12px;
      left: 12px;
      background: rgba(139, 90, 43, 0.92);
      color: #fff;
      font-size: 11px;
      padding: 4px 10px;
      border-radius: 20px;
      letter-spacing: 1px;
    }
    .heritage-card-body {
      padding: 18px;
    }
    .heritage-card-title {
      font-family: 'Noto Serif SC', serif;
      font-size: 16px;
      color: #2d2a26;
      margin-bottom: 8px;
      letter-spacing: 1px;
    }
    .heritage-card-desc {
      font-size: 13px;
      color: #666;
      line-height: 1.7;
      margin-bottom: 14px;
    }
    .heritage-card-link {
      font-size: 13px;
      color: #8B5A2B;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: gap 0.3s;
    }
    .heritage-card-link:hover {
      gap: 8px;
    }

    /* ===== 新增板块：茶文化深度阅读 ===== */
    #reading-section { padding: 60px 0 80px; }
    .reading-label {
      display: inline-block;
      font-size: 12px;
      color: #8B5A2B;
      letter-spacing: 3px;
      margin-bottom: 12px;
    }
    .reading-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .reading-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
      transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), box-shadow 0.35s;
    }
    .reading-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 40px rgba(0,0,0,0.1);
    }
    .reading-card-img-wrap {
      height: 180px;
      overflow: hidden;
    }
    .reading-card-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s;
    }
    .reading-card:hover .reading-card-img-wrap img {
      transform: scale(1.06);
    }
    .reading-card-body {
      padding: 20px;
    }
    .reading-card-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
      font-size: 12px;
      color: #999;
    }
    .reading-card-meta .category {
      color: #7A9E7E;
    }
    .reading-card-title {
      font-family: 'Noto Serif SC', serif;
      font-size: 17px;
      color: #2d2a26;
      margin-bottom: 10px;
      line-height: 1.4;
      letter-spacing: 1px;
    }
    .reading-card-desc {
      font-size: 13px;
      color: #666;
      line-height: 1.7;
      margin-bottom: 14px;
    }
    .reading-card-link {
      font-size: 13px;
      color: #8B5A2B;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: gap 0.3s;
    }
    .reading-card-link:hover {
      gap: 8px;
    }

    /* ===== 新增板块：节气茶笺 ===== */
    #solar-section { padding: 0 24px 80px; }
    .solar-card {
      max-width: 1100px;
      margin: 0 auto;
      background: linear-gradient(135deg, #3d3429 0%, #2d2520 100%);
      border-radius: 16px;
      padding: 50px 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
      color: #f5efe4;
      position: relative;
      overflow: hidden;
    }
    .solar-card::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -10%;
      width: 400px;
      height: 400px;
      background: radial-gradient(circle, rgba(194, 165, 104, 0.08) 0%, transparent 70%);
      border-radius: 50%;
    }
    .solar-content {
      flex: 1;
      position: relative;
      z-index: 1;
    }
    .solar-label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(194, 165, 104, 0.12);
      color: #c2a568;
      font-size: 12px;
      padding: 6px 14px;
      border-radius: 20px;
      margin-bottom: 20px;
      letter-spacing: 2px;
    }
    .solar-title {
      font-family: 'Noto Serif SC', serif;
      font-size: clamp(24px, 3vw, 32px);
      color: #fff;
      margin-bottom: 16px;
      letter-spacing: 3px;
    }
    .solar-desc {
      font-size: 14px;
      color: rgba(245, 239, 228, 0.8);
      line-height: 1.9;
      margin-bottom: 24px;
      max-width: 520px;
    }
    .solar-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(194, 165, 104, 0.15);
      border: 1px solid rgba(194, 165, 104, 0.35);
      color: #c2a568;
      padding: 10px 24px;
      border-radius: 24px;
      font-size: 14px;
      font-family: inherit;
      cursor: pointer;
      transition: all 0.3s;
    }
    .solar-btn:hover {
      background: rgba(194, 165, 104, 0.3);
      gap: 10px;
    }
    .solar-circle {
      width: 180px;
      height: 180px;
      border-radius: 50%;
      background: rgba(194, 165, 104, 0.06);
      border: 1px solid rgba(194, 165, 104, 0.12);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      z-index: 1;
      flex-shrink: 0;
    }
    .solar-circle-name {
      font-family: 'Noto Serif SC', serif;
      font-size: 36px;
      color: #c2a568;
      margin-bottom: 6px;
      letter-spacing: 4px;
    }
    .solar-circle-date {
      font-size: 13px;
      color: rgba(245, 239, 228, 0.6);
      margin-bottom: 12px;
    }
    .solar-circle-tea {
      font-size: 12px;
      color: rgba(245, 239, 228, 0.5);
    }

    /* 新增板块响应式 */
    @media (max-width: 900px) {
      .heritage-grid { grid-template-columns: repeat(2, 1fr); }
      .reading-grid { grid-template-columns: 1fr; }
      .solar-card { flex-direction: column; text-align: center; padding: 40px 30px; }
      .solar-desc { max-width: 100%; }
      .solar-circle { width: 150px; height: 150px; }
    }
    @media (max-width: 600px) {
      .heritage-grid { grid-template-columns: 1fr; }
    }
'''

# Insert CSS before </style>
content = content.replace('  </style>', css_insert + '  </style>')

# HTML to insert after tea-types-section closing tag
html_insert = '''
        <!-- 4.5 非遗茶文化精髓 -->
        <section id="heritage-section">
          <div class="section-wrap">
            <div class="heritage-label reveal">探索茶的世界</div>
            <h2 class="section-title reveal">非遗茶文化精髓</h2>
            <p class="section-subtitle reveal">千年茶道，薪火相传。从茶百戏的精妙技艺到六大茶类的醇厚韵味，每一片茶叶都承载着中华文明的智慧。</p>
          </div>
          <div class="heritage-grid">
            <div class="heritage-card reveal">
              <div class="heritage-card-img-wrap">
                <img src="image/茶百戏.jpg" alt="非遗茶百戏" loading="lazy">
                <span class="heritage-tag">国家级非遗</span>
              </div>
              <div class="heritage-card-body">
                <h3 class="heritage-card-title">非遗茶百戏</h3>
                <p class="heritage-card-desc">以茶为墨，以茶为纸，在茶汤表面绘制山水花鸟，重现宋代点茶的绝世风华。</p>
                <a href="#" class="heritage-card-link">探索茶百戏 →</a>
              </div>
            </div>
            <div class="heritage-card reveal">
              <div class="heritage-card-img-wrap">
                <img src="image/六大茶类图谱.jpg" alt="六大茶类图谱" loading="lazy">
                <span class="heritage-tag">茶类百科</span>
              </div>
              <div class="heritage-card-body">
                <h3 class="heritage-card-title">六大茶类图谱</h3>
                <p class="heritage-card-desc">绿茶、白茶、黄茶、青茶、红茶、黑茶，六大茶类各具风韵，品味千年制茶智慧。</p>
                <a href="#" class="heritage-card-link">浏览茶类图谱 →</a>
              </div>
            </div>
            <div class="heritage-card reveal">
              <div class="heritage-card-img-wrap">
                <img src="image/制茶工艺.jpg" alt="制茶工艺" loading="lazy">
                <span class="heritage-tag">匠心工艺</span>
              </div>
              <div class="heritage-card-body">
                <h3 class="heritage-card-title">制茶工艺</h3>
                <p class="heritage-card-desc">从采摘、萎凋、揉捻到烘焙，每一步都凝聚着制茶匠人的心血与传承。</p>
                <a href="#" class="heritage-card-link">了解制茶工艺 →</a>
              </div>
            </div>
            <div class="heritage-card reveal">
              <div class="heritage-card-img-wrap">
                <img src="image/茶器美学.jpg" alt="茶器美学" loading="lazy">
                <span class="heritage-tag">器物之美</span>
              </div>
              <div class="heritage-card-body">
                <h3 class="heritage-card-title">茶器美学</h3>
                <p class="heritage-card-desc">紫砂壶、建盏、汝窑杯，器以载道，茶器之美承载着东方美学的极致追求。</p>
                <a href="#" class="heritage-card-link">鉴赏茶器之美 →</a>
              </div>
            </div>
          </div>
        </section>

        <!-- 4.6 茶文化深度阅读 -->
        <section id="reading-section">
          <div class="section-wrap">
            <div class="reading-label reveal">精选内容</div>
            <h2 class="section-title reveal">茶文化深度阅读</h2>
            <p class="section-subtitle reveal">从茶史长河到诗画雅韵，从传承人故事到茶道美学，沉浸式感受茶文化的无穷魅力。</p>
          </div>
          <div class="reading-grid">
            <article class="reading-card reveal">
              <div class="reading-card-img-wrap">
                <img src="image/茶史.jpg" alt="从神农尝百草到陆羽茶经" loading="lazy">
              </div>
              <div class="reading-card-body">
                <div class="reading-card-meta">
                  <span class="category">📄 茶史纵览</span>
                  <span class="time">⏱ 8分钟阅读</span>
                </div>
                <h3 class="reading-card-title">从神农尝百草到陆羽《茶经》</h3>
                <p class="reading-card-desc">追溯五千年茶文化起源，探寻中华茶道从药用到品饮的演变历程，领略茶圣陆羽的茶学智慧。</p>
                <a href="#" class="reading-card-link">阅读全文 →</a>
              </div>
            </article>
            <article class="reading-card reveal">
              <div class="reading-card-img-wrap">
                <img src="image/茶诗茶画.jpg" alt="墨韵茶香历代茶诗名画赏析" loading="lazy">
              </div>
              <div class="reading-card-body">
                <div class="reading-card-meta">
                  <span class="category">🎨 茶诗茶画</span>
                  <span class="time">⏱ 6分钟阅读</span>
                </div>
                <h3 class="reading-card-title">墨韵茶香：历代茶诗名画赏析</h3>
                <p class="reading-card-desc">从卢仝《七碗茶歌》到赵孟頫《斗茶图》，以诗画为窗，窥见文人雅士的茶事雅趣。</p>
                <a href="#" class="reading-card-link">阅读全文 →</a>
              </div>
            </article>
            <article class="reading-card reveal">
              <div class="reading-card-img-wrap">
                <img src="image/传承人.jpg" alt="守艺者非遗传承人的茶事人生" loading="lazy">
              </div>
              <div class="reading-card-body">
                <div class="reading-card-meta">
                  <span class="category">👤 传承人</span>
                  <span class="time">⏱ 10分钟阅读</span>
                </div>
                <h3 class="reading-card-title">守艺者：非遗传承人的茶事人生</h3>
                <p class="reading-card-desc">走进非遗传承人的世界，聆听他们坚守传统技艺的故事，感受匠心精神的薪火相传。</p>
                <a href="#" class="reading-card-link">阅读全文 →</a>
              </div>
            </article>
          </div>
        </section>

        <!-- 4.7 夏至·节气茶笺 -->
        <section id="solar-section">
          <div class="solar-card reveal">
            <div class="solar-content">
              <div class="solar-label">🍃 二十四节气</div>
              <h2 class="solar-title">夏至 · 节气茶笺</h2>
              <p class="solar-desc">夏至日长，阳气最盛。此时宜饮白茶或绿茶，清热解暑、生津止渴。一杯白毫银针，汤色杏黄明亮，毫香蜜韵，恰似夏日里的一缕清风。顺应天时，以茶养生，感受节气与茶道的和谐之美。</p>
              <button class="solar-btn">查看全部节气茶笺 →</button>
            </div>
            <div class="solar-circle">
              <div class="solar-circle-name">夏至</div>
              <div class="solar-circle-date">六月二十一日</div>
              <div class="solar-circle-tea">推荐茶品：白毫银针</div>
            </div>
          </div>
        </section>
'''

# Insert HTML after tea-types-section closing tag
target = '        </section>\n\n<div class="parallax-section">'
replacement = '        </section>\n' + html_insert + '\n<div class="parallax-section">'
content = content.replace(target, replacement)

# Update JS reveal selector
old_js = "var revealEls = document.querySelectorAll('#page2 .reveal, #page2 .timeline-item, #page2 .craft-step, #page2 .masonry-item, #page2 .tea-card, #page2 .stat-item, #page2 .news-card, #page2 .data-card');"
new_js = "var revealEls = document.querySelectorAll('#page2 .reveal, #page2 .timeline-item, #page2 .craft-step, #page2 .masonry-item, #page2 .tea-card, #page2 .stat-item, #page2 .news-card, #page2 .data-card, #page2 .heritage-card, #page2 .reading-card, #page2 .solar-card');"
content = content.replace(old_js, new_js)

# Write output
with open(dst, 'w', encoding='utf-8') as f:
    f.write(content)

print('Done! File updated:', dst)
print('New size:', os.path.getsize(dst), 'bytes')
