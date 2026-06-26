/**
 * 茶韵数境 - 全国经销数据3D地图可视化
 * 使用 Canvas 2D 实现中国地图轮廓 + 数据光柱/脉络/涟漪效果
 */

(function() {
  const container = document.getElementById('map-container');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width, height;
  let time = 0;

  // 中国省份简化轮廓数据（中心点坐标，相对0-1范围）
  const provinces = [
    { name: '北京', x: 0.72, y: 0.28, sales: 3156, type: 'xiaoguan', trend: 23 },
    { name: '天津', x: 0.73, y: 0.30, sales: 890, type: 'xiaoguan', trend: 15 },
    { name: '河北', x: 0.70, y: 0.32, sales: 1230, type: 'daguan', trend: 18 },
    { name: '山西', x: 0.66, y: 0.34, sales: 780, type: 'teabing', trend: 12 },
    { name: '内蒙古', x: 0.62, y: 0.22, sales: 560, type: 'daguan', trend: 8 },
    { name: '辽宁', x: 0.78, y: 0.22, sales: 980, type: 'daguan', trend: 14 },
    { name: '吉林', x: 0.80, y: 0.18, sales: 420, type: 'daguan', trend: 6 },
    { name: '黑龙江', x: 0.82, y: 0.12, sales: 380, type: 'daguan', trend: 5 },
    { name: '上海', x: 0.78, y: 0.42, sales: 2894, type: 'xiaoguan', trend: 28 },
    { name: '江苏', x: 0.76, y: 0.40, sales: 2123, type: 'xiaoguan', trend: 22 },
    { name: '浙江', x: 0.75, y: 0.46, sales: 2567, type: 'xiaoguan', trend: 25 },
    { name: '安徽', x: 0.72, y: 0.44, sales: 1100, type: 'teabing', trend: 16 },
    { name: '福建', x: 0.74, y: 0.52, sales: 1980, type: 'teabing', trend: 30 },
    { name: '江西', x: 0.70, y: 0.50, sales: 890, type: 'teabing', trend: 14 },
    { name: '山东', x: 0.74, y: 0.36, sales: 1650, type: 'daguan', trend: 19 },
    { name: '河南', x: 0.68, y: 0.40, sales: 1340, type: 'daguan', trend: 17 },
    { name: '湖北', x: 0.66, y: 0.46, sales: 1200, type: 'teabing', trend: 15 },
    { name: '湖南', x: 0.65, y: 0.52, sales: 1450, type: 'teabing', trend: 20 },
    { name: '广东', x: 0.68, y: 0.60, sales: 4280, type: 'teabing', trend: 35 },
    { name: '广西', x: 0.62, y: 0.58, sales: 760, type: 'teabing', trend: 11 },
    { name: '海南', x: 0.65, y: 0.70, sales: 340, type: 'xiaoguan', trend: 9 },
    { name: '重庆', x: 0.58, y: 0.48, sales: 980, type: 'daguan', trend: 16 },
    { name: '四川', x: 0.52, y: 0.46, sales: 1560, type: 'daguan', trend: 21 },
    { name: '贵州', x: 0.55, y: 0.52, sales: 670, type: 'teabing', trend: 13 },
    { name: '云南', x: 0.45, y: 0.58, sales: 1890, type: 'teabing', trend: 26 },
    { name: '西藏', x: 0.25, y: 0.50, sales: 120, type: 'teabing', trend: 3 },
    { name: '陕西', x: 0.58, y: 0.38, sales: 890, type: 'teabing', trend: 14 },
    { name: '甘肃', x: 0.48, y: 0.32, sales: 340, type: 'daguan', trend: 7 },
    { name: '青海', x: 0.38, y: 0.34, sales: 150, type: 'daguan', trend: 4 },
    { name: '宁夏', x: 0.52, y: 0.30, sales: 210, type: 'daguan', trend: 6 },
    { name: '新疆', x: 0.25, y: 0.22, sales: 280, type: 'daguan', trend: 5 },
    { name: '台湾', x: 0.80, y: 0.56, sales: 560, type: 'teabing', trend: 10 }
  ];

  // 茶产区连接线
  const teaRoutes = [
    { from: '云南', to: '广东', strength: 0.9 },
    { from: '福建', to: '广东', strength: 0.8 },
    { from: '云南', to: '北京', strength: 0.6 },
    { from: '福建', to: '上海', strength: 0.7 },
    { from: '浙江', to: '北京', strength: 0.5 },
    { from: '云南', to: '东莞', strength: 0.95 },
    { from: '福建', to: '东莞', strength: 0.85 }
  ];

  const colors = {
    xiaoguan: '#A7C957',
    teabing: '#8B6914',
    daguan: '#E67E22'
  };

  function resize() {
    width = canvas.width = container.offsetWidth;
    height = canvas.height = container.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // 绘制中国地图轮廓（简化版）
  function drawChinaOutline() {
    ctx.strokeStyle = 'rgba(167, 201, 87, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();

    // 简化的中国轮廓路径
    const outline = [
      [0.18, 0.55], [0.20, 0.45], [0.25, 0.35], [0.30, 0.25],
      [0.38, 0.18], [0.48, 0.15], [0.58, 0.12], [0.68, 0.10],
      [0.78, 0.08], [0.85, 0.10], [0.88, 0.15], [0.86, 0.22],
      [0.82, 0.28], [0.80, 0.35], [0.82, 0.42], [0.80, 0.50],
      [0.78, 0.55], [0.75, 0.58], [0.72, 0.62], [0.68, 0.68],
      [0.65, 0.72], [0.62, 0.68], [0.58, 0.62], [0.55, 0.58],
      [0.52, 0.55], [0.48, 0.58], [0.45, 0.62], [0.42, 0.58],
      [0.38, 0.55], [0.35, 0.52], [0.32, 0.55], [0.28, 0.58],
      [0.25, 0.55], [0.22, 0.58], [0.20, 0.60], [0.18, 0.55]
    ];

    outline.forEach((point, i) => {
      const x = point[0] * width;
      const y = point[1] * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.stroke();

    // 填充微弱背景
    ctx.fillStyle = 'rgba(167, 201, 87, 0.02)';
    ctx.fill();
  }

  // 绘制省份点
  function drawProvinces() {
    provinces.forEach(prov => {
      const x = prov.x * width;
      const y = prov.y * height;
      const color = colors[prov.type];

      // 光柱/光点效果
      const pulseSize = 3 + Math.sin(time * 2 + prov.sales * 0.001) * 2;
      const alpha = 0.4 + Math.sin(time * 1.5 + prov.sales * 0.001) * 0.3;

      // 外发光
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, pulseSize * 4);
      gradient.addColorStop(0, color + Math.floor(alpha * 255).toString(16).padStart(2, '0'));
      gradient.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, pulseSize * 4, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // 核心点
      ctx.beginPath();
      ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // 如果是大罐茶，绘制涟漪效果
      if (prov.type === 'daguan') {
        const rippleRadius = 10 + Math.sin(time * 3 + prov.x * 10) * 8;
        ctx.beginPath();
        ctx.arc(x, y, rippleRadius, 0, Math.PI * 2);
        ctx.strokeStyle = color + '40';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 如果是茶饼，绘制脉络连接
      if (prov.type === 'teabing' && (prov.name === '云南' || prov.name === '福建')) {
        teaRoutes.forEach(route => {
          if (route.from === prov.name) {
            const toProv = provinces.find(p => p.name === route.to || (route.to === '东莞' && p.name === '广东'));
            if (toProv) {
              const tx = toProv.x * width;
              const ty = toProv.y * height;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(tx, ty);
              ctx.strokeStyle = `rgba(139, 105, 20, ${route.strength * 0.3})`;
              ctx.lineWidth = route.strength * 2;
              ctx.stroke();
            }
          }
        });
      }

      // 省份名称
      ctx.font = '11px sans-serif';
      ctx.fillStyle = 'rgba(200, 200, 200, 0.6)';
      ctx.textAlign = 'center';
      ctx.fillText(prov.name, x, y + pulseSize + 14);
    });
  }

  // 绘制数据流光效果
  function drawDataFlow() {
    provinces.forEach(prov => {
      if (prov.sales > 2000) {
        const x = prov.x * width;
        const y = prov.y * height;
        const color = colors[prov.type];

        // 向上流动的数据粒子
        const flowY = y - 20 - (time * 30 + prov.sales) % 60;
        const flowAlpha = 1 - ((time * 30 + prov.sales) % 60) / 60;

        ctx.beginPath();
        ctx.arc(x, flowY, 2, 0, Math.PI * 2);
        ctx.fillStyle = color + Math.floor(flowAlpha * 255).toString(16).padStart(2, '0');
        ctx.fill();
      }
    });
  }

  // 动画循环
  function animate() {
    ctx.clearRect(0, 0, width, height);
    time += 0.016;

    // 绘制网格背景
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 0.5;
    const gridSize = 40;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    drawChinaOutline();
    drawProvinces();
    drawDataFlow();

    requestAnimationFrame(animate);
  }
  animate();

  // 省份点击交互
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    provinces.forEach(prov => {
      const px = prov.x * width;
      const py = prov.y * height;
      const dist = Math.sqrt((clickX - px) ** 2 + (clickY - py) ** 2);

      if (dist < 30) {
        showProvinceDetail(prov);
      }
    });
  });

  // 显示省份详情
  function showProvinceDetail(prov) {
    const detailPanel = document.querySelector('.map-province-detail');
    if (!detailPanel) return;

    const topProducts = [
      { name: prov.type === 'xiaoguan' ? '金罐龙井' : prov.type === 'teabing' ? '班章古树饼' : '家庭装普洱', sales: Math.floor(prov.sales * 0.35) },
      { name: prov.type === 'xiaoguan' ? '银罐铁观音' : prov.type === 'teabing' ? '冰岛生饼' : '大罐红茶', sales: Math.floor(prov.sales * 0.28) },
      { name: prov.type === 'xiaoguan' ? '黑罐大红袍' : prov.type === 'teabing' ? '易武熟饼' : '绿茶家庭装', sales: Math.floor(prov.sales * 0.20) }
    ];

    detailPanel.innerHTML = `
      <h4>${prov.name} · 茶生活报告</h4>
      <div class="province-stat">
        <span class="name">总销售额</span>
        <span class="value">¥${prov.sales}万</span>
      </div>
      <div class="province-stat">
        <span class="name">同比增长</span>
        <span class="value" style="color:#4CAF50;">+${prov.trend}%</span>
      </div>
      <div class="province-stat">
        <span class="name">主销品类</span>
        <span class="value">${prov.type === 'xiaoguan' ? '小罐茶' : prov.type === 'teabing' ? '茶饼' : '大罐茶'}</span>
      </div>
      <div style="margin-top:1rem;font-size:0.8rem;color:#A0A0A0;">热销 TOP3</div>
      ${topProducts.map((p, i) => `
        <div class="province-stat">
          <span class="name">${i + 1}. ${p.name}</span>
          <span class="value">¥${p.sales}万</span>
        </div>
      `).join('')}
    `;
  }

  // 鼠标悬停效果
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let hovered = false;
    provinces.forEach(prov => {
      const px = prov.x * width;
      const py = prov.y * height;
      const dist = Math.sqrt((mouseX - px) ** 2 + (mouseY - py) ** 2);

      if (dist < 20) {
        hovered = true;
        canvas.style.cursor = 'pointer';
        // 显示tooltip
        showTooltip(e.clientX, e.clientY, prov);
      }
    });

    if (!hovered) {
      canvas.style.cursor = 'default';
      hideTooltip();
    }
  });

  let tooltipEl = null;
  function showTooltip(x, y, prov) {
    if (!tooltipEl) {
      tooltipEl = document.createElement('div');
      tooltipEl.style.cssText = `
        position: fixed;
        background: rgba(36,36,36,0.9);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(167,201,87,0.3);
        border-radius: 8px;
        padding: 12px 16px;
        color: #E8E8E8;
        font-size: 13px;
        pointer-events: none;
        z-index: 100;
        box-shadow: 0 4px 20px rgba(0,0,0,0.5);
      `;
      document.body.appendChild(tooltipEl);
    }
    tooltipEl.style.display = 'block';
    tooltipEl.style.left = x + 15 + 'px';
    tooltipEl.style.top = y - 10 + 'px';
    tooltipEl.innerHTML = `
      <div style="font-weight:700;color:#A7C957;margin-bottom:4px;">${prov.name}</div>
      <div>销售额: ¥${prov.sales}万</div>
      <div>同比: <span style="color:#4CAF50;">+${prov.trend}%</span></div>
      <div>主销: ${prov.type === 'xiaoguan' ? '小罐茶' : prov.type === 'teabing' ? '茶饼' : '大罐茶'}</div>
    `;
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.style.display = 'none';
  }

})();
