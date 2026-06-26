/* ============================================================
   一叶知秋 · 数智茶乡 — 中国茶产业大数据可视化平台
   main.js — 全部交互逻辑
   ============================================================ */

// ─── 数据层 ───────────────────────────────────────────────
const DEFAULT_PROVINCE_DATA = {
  '福建': { name:'福建', production:48.2, value:680, heat:97, area:35.5, enterprises:186,
    springIdx:96, summerIdx:82, autumnIdx:88, winterIdx:75,
    teas:[
      {name:'武夷岩茶',type:'乌龙茶',desc:'岩骨花香，大红袍、肉桂、水仙名扬天下',color:'#E8B960'},
      {name:'安溪铁观音',type:'乌龙茶',desc:'清香型与浓香型并驾齐驱',color:'#76C893'},
      {name:'福鼎白茶',type:'白茶',desc:'白毫银针、白牡丹，一年茶三年药',color:'#D4AF37'},
      {name:'正山小种',type:'红茶',desc:'世界红茶鼻祖，金骏眉产区',color:'#E85D5D'}
    ],
    radar:[95,92,88,96,90,85],
    seasons:{spring:{activity:'采制春茶',desc:'武夷山、福鼎、安溪春茶全面开采',highlight:true},summer:{activity:'茶园避暑',desc:'茶山云雾缭绕，避暑品茗好时节'},autumn:{activity:'秋茶品鉴',desc:'秋香铁观音上市，岩茶焙火季'},winter:{activity:'围炉煮茶',desc:'正山小种暖冬，围炉话茶事'}}
  },
  '云南': { name:'云南', production:42.5, value:520, heat:95, area:62.0, enterprises:142,
    springIdx:92, summerIdx:78, autumnIdx:85, winterIdx:80,
    teas:[
      {name:'普洱茶',type:'黑茶',desc:'古树茶、台地茶，越陈越香',color:'#8B6914'},
      {name:'滇红',type:'红茶',desc:'凤庆滇红，金芽显露，蜜香浓郁',color:'#E85D5D'},
      {name:'滇绿',type:'绿茶',desc:'大叶种绿茶，滋味浓厚',color:'#76C893'}
    ],
    radar:[90,78,95,88,82,92],
    seasons:{spring:{activity:'古树春采',desc:'冰岛、班章、易武古茶园开采',highlight:true},summer:{activity:'茶山探秘',desc:'茶马古道徒步，体验茶山风情'},autumn:{activity:'秋茶收藏',desc:'谷花茶上市，收藏好时节'},winter:{activity:'暖冬茶会',desc:'普洱暖胃，茶会雅集'}}
  },
  '浙江': { name:'浙江', production:20.8, value:420, heat:93, area:20.3, enterprises:98,
    springIdx:98, summerIdx:70, autumnIdx:72, winterIdx:65,
    teas:[
      {name:'西湖龙井',type:'绿茶',desc:'十大名茶之首，色绿香郁味甘形美',color:'#76C893'},
      {name:'安吉白茶',type:'绿茶',desc:'虽名白茶实为绿茶，鲜爽甘甜',color:'#D4AF37'},
      {name:'径山茶',type:'绿茶',desc:'日本茶道之源，禅茶一味',color:'#76C893'}
    ],
    radar:[75,95,82,90,88,78],
    seasons:{spring:{activity:'明前龙井',desc:'西湖龙井明前茶开采，一叶难求',highlight:true},summer:{activity:'茶馆消夏',desc:'龙井村品茶消暑，体验茶农生活'},autumn:{activity:'桂花龙井',desc:'桂花与龙井的秋日邂逅'},winter:{activity:'围炉茶叙',desc:'杭城茶馆围炉煮茶，赏西湖冬景'}}
  },
  '安徽': { name:'安徽', production:15.6, value:310, heat:88, area:18.2, enterprises:76,
    springIdx:90, summerIdx:68, autumnIdx:78, winterIdx:70,
    teas:[
      {name:'黄山毛峰',type:'绿茶',desc:'高山云雾出好茶，兰花香馥郁',color:'#76C893'},
      {name:'祁门红茶',type:'红茶',desc:'世界三大高香红茶之一，祁门香',color:'#E85D5D'},
      {name:'六安瓜片',type:'绿茶',desc:'无梗无芽，形如瓜子，浓而不苦',color:'#76C893'}
    ],
    radar:[72,85,78,85,82,80],
    seasons:{spring:{activity:'高山采茶',desc:'黄山毛峰春茶采摘，云雾茶园'},summer:{activity:'祁红探源',desc:'祁门红茶非遗体验之旅'},autumn:{activity:'秋品瓜片',desc:'六安瓜片秋茶品鉴会'},winter:{activity:'徽州茶宴',desc:'徽派建筑中围炉品茶'}}
  },
  '四川': { name:'四川', production:18.3, value:280, heat:86, area:32.5, enterprises:65,
    springIdx:85, summerIdx:88, autumnIdx:75, winterIdx:72,
    teas:[
      {name:'蒙顶甘露',type:'绿茶',desc:'扬子江心水，蒙山顶上茶',color:'#76C893'},
      {name:'竹叶青',type:'绿茶',desc:'峨眉山绿茶，形如竹叶',color:'#76C893'},
      {name:'雅安藏茶',type:'黑茶',desc:'千年藏茶，茶马古道纽带',color:'#8B6914'}
    ],
    radar:[78,72,85,80,75,88],
    seasons:{spring:{activity:'蒙顶春采',desc:'蒙顶山春茶开采仪式'},summer:{activity:'峨眉避暑',desc:'峨眉山茶区避暑纳凉'},autumn:{activity:'藏茶品鉴',desc:'雅安藏茶文化体验'},winter:{activity:'围炉藏茶',desc:'成都茶馆围炉煮藏茶'}}
  },
  '广东': { name:'广东', production:12.8, value:260, heat:84, area:8.5, enterprises:58,
    springIdx:78, summerIdx:72, autumnIdx:92, winterIdx:68,
    teas:[
      {name:'凤凰单丛',type:'乌龙茶',desc:'鸭屎香、蜜兰香，一丛一味',color:'#E8B960'},
      {name:'英德红茶',type:'红茶',desc:'金毫茶、英红九号，出口名茶',color:'#E85D5D'}
    ],
    radar:[68,80,75,82,78,72],
    seasons:{spring:{activity:'单丛春采',desc:'凤凰山单丛春茶采摘'},summer:{activity:'潮州工夫茶',desc:'体验潮州工夫茶道'},autumn:{activity:'秋香单丛',desc:'秋季单丛品鉴季'},winter:{activity:'粤式早茶',desc:'早茶与工夫茶的冬日温暖'}}
  },
  '湖北': { name:'湖北', production:11.2, value:180, heat:75, area:22.0, enterprises:42,
    springIdx:82, summerIdx:75, autumnIdx:70, winterIdx:62,
    teas:[
      {name:'恩施玉露',type:'绿茶',desc:'蒸青绿茶，传承唐代制茶工艺',color:'#76C893'},
      {name:'赤壁青砖',type:'黑茶',desc:'中俄万里茶道起点',color:'#8B6914'}
    ],
    radar:[65,68,72,70,65,78],
    seasons:{spring:{activity:'恩施春茶',desc:'恩施玉露春茶开采'},summer:{activity:'茶旅融合',desc:'赤壁古战场+茶文化游'},autumn:{activity:'青砖收藏',desc:'赤壁青砖秋茶上市'},winter:{activity:'暖冬玉露',desc:'恩施玉露暖冬品鉴'}}
  },
  '湖南': { name:'湖南', production:10.5, value:160, heat:72, area:15.8, enterprises:38,
    springIdx:80, summerIdx:70, autumnIdx:78, winterIdx:72,
    teas:[
      {name:'安化黑茶',type:'黑茶',desc:'千两茶、茯砖茶，边销重镇',color:'#8B6914'},
      {name:'君山银针',type:'黄茶',desc:'黄茶之冠，金镶玉色',color:'#D4AF37'}
    ],
    radar:[62,65,70,68,60,75],
    seasons:{spring:{activity:'银针采摘',desc:'洞庭湖畔君山银针春采'},summer:{activity:'安化茶旅',desc:'安化茶马古道探秘'},autumn:{activity:'黑茶品鉴',desc:'安化黑茶金秋品鉴'},winter:{activity:'茯砖暖冬',desc:'茯砖茶暖冬茶会'}}
  },
  '贵州': { name:'贵州', production:14.2, value:220, heat:80, area:28.0, enterprises:52,
    springIdx:88, summerIdx:85, autumnIdx:72, winterIdx:65,
    teas:[
      {name:'都匀毛尖',type:'绿茶',desc:'中国十大名茶之一，鱼钩状卷曲',color:'#76C893'},
      {name:'湄潭翠芽',type:'绿茶',desc:'贵州绿茶新秀，鲜爽回甘',color:'#76C893'}
    ],
    radar:[70,75,78,72,68,82],
    seasons:{spring:{activity:'毛尖春采',desc:'都匀毛尖明前茶开采'},summer:{activity:'茶海避暑',desc:'湄潭茶海避暑体验'},autumn:{activity:'秋茶品鉴',desc:'贵州秋茶品鉴活动'},winter:{activity:'围炉暖茶',desc:'贵州围炉煮茶体验'}}
  },
  '河南': { name:'河南', production:6.8, value:120, heat:68, area:10.2, enterprises:28,
    springIdx:86, summerIdx:65, autumnIdx:62, winterIdx:58,
    teas:[
      {name:'信阳毛尖',type:'绿茶',desc:'北纬32度产茶带，浓香型绿茶代表',color:'#76C893'}
    ],
    radar:[55,60,62,65,58,65],
    seasons:{spring:{activity:'信阳春茶',desc:'信阳毛尖春茶全面开采'},summer:{activity:'茶乡避暑',desc:'信阳茶山避暑纳凉'},autumn:{activity:'秋茶品鉴',desc:'信阳秋茶品鉴活动'},winter:{activity:'暖冬茶叙',desc:'信阳围炉煮茶暖冬'}}
  },
  '江西': { name:'江西', production:8.5, value:150, heat:74, area:12.5, enterprises:35,
    springIdx:84, summerIdx:78, autumnIdx:70, winterIdx:65,
    teas:[
      {name:'庐山云雾',type:'绿茶',desc:'匡庐奇秀甲天下，云雾茶飘香',color:'#76C893'},
      {name:'宁红茶',type:'红茶',desc:'宁红工夫，历史上曾为贡茶',color:'#E85D5D'}
    ],
    radar:[58,62,65,70,62,70],
    seasons:{spring:{activity:'云雾春采',desc:'庐山云雾茶春茶采摘'},summer:{activity:'庐山茶旅',desc:'庐山风景区茶文化游'},autumn:{activity:'宁红品鉴',desc:'宁红茶秋季品鉴会'},winter:{activity:'围炉云雾',desc:'庐山围炉煮云雾茶'}}
  },
  '广西': { name:'广西', production:9.2, value:130, heat:70, area:14.0, enterprises:30,
    springIdx:75, summerIdx:72, autumnIdx:68, winterIdx:78,
    teas:[
      {name:'六堡茶',type:'黑茶',desc:'红、浓、陈、醇，侨销东南亚',color:'#8B6914'}
    ],
    radar:[56,58,68,62,55,72],
    seasons:{spring:{activity:'六堡春采',desc:'六堡茶春茶采摘'},summer:{activity:'茶乡探秘',desc:'苍梧六堡茶乡体验'},autumn:{activity:'六堡品鉴',desc:'六堡茶陈化品鉴'},winter:{activity:'暖冬六堡',desc:'六堡茶暖冬茶会'}}
  },
  '江苏': { name:'江苏', production:3.5, value:110, heat:82, area:4.2, enterprises:25,
    springIdx:95, summerIdx:68, autumnIdx:65, winterIdx:60,
    teas:[
      {name:'碧螺春',type:'绿茶',desc:'洞庭碧螺春，果香花味',color:'#76C893'},
      {name:'南京雨花茶',type:'绿茶',desc:'形如松针，翠绿挺拔',color:'#76C893'}
    ],
    radar:[45,78,55,80,75,60],
    seasons:{spring:{activity:'碧螺春采',desc:'洞庭碧螺春明前茶开采',highlight:true},summer:{activity:'太湖茶旅',desc:'太湖之滨茶文化体验'},autumn:{activity:'雨花品鉴',desc:'南京雨花茶品鉴活动'},winter:{activity:'江南围炉',desc:'苏州园林围炉品茶'}}
  },
  '山东': { name:'山东', production:3.2, value:85, heat:62, area:5.8, enterprises:18,
    springIdx:80, summerIdx:72, autumnIdx:65, winterIdx:58,
    teas:[
      {name:'日照绿茶',type:'绿茶',desc:'北方绿茶代表，叶片厚实',color:'#76C893'}
    ],
    radar:[42,55,50,58,52,55],
    seasons:{spring:{activity:'日照春采',desc:'日照绿茶春茶开采'},summer:{activity:'海滨茶旅',desc:'日照海滨茶园体验'},autumn:{activity:'秋茶品鉴',desc:'北方秋茶品鉴活动'},winter:{activity:'暖冬绿茶',desc:'日照绿茶暖冬品鉴'}}
  },
  '台湾': { name:'台湾', production:2.8, value:150, heat:88, area:2.5, enterprises:32,
    springIdx:92, summerIdx:82, autumnIdx:88, winterIdx:72,
    teas:[
      {name:'冻顶乌龙',type:'乌龙茶',desc:'台湾茶代表，喉韵悠长',color:'#E8B960'},
      {name:'阿里山高山茶',type:'乌龙茶',desc:'高山云雾，清甜回甘',color:'#E8B960'},
      {name:'日月潭红茶',type:'红茶',desc:'台茶18号，蜜香红茶',color:'#E85D5D'}
    ],
    radar:[40,82,48,85,80,65],
    seasons:{spring:{activity:'高山春采',desc:'阿里山高山茶春采',highlight:true},summer:{activity:'茶山避暑',desc:'梨山茶区避暑体验'},autumn:{activity:'秋茶采收',desc:'冻顶乌龙秋茶采收'},winter:{activity:'围炉乌龙',desc:'台湾茶艺馆围炉品茶'}}
  }
};
let PROVINCE_DATA = DEFAULT_PROVINCE_DATA;
let appDataService = null;

