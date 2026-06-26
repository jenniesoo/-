/* ============================================
   茶韵·非遗 — 全局交互脚本 v2
   ============================================ */
(function() {
  'use strict';

  // --- Toast 通知系统 ---
  function showToast(msg) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(function() {
      requestAnimationFrame(function() { toast.classList.add('show'); });
    });
    setTimeout(function() {
      toast.classList.remove('show');
      setTimeout(function() { toast.remove(); }, 400);
    }, 2500);
  }
  window.showToast = showToast;

  // --- Navigation scroll effect ---
  var nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', function() {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // --- Mobile hamburger ---
  var hamburger = document.querySelector('.nav-hamburger');
  var navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() { navLinks.classList.toggle('open'); });
  }

  // --- Scroll Reveal ---
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    reveals.forEach(function(el) { observer.observe(el); });
  }

  // --- Accordion ---
  document.querySelectorAll('.accordion-header').forEach(function(header) {
    header.addEventListener('click', function() {
      var item = this.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach(function(i) { i.classList.remove('open'); });
      if (!isOpen) item.classList.add('open');
    });
  });

  // --- Tab switching with filter support ---
  document.querySelectorAll('.tabs').forEach(function(tabGroup) {
    var tabs = tabGroup.querySelectorAll('.tab');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        tabs.forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
        var filter = this.dataset.filter;
        var target = this.dataset.target;
        if (target) {
          var parent = tabGroup.parentElement;
          parent.querySelectorAll('.tab-panel').forEach(function(panel) {
            panel.style.display = panel.id === target ? 'block' : 'none';
          });
        }
        // Card filter support
        if (filter) {
          var grid = tabGroup.parentElement.querySelector('.grid-3, .grid-4, .card-grid');
          if (grid) {
            grid.querySelectorAll('[data-category]').forEach(function(card) {
              if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = '';
              } else {
                card.style.display = 'none';
              }
            });
          }
        }
      });
    });
  });

  // --- Smooth scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // --- 深度阅读折叠（茶史纵览） ---
  document.querySelectorAll('.btn-deep-read').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var detail = this.closest('.timeline-item').querySelector('.timeline-detail');
      if (detail) {
        detail.classList.toggle('open');
        this.textContent = detail.classList.contains('open') ? '收起详情 ▲' : '深度阅读 ▼';
      }
    });
  });

  // --- 朝代切换（茶史纵览） ---
  var dynasties = document.querySelectorAll('.dynasty-item');
  var currentDynasty = 0;
  document.querySelectorAll('.dynasty-prev').forEach(function(btn) {
    btn.addEventListener('click', function() {
      if (dynasties.length === 0) return;
      dynasties[currentDynasty].style.display = 'none';
      currentDynasty = (currentDynasty - 1 + dynasties.length) % dynasties.length;
      dynasties[currentDynasty].style.display = '';
      dynasties[currentDynasty].scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  document.querySelectorAll('.dynasty-next').forEach(function(btn) {
    btn.addEventListener('click', function() {
      if (dynasties.length === 0) return;
      dynasties[currentDynasty].style.display = 'none';
      currentDynasty = (currentDynasty + 1) % dynasties.length;
      dynasties[currentDynasty].style.display = '';
      dynasties[currentDynasty].scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // --- 茶百戏：鼠标拖拽击拂 ---
  var teaCanvas = document.querySelector('.tea-canvas');
  if (teaCanvas) {
    var isDrawing = false;
    teaCanvas.addEventListener('mousedown', function(e) { isDrawing = true; addFoam(e, this); });
    teaCanvas.addEventListener('mousemove', function(e) { if (isDrawing) addFoam(e, this); });
    teaCanvas.addEventListener('mouseup', function() { isDrawing = false; });
    teaCanvas.addEventListener('mouseleave', function() { isDrawing = false; });
    // Touch support
    teaCanvas.addEventListener('touchstart', function(e) { e.preventDefault(); isDrawing = true; addFoam(e.touches[0], this); });
    teaCanvas.addEventListener('touchmove', function(e) { e.preventDefault(); if (isDrawing) addFoam(e.touches[0], this); });
    teaCanvas.addEventListener('touchend', function() { isDrawing = false; });
  }
  function addFoam(e, canvas) {
    var rect = canvas.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    var foam = document.createElement('div');
    foam.className = 'foam';
    var size = 8 + Math.random() * 16;
    foam.style.width = size + 'px';
    foam.style.height = size + 'px';
    foam.style.left = (x - size/2) + 'px';
    foam.style.top = (y - size/2) + 'px';
    canvas.appendChild(foam);
    setTimeout(function() { foam.style.opacity = '0.3'; }, 500);
    setTimeout(function() { foam.remove(); }, 3000);
  }

  // --- 茶百戏：开始点茶按钮 ---
  document.querySelectorAll('.btn-start-tea').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var canvas = document.querySelector('.tea-canvas');
      if (canvas) {
        canvas.querySelectorAll('.foam').forEach(function(f) { f.remove(); });
        showToast('茶汤已备好，请用茶筅击拂');
      }
    });
  });

  // --- 茶百戏：底部悬浮工具切换 ---
  document.querySelectorAll('.float-toolbar .tool-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      this.classList.toggle('active');
      showToast('已切换工具：' + this.getAttribute('title'));
    });
  });

  // --- 制茶工艺：模拟揉捻（长按） ---
  document.querySelectorAll('.btn-sense').forEach(function(btn) {
    var pressTimer = null;
    var progress = 0;
    btn.addEventListener('mousedown', function() {
      this.classList.add('pressing');
      pressTimer = setInterval(function() {
        progress += 2;
        if (progress >= 100) {
          clearInterval(pressTimer);
          pressTimer = null;
          btn.classList.remove('pressing');
          showToast('揉捻完成！茶叶条索紧结成型');
          progress = 0;
        }
      }, 50);
    });
    btn.addEventListener('mouseup', function() {
      this.classList.remove('pressing');
      if (pressTimer) { clearInterval(pressTimer); pressTimer = null; }
      if (progress > 0 && progress < 100) showToast('揉捻进度：' + progress + '%（请长按完成）');
      progress = 0;
    });
    btn.addEventListener('mouseleave', function() {
      this.classList.remove('pressing');
      if (pressTimer) { clearInterval(pressTimer); pressTimer = null; }
      progress = 0;
    });
  });

  // --- 制茶工艺：视差滚动 ---
  var parallaxBgs = document.querySelectorAll('.parallax-bg');
  if (parallaxBgs.length > 0) {
    window.addEventListener('scroll', function() {
      parallaxBgs.forEach(function(bg) {
        var section = bg.parentElement;
        var rect = section.getBoundingClientRect();
        var speed = 0.3;
        bg.style.transform = 'translateY(' + (rect.top * speed) + 'px)';
      });
    });
  }

  // --- 制茶工艺：下一步骤 ---
  document.querySelectorAll('.btn-next-step').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var current = this.closest('.craft-step');
      var next = current.nextElementSibling;
      if (next && next.classList.contains('craft-step')) {
        next.scrollIntoView({ behavior: 'smooth', block: 'start' });
        next.classList.add('reveal', 'visible');
      } else {
        showToast('已是最后一步，制茶完成！');
      }
    });
  });

  // --- 茶器美学：360°拖拽旋转 ---
  var rotateContainer = document.querySelector('.rotate-3d-container');
  if (rotateContainer) {
    var img = rotateContainer.querySelector('img');
    var isDragging = false;
    var startX = 0;
    var currentRotation = 0;
    rotateContainer.addEventListener('mousedown', function(e) { isDragging = true; startX = e.clientX; });
    window.addEventListener('mousemove', function(e) {
      if (!isDragging || !img) return;
      var diff = e.clientX - startX;
      currentRotation += diff * 0.5;
      img.style.transform = 'rotateY(' + currentRotation + 'deg)';
      startX = e.clientX;
    });
    window.addEventListener('mouseup', function() { isDragging = false; });
  }

  // --- 茶器美学：AR投影 ---
  document.querySelectorAll('.btn-ar').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      showToast('AR投影功能需要摄像头权限，正在启动…');
    });
  });

  // --- 茶器美学：加入茶单（收藏） ---
  document.querySelectorAll('.btn-fav').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      this.classList.toggle('liked');
      if (this.classList.contains('liked')) {
        this.innerHTML = '❤️ 已收藏';
        showToast('已收入您的私人茶库');
      } else {
        this.innerHTML = '🤍 加入茶单';
        showToast('已从茶库移除');
      }
    });
  });

  // --- 茶礼茶仪：视频播放/暂停 ---
  var videoPlayBtn = document.querySelector('.video-play-btn');
  var videoPlayer = document.querySelector('.video-player');
  if (videoPlayBtn && videoPlayer) {
    var isPlaying = false;
    videoPlayBtn.addEventListener('click', function() {
      isPlaying = !isPlaying;
      if (isPlaying) {
        this.style.opacity = '0';
        this.style.pointerEvents = 'none';
        showToast('视频播放中…');
        // Simulate progress
        var progressFill = videoPlayer.querySelector('.video-progress-fill');
        if (progressFill) {
          var w = 0;
          var interval = setInterval(function() {
            if (!isPlaying || w >= 100) { clearInterval(interval); return; }
            w += 0.5;
            progressFill.style.width = w + '%';
          }, 100);
        }
      } else {
        this.style.opacity = '1';
        this.style.pointerEvents = 'auto';
        showToast('视频已暂停');
      }
    });
    videoPlayer.addEventListener('click', function(e) {
      if (e.target === videoPlayer || e.target.tagName === 'IMG') {
        videoPlayBtn.click();
      }
    });
  }

  // --- 茶礼茶仪：倍速选择 ---
  document.querySelectorAll('.speed-selector').forEach(function(sel) {
    sel.addEventListener('change', function() {
      showToast('播放速度：' + this.value + 'x');
    });
  });

  // --- 茶礼茶仪：章节跳转 ---
  document.querySelectorAll('.chapter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.chapter-btn').forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
      showToast('跳转至：' + this.textContent);
    });
  });

  // --- 茶礼茶仪：收藏教程 ---
  document.querySelectorAll('.btn-bookmark').forEach(function(btn) {
    btn.addEventListener('click', function() {
      this.classList.toggle('bookmarked');
      showToast(this.classList.contains('bookmarked') ? '已收藏该教程' : '已取消收藏');
    });
  });

  // --- 茶诗茶画：搜索功能 ---
  var searchInput = document.querySelector('.poetry-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      var keyword = this.value.trim();
      document.querySelectorAll('.poem-card').forEach(function(card) {
        var text = card.textContent;
        if (!keyword || text.indexOf(keyword) > -1) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
    var searchBtn = document.querySelector('.poetry-search-btn');
    if (searchBtn) {
      searchBtn.addEventListener('click', function() {
        showToast('正在检索古籍…');
      });
    }
  }

  // --- 茶诗茶画：分享诗句 ---
  document.querySelectorAll('.btn-share-poem').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var poem = this.closest('.poem-card');
      var title = poem ? poem.querySelector('.card-title') : null;
      showToast('已生成「' + (title ? title.textContent : '茶诗') + '」水墨海报，长按保存分享');
    });
  });

  // --- 茶生活：点赞/评论交互 ---
  document.querySelectorAll('.interaction-btn.like-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      this.classList.toggle('liked');
      var countEl = this.querySelector('.count');
      if (countEl) {
        var count = parseInt(countEl.textContent);
        countEl.textContent = this.classList.contains('liked') ? count + 1 : count - 1;
      }
    });
  });
  document.querySelectorAll('.interaction-btn.comment-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      showToast('评论区即将开放，敬请期待');
    });
  });

  // --- 茶生活：发布茶记弹窗 ---
  var fab = document.querySelector('.fab');
  var publishModal = document.querySelector('.publish-modal');
  if (fab && publishModal) {
    fab.addEventListener('click', function() { publishModal.classList.add('open'); });
    publishModal.querySelector('.modal-close').addEventListener('click', function() { publishModal.classList.remove('open'); });
    publishModal.addEventListener('click', function(e) { if (e.target === publishModal) publishModal.classList.remove('open'); });
    publishModal.querySelector('.publish-submit').addEventListener('click', function() {
      var textarea = publishModal.querySelector('.publish-textarea');
      if (textarea && textarea.value.trim()) {
        publishModal.classList.remove('open');
        showToast('茶记已发布，茶香已随风送至远方');
        textarea.value = '';
      } else {
        showToast('请输入茶记内容');
      }
    });
  }

  // --- 节气茶笺：获取今日茶笺 ---
  document.querySelectorAll('.btn-glow').forEach(function(btn) {
    btn.addEventListener('click', function() {
      showToast('今日茶笺已生成：白毫银针，清热解暑');
    });
  });

  // --- 节气茶笺：一键购买 ---
  document.querySelectorAll('.btn-buy').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var name = this.closest('.card') ? this.closest('.card').querySelector('.card-title') : null;
      showToast('好茶已候于您的茶篮：' + (name ? name.textContent : '推荐茶品'));
    });
  });

  // --- 传承人：观看纪录片 ---
  document.querySelectorAll('.btn-watch-doc').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      showToast('纪录片加载中，好茶正在酝酿中…');
    });
  });

  // --- 传承人：提问传承人弹窗 ---
  document.querySelectorAll('.btn-ask').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var modal = document.querySelector('.comment-modal');
      if (modal) {
        var name = this.closest('.inheritor-card') ? this.closest('.inheritor-card').querySelector('.card-title') : null;
        modal.querySelector('.modal-title').textContent = '向' + (name ? name.textContent : '传承人') + '提问';
        modal.classList.add('open');
      }
    });
  });
  // 关闭留言弹窗
  document.querySelectorAll('.comment-modal .modal-close').forEach(function(btn) {
    btn.addEventListener('click', function() { this.closest('.comment-modal').classList.remove('open'); });
  });
  document.querySelectorAll('.comment-modal').forEach(function(modal) {
    modal.addEventListener('click', function(e) { if (e.target === modal) modal.classList.remove('open'); });
  });
  // 提交留言
  document.querySelectorAll('.comment-submit').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var input = this.closest('.comment-modal-content').querySelector('.comment-input');
      if (input && input.value.trim()) {
        this.closest('.comment-modal').classList.remove('open');
        showToast('您的茶话已传入茶室');
        input.value = '';
      } else {
        showToast('请输入您的问题');
      }
    });
  });

  // --- 预约茶席：日历选择 ---
  var selectedDate = null;
  document.querySelectorAll('.calendar-cell.available').forEach(function(cell) {
    cell.addEventListener('click', function() {
      document.querySelectorAll('.calendar-cell.selected').forEach(function(c) { c.classList.remove('selected'); });
      this.classList.add('selected');
      selectedDate = this.textContent;
      var info = document.querySelector('.booking-info');
      if (info) info.textContent = '已选择：6月' + selectedDate + '日';
    });
  });

  // --- 预约茶席：确认预约 ---
  document.querySelectorAll('.btn-confirm-booking').forEach(function(btn) {
    btn.addEventListener('click', function() {
      if (selectedDate) {
        showToast('茶席已为您备好，静候佳音（6月' + selectedDate + '日）');
      } else {
        showToast('请先选择预约时段');
      }
    });
  });

  // --- 直播：切换视角 ---
  document.querySelectorAll('.btn-camera-switch').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var grid = document.querySelector('.camera-grid');
      if (grid) { grid.classList.toggle('open'); }
    });
  });
  document.querySelectorAll('.camera-grid-item').forEach(function(item) {
    item.addEventListener('click', function() {
      document.querySelectorAll('.camera-grid-item').forEach(function(i) { i.classList.remove('active'); });
      this.classList.add('active');
      document.querySelector('.camera-grid').classList.remove('open');
      showToast('已切换至机位 ' + this.textContent);
    });
  });

  // --- 直播：敬茶/送礼 ---
  document.querySelectorAll('.btn-gift').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var panel = document.querySelector('.gift-panel');
      if (panel) { panel.classList.toggle('open'); }
    });
  });
  document.querySelectorAll('.gift-item').forEach(function(item) {
    item.addEventListener('click', function() {
      document.querySelector('.gift-panel').classList.remove('open');
      showToast('已送出 ' + this.querySelector('.gift-name').textContent + '，茶香满溢');
    });
  });

  // --- 课堂：开始学习/解锁 ---
  document.querySelectorAll('.btn-start-learn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var card = this.closest('.course-card');
      if (card && card.classList.contains('course-locked')) {
        card.classList.remove('course-locked');
        var overlay = card.querySelector('.lock-overlay');
        if (overlay) overlay.remove();
        this.innerHTML = '📖 继续学习';
        showToast('课程已解锁，开始学习吧');
      } else {
        showToast('继续学习，加油！');
      }
    });
  });

  // --- 课堂：完成测验 ---
  document.querySelectorAll('.btn-quiz').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var modal = document.querySelector('.quiz-modal');
      if (modal) modal.classList.add('open');
    });
  });
  // 关闭测验弹窗
  document.querySelectorAll('.quiz-modal .modal-close').forEach(function(btn) {
    btn.addEventListener('click', function() { this.closest('.quiz-modal').classList.remove('open'); });
  });
  document.querySelectorAll('.quiz-modal').forEach(function(modal) {
    modal.addEventListener('click', function(e) { if (e.target === modal) modal.classList.remove('open'); });
  });
  // 测验答题
  document.querySelectorAll('.quiz-option').forEach(function(opt) {
    opt.addEventListener('click', function() {
      var siblings = this.parentElement.querySelectorAll('.quiz-option');
      siblings.forEach(function(s) { s.classList.remove('correct', 'wrong'); s.style.pointerEvents = 'none'; });
      if (this.dataset.correct === 'true') {
        this.classList.add('correct');
        showToast('回答正确！茶学知识+10');
      } else {
        this.classList.add('wrong');
        showToast('回答有误，正确答案已标出');
        siblings.forEach(function(s) { if (s.dataset.correct === 'true') s.classList.add('correct'); });
      }
    });
  });
  // 提交答卷
  document.querySelectorAll('.quiz-submit').forEach(function(btn) {
    btn.addEventListener('click', function() {
      this.closest('.quiz-modal').classList.remove('open');
      showToast('答卷已提交，成绩将在24小时内公布');
    });
  });

  // --- 关于：查看溯源报告 ---
  document.querySelectorAll('.btn-trace').forEach(function(btn) {
    btn.addEventListener('click', function() {
      showToast('溯源报告加载中…');
    });
  });

  // --- 关于：联系我们（邮件） ---
  document.querySelectorAll('.btn-contact').forEach(function(btn) {
    btn.addEventListener('click', function() {
      showToast('邮件客户端启动中…');
    });
  });

  // --- Ripple effect for all buttons ---
  document.querySelectorAll('.btn, .tab, .calendar-cell.available, .tool-btn, .gift-item, .chapter-btn').forEach(function(el) {
    el.addEventListener('click', function(e) {
      var rect = this.getBoundingClientRect();
      var ripple = document.createElement('span');
      var size = Math.max(rect.width, rect.height);
      ripple.style.cssText = 'position:absolute;border-radius:50%;background:rgba(219,176,125,0.3);transform:scale(0);animation:ripple 0.6s ease-out;pointer-events:none;width:' + size + 'px;height:' + size + 'px;left:' + (e.clientX - rect.left - size/2) + 'px;top:' + (e.clientY - rect.top - size/2) + 'px;';
      this.style.position = this.style.position || 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(function() { ripple.remove(); }, 600);
    });
  });

  // Add ripple keyframes
  var style = document.createElement('style');
  style.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0;}}';
  document.head.appendChild(style);

  // --- 进度条动画 ---
  var progressObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.progress-fill').forEach(function(bar) {
    progressObserver.observe(bar);
  });

})();
