/**
 * 茶韵数境 - AI茶艺助手
 * 多模态交互：情绪识别、智能推荐、声音可视化
 */

(function() {
  const trigger = document.getElementById('ai-trigger');
  const panel = document.getElementById('ai-panel');
  const messagesEl = document.getElementById('ai-messages');
  const inputEl = document.getElementById('ai-input');
  const sendBtn = document.getElementById('ai-send');

  if (!trigger || !panel) return;

  let isOpen = false;

  // 切换面板显示
  trigger.addEventListener('click', () => {
    isOpen = !isOpen;
    panel.classList.toggle('open', isOpen);
    if (isOpen) {
      inputEl.focus();
    }
  });

  // 知识库
  const teaKnowledge = {
    emotions: {
      '累': {
        tea: '大罐茶 · 熟普洱',
        reason: '熟普洱茶性温和，富含茶多酚和氨基酸，能帮助放松身心、缓解疲劳。',
        scene: '家庭客厅',
        sound: '煮水声潺潺，茶汤倒入杯中发出温润的声响',
        brewing: '95℃水温，5克茶叶，第一泡10秒出汤'
      },
      '疲劳': {
        tea: '大罐茶 · 熟普洱',
        reason: '熟普洱茶性温和，富含茶多酚和氨基酸，能帮助放松身心、缓解疲劳。',
        scene: '家庭客厅',
        sound: '煮水声潺潺，茶汤倒入杯中发出温润的声响',
        brewing: '95℃水温，5克茶叶，第一泡10秒出汤'
      },
      '困': {
        tea: '小罐茶 · 铁观音',
        reason: '铁观音香气高扬，咖啡碱含量适中，能提神醒脑而不伤胃。',
        scene: '办公室',
        sound: '清脆的注水声，茶香在空气中弥漫',
        brewing: '100℃沸水，8克茶叶，即冲即出'
      },
      '提神': {
        tea: '小罐茶 · 龙井',
        reason: '龙井茶清香持久，富含儿茶素，是提神的绝佳选择。',
        scene: '办公桌前',
        sound: '玻璃杯中的茶叶缓缓舒展，水声清脆',
        brewing: '85℃水温，3克茶叶，浸泡2分钟'
      },
      '礼': {
        tea: '小罐茶 · 金罐系列',
        reason: '金罐系列包装精美，茶品上乘，是商务送礼的首选。',
        scene: '商务会客',
        sound: '礼盒开启的轻响，罐体碰撞的清脆声',
        brewing: '根据茶品选择适宜水温'
      },
      '送': {
        tea: '小罐茶 · 金罐系列',
        reason: '金罐系列包装精美，茶品上乘，是商务送礼的首选。',
        scene: '商务会客',
        sound: '礼盒开启的轻响，罐体碰撞的清脆声',
        brewing: '根据茶品选择适宜水温'
      },
      '收藏': {
        tea: '茶饼 · 班章古树',
        reason: '班章古树茶饼原料稀缺，陈化潜力大，是收藏投资的上品。',
        scene: '茶室',
        sound: '茶刀撬饼的沙沙声，岁月沉淀的静谧',
        brewing: '100℃沸水，醒茶后品饮'
      },
      '投资': {
        tea: '茶饼 · 冰岛生饼',
        reason: '冰岛茶区产量稀少，市场需求旺盛，年均溢价率超过15%。',
        scene: '专业茶仓',
        sound: '茶饼包装的窸窣声，仓储环境的静谧',
        brewing: '建议长期存放，定期品鉴'
      },
      '减肥': {
        tea: '大罐茶 · 普洱生茶',
        reason: '普洱生茶富含茶多酚，有助于脂肪代谢和消化。',
        scene: '餐后',
        sound: '茶汤滑入杯中的清亮声响',
        brewing: '100℃沸水，5克茶叶，即冲即饮'
      },
      '养生': {
        tea: '大罐茶 · 老白茶',
        reason: '老白茶茶性温和，具有抗氧化、增强免疫力的功效。',
        scene: '午后时光',
        sound: '陶壶煮水的咕嘟声，茶香四溢',
        brewing: '煮饮法，5克茶叶煮10分钟'
      }
    },
    default: {
      tea: '小罐茶 · 大红袍',
      reason: '大红袍香气馥郁，口感醇厚，适合大多数茶友品鉴。',
      scene: '茶室',
      sound: '盖碗出汤的流畅声，岩韵悠长',
      brewing: '100℃沸水，8克茶叶，快速出汤'
    }
  };

  // 分析用户输入
  function analyzeInput(input) {
    const lower = input.toLowerCase();
    for (const [key, value] of Object.entries(teaKnowledge.emotions)) {
      if (lower.includes(key)) {
        return value;
      }
    }
    return teaKnowledge.default;
  }

  // 添加消息
  function addMessage(text, isUser) {
    const msg = document.createElement('div');
    msg.className = `ai-message ${isUser ? 'user' : 'bot'}`;
    msg.textContent = text;
    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  // 生成回复
  function generateResponse(input) {
    const recommendation = analyzeInput(input);

    let response = `根据您的心情，我为您推荐：${recommendation.tea}\n\n`;
    response += `${recommendation.reason}\n\n`;
    response += `推荐场景：${recommendation.scene}\n`;
    response += `冲泡建议：${recommendation.brewing}\n\n`;
    response += `此刻耳畔：${recommendation.sound}`;

    return response;
  }

  // 发送消息
  function sendMessage() {
    const text = inputEl.value.trim();
    if (!text) return;

    addMessage(text, true);
    inputEl.value = '';

    // 模拟AI思考
    setTimeout(() => {
      const response = generateResponse(text);
      addMessage(response, false);

      // 触发声音可视化效果
      triggerSoundVisualization();
    }, 800);
  }

  // 声音可视化效果
  function triggerSoundVisualization() {
    // 在页面上创建声波律动效果
    const dashboard = document.getElementById('dashboard');
    if (!dashboard) return;

    const wave = document.createElement('div');
    wave.style.cssText = `
      position: fixed;
      bottom: 100px;
      right: 400px;
      width: 200px;
      height: 60px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 4px;
      z-index: 999;
      pointer-events: none;
    `;

    for (let i = 0; i < 12; i++) {
      const bar = document.createElement('div');
      bar.style.cssText = `
        width: 8px;
        background: linear-gradient(to top, #A7C957, #2E5A88);
        border-radius: 4px;
        animation: soundWave 0.5s ease-in-out infinite alternate;
        animation-delay: ${i * 0.05}s;
      `;
      wave.appendChild(bar);
    }

    // 添加动画样式
    if (!document.getElementById('sound-wave-style')) {
      const style = document.createElement('style');
      style.id = 'sound-wave-style';
      style.textContent = `
        @keyframes soundWave {
          0% { height: 10px; opacity: 0.5; }
          100% { height: 50px; opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(wave);

    // 3秒后移除
    setTimeout(() => {
      wave.remove();
    }, 3000);
  }

  // 事件监听
  sendBtn.addEventListener('click', sendMessage);
  inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  // 快捷推荐按钮
  const quickReplies = ['今天很累', '想提神', '要送礼', '收藏投资'];
  const quickReplyContainer = document.createElement('div');
  quickReplyContainer.style.cssText = `
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 8px;
  `;

  quickReplies.forEach(reply => {
    const btn = document.createElement('button');
    btn.textContent = reply;
    btn.style.cssText = `
      padding: 4px 12px;
      background: rgba(167, 201, 87, 0.1);
      border: 1px solid rgba(167, 201, 87, 0.3);
      border-radius: 12px;
      color: #A7C957;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.3s;
    `;
    btn.addEventListener('mouseenter', () => {
      btn.style.background = 'rgba(167, 201, 87, 0.2)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.background = 'rgba(167, 201, 87, 0.1)';
    });
    btn.addEventListener('click', () => {
      inputEl.value = reply;
      sendMessage();
    });
    quickReplyContainer.appendChild(btn);
  });

  // 插入到输入框上方
  const inputArea = document.querySelector('.ai-input-area');
  if (inputArea) {
    inputArea.parentNode.insertBefore(quickReplyContainer, inputArea);
  }

})();