// 维度数据映射
const DIMENSION_MAP = {
  production: { key:'production', label:'产量（万吨）', unit:'万吨', format: v => v.toFixed(1) },
  value:      { key:'value',      label:'产值（亿元）', unit:'亿元', format: v => v.toFixed(0) },
  heat:       { key:'heat',        label:'热度指数',     unit:'',     format: v => v.toFixed(0) }
};

// 季节配置 — 每个季节有对应的指数字段名和统计维度
const SEASON_CONFIG = {
  spring: { label:'春 · 采茶', color:'#76C893', bgGrad:['#0A1410','#0F2A1A'], accentColor:'#76C893', idxKey:'springIdx', idxLabel:'春茶指数' },
  summer: { label:'夏 · 避暑', color:'#4ECDC4', bgGrad:['#0A1410','#0F1F2A'], accentColor:'#4ECDC4', idxKey:'summerIdx', idxLabel:'夏茶指数' },
  autumn: { label:'秋 · 品茗', color:'#E8B960', bgGrad:['#0A1410','#1F1A0F'], accentColor:'#E8B960', idxKey:'autumnIdx', idxLabel:'秋茶指数' },
  winter: { label:'冬 · 围炉', color:'#E85D5D', bgGrad:['#0A1410','#1F0F0F'], accentColor:'#E85D5D', idxKey:'winterIdx', idxLabel:'冬茶指数' }
};

