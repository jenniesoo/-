/**
 * 茶韵数境 - 粒子流体可视化系统
 * 使用 Canvas 2D 实现高性能粒子效果
 * 支持三种形态：小罐茶(圆柱阵列)、茶饼(圆盘聚合)、大罐茶(波浪扩散)
 */

(function() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: -1000, y: -1000, active: false };
  let currentMode = 'xiaoguan';
  let targetMode = 'xiaoguan';
  let morphProgress = 0;
  let time = 0;

  // 配置参数
  const CONFIG = {
    particleCount: 1200,
    connectionDistance: 80,
    mouseRepelRadius: 150,
    mouseRepelForce: 3,
    morphSpeed: 0.02,
    colors: {
      xiaoguan: { r: 167, g: 201, b: 87 },   // 松花绿
      teabing: { r: 139, g: 105, b: 20 },     // 深褐色
      daguan: { r: 230, g: 126, b: 34 }       // 暖橙色
    }
  };

  // 调整画布大小
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // 粒子类
  class Particle {
    constructor(index) {
      this.index = index;
      this.reset();
    }

    reset() {
      // 随机初始位置
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.z = Math.random() * 2 - 1;
      this.size = Math.random() * 2 + 1;
      this.baseSize = this.size;
      this.vx = 0;
      this.vy = 0;
      this.vz = 0;
      this.opacity = Math.random() * 0.5 + 0.3;
      this.phase = Math.random() * Math.PI * 2;
      this.speed = Math.random() * 0.5 + 0.2;

      // 计算三种形态的目标位置
      this.calculateTargets();
    }

    calculateTargets() {
      const cx = width / 2;
      const cy = height / 2;
      const i = this.index;
      const total = CONFIG.particleCount;

      // 小罐茶形态：多个圆柱体阵列
      const cylinderCount = 7;
      const perCylinder = Math.floor(total / cylinderCount);
      const cylIdx = Math.floor(i / perCylinder);
      const localIdx = i % perCylinder;
      const angle = (localIdx / perCylinder) * Math.PI * 2;
      const radius = 30 + Math.random() * 20;
      const height_pos = (localIdx / perCylinder) * 120 - 60;
      const cylX = cx + (cylIdx - 3) * 100 + Math.cos(angle) * radius;
      const cylY = cy + height_pos + Math.sin(angle) * radius * 0.3;
      this.targetXiaoguan = { x: cylX, y: cylY, z: Math.sin(angle) * 30 };

      // 茶饼形态：扁平圆盘
      const diskAngle = (i / total) * Math.PI * 2 * 8;
      const diskRadius = Math.sqrt(i / total) * 200;
      this.targetTeabing = {
        x: cx + Math.cos(diskAngle) * diskRadius,
        y: cy + Math.sin(diskAngle) * diskRadius * 0.3,
        z: (Math.random() - 0.5) * 10
      };

      // 大罐茶形态：波浪面
      const waveX = (i / total) * width * 0.8 + width * 0.1;
      const waveY = cy + Math.sin(i * 0.05) * 80 + Math.cos(i * 0.03) * 40;
      this.targetDaguan = {
        x: waveX,
        y: waveY,
        z: Math.sin(i * 0.1) * 50
      };
    }

    update() {
      const cx = width / 2;
      const cy = height / 2;

      // 根据当前模式选择目标位置
      let target;
      if (currentMode === 'xiaoguan') {
        target = this.targetXiaoguan;
      } else if (currentMode === 'teabing') {
        target = this.targetTeabing;
      } else {
        target = this.targetDaguan;
      }

      // 添加时间扰动
      const noiseX = Math.sin(time * this.speed + this.phase) * 15;
      const noiseY = Math.cos(time * this.speed * 0.7 + this.phase) * 15;
      const noiseZ = Math.sin(time * this.speed * 0.5 + this.phase) * 20;

      const tx = target.x + noiseX;
      const ty = target.y + noiseY;
      const tz = target.z + noiseZ;

      // 向目标位置移动
      this.vx += (tx - this.x) * 0.02;
      this.vy += (ty - this.y) * 0.02;
      this.vz += (tz - this.z) * 0.02;

      // 鼠标排斥效果
      if (mouse.active) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.mouseRepelRadius && dist > 0) {
          const force = (CONFIG.mouseRepelRadius - dist) / CONFIG.mouseRepelRadius;
          this.vx += (dx / dist) * force * CONFIG.mouseRepelForce;
          this.vy += (dy / dist) * force * CONFIG.mouseRepelForce;
        }
      }

      // 应用速度衰减
      this.vx *= 0.92;
      this.vy *= 0.92;
      this.vz *= 0.92;

      // 更新位置
      this.x += this.vx;
      this.y += this.vy;
      this.z += this.vz;

      // 根据Z轴调整大小和透明度（伪3D效果）
      const scale = 1 + this.z / 100;
      this.size = this.baseSize * scale;
      this.currentOpacity = this.opacity * (0.5 + scale * 0.5);
    }

    draw() {
      const color = CONFIG.colors[currentMode];
      const r = color.r;
      const g = color.g;
      const b = color.b;

      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.5, this.size), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.currentOpacity})`;
      ctx.fill();

      // 发光效果
      if (this.size > 1.5) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.currentOpacity * 0.15})`;
        ctx.fill();
      }
    }
  }

  // 初始化粒子
  function initParticles() {
    particles = [];
    for (let i = 0; i < CONFIG.particleCount; i++) {
      particles.push(new Particle(i));
    }
  }
  initParticles();

  // 绘制连线
  function drawConnections() {
    const color = CONFIG.colors[currentMode];
    for (let i = 0; i < particles.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < particles.length && connections < 3; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.connectionDistance) {
          const opacity = (1 - dist / CONFIG.connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          connections++;
        }
      }
    }
  }

  // 动画循环
  function animate() {
    ctx.clearRect(0, 0, width, height);
    time += 0.01;

    // 绘制连线
    drawConnections();

    // 更新和绘制粒子
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // 绘制鼠标区域热力值
    if (mouse.active) {
      const gradient = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, CONFIG.mouseRepelRadius
      );
      const color = CONFIG.colors[currentMode];
      gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0.1)`);
      gradient.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, CONFIG.mouseRepelRadius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // 显示热力值
      const heatValue = Math.floor(Math.random() * 500 + 800);
      ctx.font = '12px sans-serif';
      ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, 0.8)`;
      ctx.fillText(`实时销量: ${heatValue} 件/小时`, mouse.x + 20, mouse.y - 20);
    }

    requestAnimationFrame(animate);
  }
  animate();

  // 鼠标事件
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  canvas.addEventListener('click', () => {
    // 点击时粒子爆炸效果
    particles.forEach(p => {
      const angle = Math.random() * Math.PI * 2;
      const force = Math.random() * 10 + 5;
      p.vx += Math.cos(angle) * force;
      p.vy += Math.sin(angle) * force;
    });
  });

  // 模式切换接口
  window.particleSystem = {
    setMode: function(mode) {
      if (mode === currentMode) return;
      currentMode = mode;
      // 重新计算目标位置
      particles.forEach(p => p.calculateTargets());
    },
    getMode: function() {
      return currentMode;
    }
  };

})();