// 茶类筛选映射
const TEA_TYPE_MAP = {
  all:    null,
  green:  '绿茶',
  red:    '红茶',
  oolong: '乌龙茶',
  dark:   '黑茶',
  white:  '白茶',
  yellow: '黄茶'
};

const TEA_TYPE_CHART_DATA = [
  { value: 48.2, name: '绿茶', itemStyle: { color: '#76C893' } },
  { value: 22.5, name: '红茶', itemStyle: { color: '#E85D5D' } },
  { value: 14.8, name: '乌龙茶', itemStyle: { color: '#E8B960' } },
  { value: 8.6, name: '黑茶', itemStyle: { color: '#8B6914' } },
  { value: 3.5, name: '白茶', itemStyle: { color: '#D4AF37' } },
  { value: 2.4, name: '黄茶', itemStyle: { color: '#C8B560' } }
];

const WORD_CLOUD_DATA = [
  { text: '明前龙井', weight: 3, color: '#E8B960' },
  { text: '古树普洱', weight: 3, color: '#8B6914' },
  { text: '武夷岩茶', weight: 2, color: '#E8B960' },
  { text: '铁观音', weight: 2, color: '#76C893' },
  { text: '福鼎白茶', weight: 2, color: '#D4AF37' },
  { text: '祁门红茶', weight: 2, color: '#E85D5D' },
  { text: '茶旅融合', weight: 2, color: '#4ECDC4' },
  { text: '非遗传承', weight: 1, color: '#8A9B8E' },
  { text: '围炉煮茶', weight: 2, color: '#E85D5D' },
  { text: '直播带货', weight: 1, color: '#76C893' },
  { text: '有机茶园', weight: 1, color: '#76C893' },
  { text: '工夫茶道', weight: 1, color: '#E8B960' },
  { text: '茶马古道', weight: 1, color: '#8B6914' },
  { text: '乡村振兴', weight: 2, color: '#4ECDC4' },
  { text: '数字茶业', weight: 1, color: '#76C893' },
  { text: '茶文化', weight: 2, color: '#E8B960' },
  { text: '春茶', weight: 2, color: '#76C893' },
  { text: '品牌建设', weight: 1, color: '#D4AF37' }
];

// ─── 全局状态 ──────────────────────────────────────────────
let currentDimension = 'production';
let currentSeason = 'spring';
let currentTeaType = 'all';
let mapChart = null;
let teaTypeChart = null;
let priceChart = null;
let radarChart = null;
let modalRadarChart = null;

async function loadApiData() {
  appDataService = window.mccyDataService || (window.DataService ? new window.DataService() : null);
  if (!appDataService) return;

  PROVINCE_DATA = await appDataService.getProvinceData(DEFAULT_PROVINCE_DATA) || DEFAULT_PROVINCE_DATA;
}

// ─── 初始化 ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  await loadApiData();

  // 注册地图
  echarts.registerMap('china', chinaGeoJSON);

  // 初始化图表
  initMapChart();
  initTeaTypeChart();
  initPriceChart();
  initRadarChart();
  initWordCloud();

  // 绑定事件
  bindDimensionButtons();
  bindSeasonTimeline();
  bindFilterPills();
  bindModalEvents();
  bindRankItems();

  // 启动时钟
  updateClock();
  setInterval(updateClock, 1000);

  // 数字滚动动画
  animateMetrics();

  // 隐藏加载
  setTimeout(() => {
    document.getElementById('loading').classList.add('hide');
  }, 800);

  // 默认选中春
  document.querySelector('.season-item[data-season="spring"]').classList.add('active');
});

// ─── 维度切换（按产量 / 按产值 / 按热度）─────────────────
function bindDimensionButtons() {
  const btns = document.querySelectorAll('.dim-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 移除所有 active
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const dim = btn.dataset.dim;
      currentDimension = dim;

      // 更新地图数据
      updateMapByDimension(dim);

      // 更新右侧面板排名
      updateRankByDimension(dim);

      // 更新指标卡片
      updateMetricsByDimension(dim);

      // 显示切换提示
      showToast(`已切换为「${btn.textContent.trim()}」维度`);
    });
  });
}

function updateMapByDimension(dim) {
  const dimConfig = DIMENSION_MAP[dim];
  if (!dimConfig) return;
  const mapData = Object.entries(PROVINCE_DATA).map(([name, data]) => ({
    name,
    value: data[dimConfig.key]
  }));

  mapChart.setOption({
    title: { text: dimConfig.label, subtext: `数据维度：${dimConfig.unit}` },
    visualMap: {
      min: Math.min(...mapData.map(d => d.value)) * 0.8,
      max: Math.max(...mapData.map(d => d.value)),
      text: [`高`, `低`],
      calculable: true
    },
    series: [{
      data: mapData
    }]
  });

  // 更新 tooltip formatter
  mapChart.setOption({
    tooltip: {
      formatter: function(params) {
        const d = PROVINCE_DATA[params.name];
        if (!d) return params.name;
        const val = dimConfig.format(d[dimConfig.key]);
        return `<div style="font-weight:700;color:#E8B960;margin-bottom:4px">${params.name}</div>
                <div style="font-size:12px;color:#ccc">${dimConfig.label}：<span style="color:#76C893;font-weight:700">${val}</span> ${dimConfig.unit}</div>
                <div style="font-size:11px;color:#888;margin-top:2px">点击查看详情 →</div>`;
      }
    }
  });
}

function updateRankByDimension(dim) {
  const dimConfig = DIMENSION_MAP[dim];
  const sorted = Object.entries(PROVINCE_DATA)
    .sort((a, b) => b[1][dimConfig.key] - a[1][dimConfig.key])
    .slice(0, 5);

  const rankList = document.querySelector('.rank-list');
  const sectionTitle = rankList.closest('.panel-section').querySelector('.panel-section-title');

  // 更新标题
  const titles = {
    production: 'TOP 5 产量大省',
    value: 'TOP 5 产值大省',
    heat: 'TOP 5 热度茶区'
  };
  sectionTitle.textContent = titles[dim];

  rankList.innerHTML = sorted.map(([name, data], i) => {
    const mainTea = data.teas[0];
    const teaTag = mainTea ? mainTea.type : '';
    const val = dimConfig.format(data[dimConfig.key]);
    return `<li class="rank-item" data-province="${name}">
      <span class="rank-num ${i < 3 ? 'top' : ''}">${i + 1}</span>
      <span class="rank-name">${name}</span>
      <span class="rank-tag">${teaTag}</span>
      <span class="rank-value">${val}</span>
    </li>`;
  }).join('');

  // 重新绑定点击事件
  bindRankItems();
}

function updateMetricsByDimension(dim) {
  const metricsGrid = document.querySelector('.metrics-grid');
  const cards = metricsGrid.querySelectorAll('.metric-card');

  const dimMetrics = {
    production: [
      { num: 330, label: '种植面积（万公顷）', trend: '▲ 3.2%' },
      { num: 318, label: '干毛茶产量（万吨）', trend: '▲ 5.1%' },
      { num: 2900, label: '农业产值（亿元）', trend: '▲ 7.8%' },
      { num: 1260, label: '知名茶企（家）', trend: '▲ 12.3%' }
    ],
    value: [
      { num: 2900, label: '农业产值（亿元）', trend: '▲ 7.8%' },
      { num: 3350, label: '综合产值（亿元）', trend: '▲ 9.2%' },
      { num: 580, label: '出口额（亿元）', trend: '▲ 4.5%' },
      { num: 1260, label: '知名茶企（家）', trend: '▲ 12.3%' }
    ],
    heat: [
      { num: 98.5, label: '最高热度指数', trend: '▲ 2.1%' },
      { num: 8.6, label: '日均搜索量（万次）', trend: '▲ 15.3%' },
      { num: 3.2, label: '茶旅热度指数', trend: '▲ 22.5%' },
      { num: 1260, label: '知名茶企（家）', trend: '▲ 12.3%' }
    ]
  };

  const data = dimMetrics[dim];
  cards.forEach((card, i) => {
    const numEl = card.querySelector('.metric-num');
    const labelEl = card.querySelector('.metric-label');
    const trendEl = card.querySelector('.metric-trend');
    if (data[i]) {
      animateNumber(numEl, data[i].num);
      labelEl.textContent = data[i].label;
      trendEl.innerHTML = data[i].trend;
    }
  });
}

// ─── 季节时间轴（春·采茶 / 夏·避暑 / 秋·品茗 / 冬·围炉）──
// 核心逻辑：切换季节时，地图按季节茶叶指数着色，排名按季节指数排序
function bindSeasonTimeline() {
  const items = document.querySelectorAll('.season-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      // 移除所有 active
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const season = item.dataset.season;
      currentSeason = season;

      // 更新季节主题
      applySeasonTheme(season);

      // 核心：地图按季节茶叶指数重新着色
      updateMapBySeason(season);

      // 核心：排名按季节茶叶指数重新排序
      updateRankBySeason(season);

      // 核心：指标卡片显示该季节统计数据
      updateMetricsBySeason(season);

      // 快讯内容
      updateTickerBySeason(season);

      // 价格图表
      updatePriceBySeason(season);

      // 显示季节提示
      showToast(`已切换至「${SEASON_CONFIG[season].label}」· 按${SEASON_CONFIG[season].idxLabel}排序`);
    });
  });
}

function applySeasonTheme(season) {
  const config = SEASON_CONFIG[season];
  const root = document.documentElement;

  // 更新主题色
  root.style.setProperty('--accent', config.accentColor);

  // 更新地图区域背景渐变
  const mapArea = document.querySelector('.map-area');
  mapArea.style.background = `linear-gradient(135deg, ${config.bgGrad[0]}, ${config.bgGrad[1]})`;

  // 更新季节时间轴活跃项样式
  const seasonItems = document.querySelectorAll('.season-item');
  seasonItems.forEach(si => {
    if (si.dataset.season === season) {
      si.style.background = config.color;
      si.style.color = '#0A1410';
      si.style.fontWeight = '700';
    } else {
      si.style.background = 'transparent';
      si.style.color = 'var(--muted)';
      si.style.fontWeight = '400';
    }
  });

  // 更新指标卡片呼吸动画颜色
  document.querySelectorAll('.metric-card').forEach(card => {
    card.style.animation = 'none';
    card.offsetHeight; // trigger reflow
    card.style.animation = `breathe 4s ease-in-out infinite`;
  });

  // 更新 CSS 变量中的呼吸动画
  const styleEl = document.getElementById('dynamicStyle') || document.createElement('style');
  styleEl.id = 'dynamicStyle';
  styleEl.textContent = `
    @keyframes breathe {
      0%, 100% { box-shadow: 0 0 0 0 ${config.accentColor}00; }
      50% { box-shadow: 0 0 20px 4px ${config.accentColor}26; }
    }
  `;
  if (!document.getElementById('dynamicStyle')) {
    document.head.appendChild(styleEl);
  }
}

// 核心：地图按季节茶叶指数重新着色
function updateMapBySeason(season) {
  const config = SEASON_CONFIG[season];
  const idxKey = config.idxKey;

  // 按季节指数构建地图数据
  const seasonData = Object.entries(PROVINCE_DATA).map(([name, data]) => ({
    name,
    value: data[idxKey],
    itemStyle: data.seasons[season].highlight ? {
      areaColor: config.color + '40',
      borderColor: config.color,
      borderWidth: 2
    } : {}
  }));

  // 更新地图：标题、视觉映射、数据
  const minVal = Math.min(...seasonData.map(d => d.value)) * 0.8;
  const maxVal = Math.max(...seasonData.map(d => d.value));

  mapChart.setOption({
    title: {
      text: config.idxLabel,
      subtext: `数据维度：季节茶叶指数（0-100）`
    },
    visualMap: {
      min: minVal,
      max: maxVal,
      text: ['高', '低'],
      inRange: { color: ['#162B22', '#1D3629', config.color, '#FFFFFF'] }
    },
    series: [{
      data: seasonData
    }]
  });

  // 更新 tooltip：显示季节指数 + 季节活动
  mapChart.setOption({
    tooltip: {
      formatter: function(params) {
        const d = PROVINCE_DATA[params.name];
        if (!d) return params.name;
        const seasonInfo = d.seasons[currentSeason];
        const idxVal = d[SEASON_CONFIG[currentSeason].idxKey];
        let seasonHtml = '';
        if (seasonInfo) {
          seasonHtml = `<div style="font-size:11px;color:${SEASON_CONFIG[currentSeason].color};margin-top:4px;padding-top:4px;border-top:1px solid #243D30">
            🍵 ${seasonInfo.activity}<br><span style="color:#8A9B8E">${seasonInfo.desc}</span></div>`;
        }
        return `<div style="font-weight:700;color:#E8B960;margin-bottom:4px">${params.name}</div>
                <div style="font-size:12px;color:#ccc">${SEASON_CONFIG[currentSeason].idxLabel}：<span style="color:${SEASON_CONFIG[currentSeason].color};font-weight:700">${idxVal}</span></div>
                <div style="font-size:11px;color:#888">产量：${d.production}万吨 · 产值：${d.value}亿元</div>
                ${seasonHtml}
                <div style="font-size:11px;color:#888;margin-top:2px">点击查看详情 →</div>`;
      }
    }
  });
}

// 核心：排名按季节茶叶指数重新排序
function updateRankBySeason(season) {
  const config = SEASON_CONFIG[season];
  const idxKey = config.idxKey;

  const sorted = Object.entries(PROVINCE_DATA)
    .sort((a, b) => b[1][idxKey] - a[1][idxKey])
    .slice(0, 5);

  const rankList = document.querySelector('.rank-list');
  const sectionTitle = rankList.closest('.panel-section').querySelector('.panel-section-title');

  // 更新标题为季节排名
  sectionTitle.textContent = `TOP 5 ${config.idxLabel}排行`;

  rankList.innerHTML = sorted.map(([name, data], i) => {
    const mainTea = data.teas[0];
    const teaTag = mainTea ? mainTea.type : '';
    const idxVal = data[idxKey];
    return `<li class="rank-item" data-province="${name}">
      <span class="rank-num ${i < 3 ? 'top' : ''}">${i + 1}</span>
      <span class="rank-name">${name}</span>
      <span class="rank-tag">${teaTag}</span>
      <span class="rank-value">${idxVal}</span>
    </li>`;
  }).join('');

  // 重新绑定点击事件
  bindRankItems();
}

// 核心：指标卡片显示该季节统计数据
function updateMetricsBySeason(season) {
  const config = SEASON_CONFIG[season];
  const idxKey = config.idxKey;

  // 统计全国该季节的数据
  let totalIdx = 0, maxIdx = 0, avgIdx = 0, activeProvinces = 0;
  Object.values(PROVINCE_DATA).forEach(d => {
    const v = d[idxKey];
    totalIdx += v;
    if (v > maxIdx) maxIdx = v;
    if (v >= 80) activeProvinces++;
  });
  avgIdx = (totalIdx / Object.keys(PROVINCE_DATA).length).toFixed(1);

  const metricsGrid = document.querySelector('.metrics-grid');
  const cards = metricsGrid.querySelectorAll('.metric-card');

  const seasonMetrics = {
    spring: [
      { num: maxIdx, label: '最高春茶指数', trend: '▲ 春茶旺季' },
      { num: avgIdx, label: '全国春茶均指', trend: '▲ 开采季' },
      { num: activeProvinces, label: '活跃产区（个）', trend: '▲ 指数≥80' },
      { num: 1260, label: '知名茶企（家）', trend: '▲ 12.3%' }
    ],
    summer: [
      { num: maxIdx, label: '最高夏茶指数', trend: '▲ 避暑旺季' },
      { num: avgIdx, label: '全国夏茶均指', trend: '▲ 茶旅热' },
      { num: activeProvinces, label: '活跃产区（个）', trend: '▲ 指数≥80' },
      { num: 1260, label: '知名茶企（家）', trend: '▲ 12.3%' }
    ],
    autumn: [
      { num: maxIdx, label: '最高秋茶指数', trend: '▲ 秋茶上市' },
      { num: avgIdx, label: '全国秋茶均指', trend: '▲ 品鉴季' },
      { num: activeProvinces, label: '活跃产区（个）', trend: '▲ 指数≥80' },
      { num: 1260, label: '知名茶企（家）', trend: '▲ 12.3%' }
    ],
    winter: [
      { num: maxIdx, label: '最高冬茶指数', trend: '▲ 围炉旺季' },
      { num: avgIdx, label: '全国冬茶均指', trend: '▲ 暖茶季' },
      { num: activeProvinces, label: '活跃产区（个）', trend: '▲ 指数≥80' },
      { num: 1260, label: '知名茶企（家）', trend: '▲ 12.3%' }
    ]
  };

  const data = seasonMetrics[season];
  cards.forEach((card, i) => {
    const numEl = card.querySelector('.metric-num');
    const labelEl = card.querySelector('.metric-label');
    const trendEl = card.querySelector('.metric-trend');
    if (data[i]) {
      animateNumber(numEl, parseFloat(data[i].num));
      labelEl.textContent = data[i].label;
      trendEl.innerHTML = data[i].trend;
    }
  });
}

function updateTickerBySeason(season) {
  const tickerContent = document.querySelector('.ticker-content');
  const seasonTickers = {
    spring: [
      { type:'hot', text:'明前龙井今日开采，西湖景区迎来首批采茶工' },
      { type:'new', text:'安溪铁观音茶王赛即将开幕，报名通道已开启' },
      { type:'', text:'云南普洱古树春茶价格指数上涨12.3%' },
      { type:'hot', text:'福鼎白茶"寻味之旅"研学路线全新上线' },
      { type:'new', text:'武夷山春茶采摘节精彩纷呈' },
      { type:'', text:'祁门红茶春茶上市，首批订单已发货' },
      { type:'hot', text:'蒙顶山春茶直播带货专场，助农销售额破千万' },
      { type:'new', text:'都匀毛尖春茶文化节盛大开幕' }
    ],
    summer: [
      { type:'hot', text:'武夷山茶旅避暑线路预订量激增200%' },
      { type:'new', text:'安溪茶庄园暑期亲子游火爆' },
      { type:'', text:'云南茶马古道徒步线路全新升级' },
      { type:'hot', text:'西湖龙井村夏日茶会雅集即将举办' },
      { type:'new', text:'峨眉山茶文化夏令营开营' },
      { type:'', text:'潮州工夫茶体验馆暑期免费开放' },
      { type:'hot', text:'贵州湄潭茶海骑行活动报名中' },
      { type:'new', text:'庐山云雾茶避暑之旅新品上线' }
    ],
    autumn: [
      { type:'hot', text:'安溪铁观音秋茶上市，清香型备受追捧' },
      { type:'new', text:'武夷岩茶焙火季，茶香满城' },
      { type:'', text:'云南普洱秋茶收藏指南发布' },
      { type:'hot', text:'福鼎白茶"秋韵"品鉴会即将开幕' },
      { type:'new', text:'祁门红茶入选非遗十周年纪念活动启动' },
      { type:'', text:'安化黑茶金秋茯砖开汤活动' },
      { type:'hot', text:'桂花龙井限量上市，一壶难求' },
      { type:'new', text:'台湾冻顶乌龙秋茶采收仪式' }
    ],
    winter: [
      { type:'hot', text:'全国围炉煮茶热度飙升，茶具销量翻倍' },
      { type:'new', text:'正山小种暖冬茶会温暖开启' },
      { type:'', text:'普洱暖胃茶方受养生人群追捧' },
      { type:'hot', text:'雅安藏茶文化博物馆冬季特展开幕' },
      { type:'new', text:'成都茶馆围炉煮茶体验活动上新' },
      { type:'', text:'祁门红茶暖冬礼盒热销' },
      { type:'hot', text:'六堡茶冬季养生功效引发关注' },
      { type:'new', text:'苏州园林围炉品茶雅集招募中' }
    ]
  };

  const items = seasonTickers[season] || seasonTickers.spring;
  const html = items.map(t =>
    `<div class="ticker-item"><span class="ticker-dot ${t.type}"></span>${t.text}</div>`
  ).join('');

  // 重复一次以实现无缝滚动
  tickerContent.innerHTML = html + html;
}

function updatePriceBySeason(season) {
  const seasonPrices = {
    spring: {
      months: ['1月','2月','3月','4月','5月','6月'],
      data: [680, 720, 850, 1280, 960, 780],
      data2: [420, 450, 580, 890, 650, 520]
    },
    summer: {
      months: ['4月','5月','6月','7月','8月','9月'],
      data: [1280, 960, 780, 650, 620, 680],
      data2: [890, 650, 520, 430, 410, 450]
    },
    autumn: {
      months: ['7月','8月','9月','10月','11月','12月'],
      data: [650, 620, 680, 820, 950, 780],
      data2: [430, 410, 450, 560, 680, 520]
    },
    winter: {
      months: ['10月','11月','12月','1月','2月','3月'],
      data: [820, 950, 780, 680, 720, 850],
      data2: [560, 680, 520, 420, 450, 580]
    }
  };

  const sp = seasonPrices[season];
  priceChart.setOption({
    xAxis: { data: sp.months },
    series: [
      { data: sp.data },
      { data: sp.data2 }
    ]
  });
}

// ─── 茶类筛选 ────────────────────────────────────────────
function bindFilterPills() {
  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentTeaType = pill.dataset.type;
      updateMapByTeaType(currentTeaType);
    });
  });
}

function updateMapByTeaType(type) {
  const teaName = TEA_TYPE_MAP[type];
  let mapData;

  if (!teaName) {
    // 全部
    const dimConfig = DIMENSION_MAP[currentDimension];
    mapData = Object.entries(PROVINCE_DATA).map(([name, data]) => ({
      name, value: data[dimConfig.key]
    }));
  } else {
    // 按茶类筛选 — 只高亮有该茶类的省份
    const dimConfig = DIMENSION_MAP[currentDimension];
    mapData = Object.entries(PROVINCE_DATA).map(([name, data]) => {
      const hasType = data.teas.some(t => t.type === teaName);
      return {
        name,
        value: hasType ? data[dimConfig.key] : 0,
        itemStyle: hasType ? {} : { areaColor: '#0A1410', opacity: 0.3 }
      };
    });
  }

  mapChart.setOption({ series: [{ data: mapData }] });
}

// ─── 地图初始化 ──────────────────────────────────────────
function initMapChart() {
  const container = document.getElementById('map-chart');
  mapChart = echarts.init(container, null, { renderer: 'canvas' });

  const dimConfig = DIMENSION_MAP[currentDimension];
  const mapData = Object.entries(PROVINCE_DATA).map(([name, data]) => ({
    name, value: data[dimConfig.key]
  }));

  const option = {
    backgroundColor: 'transparent',
    title: {
      text: dimConfig.label,
      subtext: `数据维度：${dimConfig.unit}`,
      left: 'center', top: 20,
      textStyle: { color: '#E8B960', fontSize: 16, fontFamily: 'InstrumentSerif, STSong, serif' },
      subtextStyle: { color: '#8A9B8E', fontSize: 11 }
    },
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(15,31,24,0.95)',
      borderColor: '#243D30',
      borderWidth: 1,
      padding: [10, 14],
      textStyle: { color: '#F0EFE9', fontSize: 12 },
      formatter: function(params) {
        const d = PROVINCE_DATA[params.name];
        if (!d) return params.name;
        const val = dimConfig.format(d[dimConfig.key]);
        return `<div style="font-weight:700;color:#E8B960;margin-bottom:4px">${params.name}</div>
                <div style="font-size:12px;color:#ccc">${dimConfig.label}：<span style="color:#76C893;font-weight:700">${val}</span> ${dimConfig.unit}</div>
                <div style="font-size:11px;color:#888;margin-top:2px">点击查看详情 →</div>`;
      }
    },
    visualMap: {
      min: Math.min(...mapData.map(d => d.value)) * 0.8,
      max: Math.max(...mapData.map(d => d.value)),
      left: 20, bottom: 60,
      text: ['高', '低'],
      textStyle: { color: '#8A9B8E', fontSize: 11 },
      inRange: { color: ['#162B22', '#1D3629', '#76C893', '#E8B960'] },
      calculable: true,
      itemWidth: 12,
      itemHeight: 100
    },
    geo: {
      map: 'china',
      roam: true,
      zoom: 1.2,
      center: [104, 36],
      scaleLimit: { min: 0.8, max: 5 },
      label: {
        show: true,
        color: '#8A9B8E',
        fontSize: 10
      },
      emphasis: {
        label: { color: '#F0EFE9', fontSize: 12, fontWeight: 'bold' },
        itemStyle: {
          areaColor: '#76C893',
          borderColor: '#E8B960',
          borderWidth: 2,
          shadowBlur: 20,
          shadowColor: 'rgba(118,200,147,0.4)'
        }
      },
      itemStyle: {
        areaColor: '#162B22',
        borderColor: '#243D30',
        borderWidth: 1
      }
    },
    series: [{
      type: 'map',
      geoIndex: 0,
      data: mapData
    }]
  };

  mapChart.setOption(option);

  // 地图点击 → 打开省份详情
  mapChart.on('click', (params) => {
    const d = PROVINCE_DATA[params.name];
    if (d) openProvinceModal(d);
  });

  // 响应式
  window.addEventListener('resize', () => mapChart.resize());
}

// ─── 茶类占比饼图 ────────────────────────────────────────
function initTeaTypeChart() {
  const container = document.getElementById('chart-tea-types');
  teaTypeChart = echarts.init(container, null, { renderer: 'canvas' });

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(15,31,24,0.95)',
      borderColor: '#243D30',
      textStyle: { color: '#F0EFE9', fontSize: 12 },
      formatter: '{b}: {c}% ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: 5, top: 'center',
      textStyle: { color: '#8A9B8E', fontSize: 10 },
      itemWidth: 10, itemHeight: 10,
      itemGap: 8
    },
    series: [{
      type: 'pie',
      radius: ['40%', '65%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      label: { show: false },
      emphasis: {
        label: { show: true, fontSize: 12, fontWeight: 'bold', color: '#F0EFE9' },
        itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.3)' }
      },
      data: TEA_TYPE_CHART_DATA
    }]
  };

  teaTypeChart.setOption(option);
  window.addEventListener('resize', () => teaTypeChart.resize());
}

// ─── 价格走势折线图 ────────────────────────────────────────
function initPriceChart() {
  const container = document.getElementById('chart-price');
  priceChart = echarts.init(container, null, { renderer: 'canvas' });

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(15,31,24,0.95)',
      borderColor: '#243D30',
      textStyle: { color: '#F0EFE9', fontSize: 11 },
      axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(118,200,147,0.05)' } }
    },
    legend: {
      data: ['明前特级', '一级'],
      textStyle: { color: '#8A9B8E', fontSize: 10 },
      top: 0, right: 0,
      itemWidth: 12, itemHeight: 8
    },
    grid: { left: 40, right: 15, top: 30, bottom: 25 },
    xAxis: {
      type: 'category',
      data: ['1月','2月','3月','4月','5月','6月'],
      axisLine: { lineStyle: { color: '#243D30' } },
      axisLabel: { color: '#8A9B8E', fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#1D3629', type: 'dashed' } },
      axisLabel: { color: '#8A9B8E', fontSize: 10 }
    },
    series: [
      {
        name: '明前特级',
        type: 'line',
        smooth: true,
        data: [680, 720, 850, 1280, 960, 780],
        lineStyle: { color: '#E8B960', width: 2 },
        itemStyle: { color: '#E8B960' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(232,185,96,0.3)' },
            { offset: 1, color: 'rgba(232,185,96,0)' }
          ])
        }
      },
      {
        name: '一级',
        type: 'line',
        smooth: true,
        data: [420, 450, 580, 890, 650, 520],
        lineStyle: { color: '#76C893', width: 2 },
        itemStyle: { color: '#76C893' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(118,200,147,0.2)' },
            { offset: 1, color: 'rgba(118,200,147,0)' }
          ])
        }
      }
    ]
  };

  priceChart.setOption(option);
  window.addEventListener('resize', () => priceChart.resize());
}

// ─── 雷达图 ───────────────────────────────────────────────
function initRadarChart() {
  const container = document.getElementById('chart-radar');
  radarChart = echarts.init(container, null, { renderer: 'canvas' });

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: 'rgba(15,31,24,0.95)',
      borderColor: '#243D30',
      textStyle: { color: '#F0EFE9', fontSize: 11 }
    },
    radar: {
      indicator: [
        { name: '产量', max: 100 },
        { name: '产值', max: 100 },
        { name: '品质', max: 100 },
        { name: '品牌', max: 100 },
        { name: '创新', max: 100 },
        { name: '文化', max: 100 }
      ],
      shape: 'polygon',
      splitNumber: 4,
      axisName: { color: '#8A9B8E', fontSize: 10 },
      splitLine: { lineStyle: { color: '#1D3629' } },
      splitArea: { areaStyle: { color: ['rgba(118,200,147,0.02)', 'rgba(118,200,147,0.05)'] } },
      axisLine: { lineStyle: { color: '#243D30' } }
    },
    series: [{
      type: 'radar',
      data: [
        {
          value: [95, 92, 88, 96, 90, 85],
          name: '福建',
          lineStyle: { color: '#E8B960', width: 2 },
          itemStyle: { color: '#E8B960' },
          areaStyle: { color: 'rgba(232,185,96,0.15)' }
        },
        {
          value: [90, 78, 95, 88, 82, 92],
          name: '云南',
          lineStyle: { color: '#76C893', width: 2 },
          itemStyle: { color: '#76C893' },
          areaStyle: { color: 'rgba(118,200,147,0.1)' }
        }
      ]
    }]
  };

  radarChart.setOption(option);
  window.addEventListener('resize', () => radarChart.resize());
}

// ─── 词云 ──────────────────────────────────────────────────
function initWordCloud() {
  const container = document.getElementById('wordCloud');
  const words = WORD_CLOUD_DATA;

  container.innerHTML = words.map(w =>
    `<span class="word-tag" style="color:${w.color};font-size:${w.weight === 3 ? '0.85rem' : w.weight === 2 ? '0.75rem' : '0.65rem'};font-weight:${w.weight >= 2 ? '600' : '400'}">${w.text}</span>`
  ).join('');
}

// ─── 省份详情弹窗 ─────────────────────────────────────────
function bindModalEvents() {
  const overlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('provinceModal');
  const closeBtn = document.getElementById('modalClose');

  closeBtn.addEventListener('click', closeProvinceModal);
  overlay.addEventListener('click', closeProvinceModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProvinceModal();
  });
}

function openProvinceModal(data) {
  const modal = document.getElementById('provinceModal');
  const overlay = document.getElementById('modalOverlay');
  const title = document.getElementById('modalTitle');
  const stats = document.getElementById('modalStats');
  const teaList = document.getElementById('modalTeaList');

  title.textContent = data.name + '省';

  const dimConfig = DIMENSION_MAP[currentDimension];
  stats.innerHTML = `
    <div class="modal-stat">
      <div class="modal-stat-num">${data.production}</div>
      <div class="modal-stat-label">产量（万吨）</div>
    </div>
    <div class="modal-stat">
      <div class="modal-stat-num">${data.value}</div>
      <div class="modal-stat-label">产值（亿元）</div>
    </div>
    <div class="modal-stat">
      <div class="modal-stat-num">${data.heat}</div>
      <div class="modal-stat-label">热度指数</div>
    </div>
  `;

  // 显示当前季节活动
  const seasonInfo = data.seasons[currentSeason];
  const seasonLabel = SEASON_CONFIG[currentSeason].label;

  teaList.innerHTML = data.teas.map(t => `
    <li class="modal-tea-item">
      <div class="modal-tea-icon" style="background:${t.color}20;color:${t.color}">🍵</div>
      <div style="flex:1">
        <div class="modal-tea-name">${t.name} <span style="font-size:.65rem;color:#8A9B8E;font-weight:400">${t.type}</span></div>
        <div class="modal-tea-desc">${t.desc}</div>
      </div>
    </li>
  `).join('');

  // 季节活动提示
  if (seasonInfo) {
    teaList.innerHTML += `
      <li class="modal-tea-item" style="border-top:1px solid #243D30;margin-top:.3rem;padding-top:.6rem">
        <div class="modal-tea-icon" style="background:${SEASON_CONFIG[currentSeason].color}20;color:${SEASON_CONFIG[currentSeason].color}">🍂</div>
        <div style="flex:1">
          <div class="modal-tea-name" style="font-size:.75rem">${seasonLabel} · ${seasonInfo.activity}</div>
          <div class="modal-tea-desc">${seasonInfo.desc}</div>
        </div>
      </li>
    `;
  }

  // 雷达图
  initModalRadar(data);

  modal.classList.add('show');
  overlay.classList.add('show');
}

function closeProvinceModal() {
  document.getElementById('provinceModal').classList.remove('show');
  document.getElementById('modalOverlay').classList.remove('show');
}

function initModalRadar(data) {
  const container = document.getElementById('chart-modal-radar');
  if (modalRadarChart) modalRadarChart.dispose();
  modalRadarChart = echarts.init(container, null, { renderer: 'canvas' });

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      backgroundColor: 'rgba(15,31,24,0.95)',
      borderColor: '#243D30',
      textStyle: { color: '#F0EFE9', fontSize: 11 }
    },
    radar: {
      indicator: [
        { name: '产量', max: 100 },
        { name: '产值', max: 100 },
        { name: '品质', max: 100 },
        { name: '品牌', max: 100 },
        { name: '创新', max: 100 },
        { name: '文化', max: 100 }
      ],
      shape: 'polygon',
      splitNumber: 4,
      axisName: { color: '#8A9B8E', fontSize: 10 },
      splitLine: { lineStyle: { color: '#1D3629' } },
      splitArea: { areaStyle: { color: ['rgba(118,200,147,0.02)', 'rgba(118,200,147,0.05)'] } },
      axisLine: { lineStyle: { color: '#243D30' } }
    },
    series: [{
      type: 'radar',
      data: [{
        value: data.radar,
        name: data.name,
        lineStyle: { color: '#E8B960', width: 2 },
        itemStyle: { color: '#E8B960' },
        areaStyle: { color: 'rgba(232,185,96,0.15)' }
      }]
    }]
  };

  modalRadarChart.setOption(option);
}

// ─── 排名点击 ─────────────────────────────────────────────
function bindRankItems() {
  document.querySelectorAll('.rank-item').forEach(item => {
    item.addEventListener('click', () => {
      const name = item.dataset.province;
      const data = PROVINCE_DATA[name];
      if (data) openProvinceModal(data);
    });
  });
}

// ─── 工具函数 ─────────────────────────────────────────────
function updateClock() {
  const el = document.getElementById('headerTime');
  const now = new Date();
  const str = now.toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false
  });
  el.textContent = str;
}

function animateMetrics() {
  document.querySelectorAll('.metric-num').forEach(el => {
    const target = parseInt(el.textContent.replace(/,/g, ''));
    animateNumber(el, target);
  });
}

function animateNumber(el, target) {
  const duration = 1500;
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(start + (target - start) * eased);
    el.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function showToast(msg) {
  // 移除旧 toast
  const old = document.querySelector('.toast-msg');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed;top:70px;left:50%;transform:translateX(-50%);
    background:rgba(15,31,24,0.95);border:1px solid #243D30;
    color:#F0EFE9;font-size:.75rem;padding:.5rem 1.2rem;
    border-radius:6px;z-index:200;opacity:0;
    transition:opacity .3s;pointer-events:none;
    backdrop-filter:blur(8px);
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; });
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}
