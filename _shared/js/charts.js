/**
 * 茶韵数境 - ECharts 数据图表集
 * 数据看板指标体系可视化
 */

(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  var pineGreen = '#A7C957';
  var inkBlue = '#2E5A88';
  var amberGold = '#D4A017';
  var textPrimary = '#E8E8E8';
  var textSecondary = '#A0A0A0';
  var textMuted = '#6B6B6B';
  var borderColor = '#3A3A3A';
  var surfaceColor = '#242424';

  var commonOption = {
    animation: true,
    backgroundColor: 'transparent',
    textStyle: { fontFamily: 'Microsoft YaHei, sans-serif' },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(36, 36, 36, 0.9)',
      borderColor: 'rgba(167, 201, 87, 0.3)',
      textStyle: { color: textPrimary },
      appendToBody: true
    }
  };

  // --- Chart: 小罐茶商务热力图 ---
  var chartXiaoguan = echarts.init(document.getElementById('chart-xiaoguan'), null, { renderer: 'svg' });
  chartXiaoguan.setOption({
    ...commonOption,
    grid: { top: 10, right: 10, bottom: 25, left: 40 },
    xAxis: {
      type: 'category',
      data: ['北京', '上海', '广州', '深圳', '杭州', '成都'],
      axisLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    series: [{
      type: 'bar',
      data: [3200, 2890, 2650, 2480, 1980, 1650],
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: pineGreen },
          { offset: 1, color: pineGreen + '40' }
        ]),
        borderRadius: [4, 4, 0, 0]
      },
      barWidth: '50%'
    }]
  });
  window.addEventListener('resize', function() { chartXiaoguan.resize(); });

  // --- Chart: 茶饼藏家雷达图 ---
  var chartTeabing = echarts.init(document.getElementById('chart-teabing'), null, { renderer: 'svg' });
  chartTeabing.setOption({
    ...commonOption,
    radar: {
      indicator: [
        { name: '收藏价值', max: 100 },
        { name: '陈化潜力', max: 100 },
        { name: '市场流通', max: 100 },
        { name: '品牌认知', max: 100 },
        { name: '投资回报', max: 100 },
        { name: '品鉴口碑', max: 100 }
      ],
      axisName: { color: textSecondary, fontSize: 10 },
      splitArea: { areaStyle: { color: ['transparent'] } },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.08)' } }
    },
    series: [{
      type: 'radar',
      data: [
        {
          value: [95, 88, 72, 85, 90, 82],
          name: '班章古树',
          areaStyle: { color: 'rgba(139, 105, 20, 0.3)' },
          lineStyle: { color: '#8B6914', width: 2 },
          itemStyle: { color: '#8B6914' }
        },
        {
          value: [88, 92, 65, 78, 85, 90],
          name: '冰岛生饼',
          areaStyle: { color: 'rgba(196, 163, 90, 0.2)' },
          lineStyle: { color: '#C4A35A', width: 2 },
          itemStyle: { color: '#C4A35A' }
        }
      ]
    }]
  });
  window.addEventListener('resize', function() { chartTeabing.resize(); });

  // --- Chart: 大罐茶生活渗透率 ---
  var chartDaguan = echarts.init(document.getElementById('chart-daguan'), null, { renderer: 'svg' });
  chartDaguan.setOption({
    ...commonOption,
    grid: { top: 10, right: 10, bottom: 25, left: 40 },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    series: [{
      type: 'line',
      data: [1200, 1350, 1280, 1520, 1680, 1850],
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: { color: '#E67E22', width: 2 },
      itemStyle: { color: '#E67E22' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(230, 126, 34, 0.3)' },
          { offset: 1, color: 'rgba(230, 126, 34, 0)' }
        ])
      }
    }]
  });
  window.addEventListener('resize', function() { chartDaguan.resize(); });

  // --- Chart: 用户年龄分布 ---
  var chartAge = echarts.init(document.getElementById('chart-age'), null, { renderer: 'svg' });
  chartAge.setOption({
    ...commonOption,
    grid: { top: 10, right: 10, bottom: 25, left: 40 },
    xAxis: {
      type: 'category',
      data: ['18-25', '26-30', '31-35', '36-40', '41-50', '50+'],
      axisLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    series: [{
      type: 'bar',
      data: [15, 28, 32, 18, 5, 2],
      itemStyle: {
        color: function(params) {
          var colors = ['#A7C957', '#A7C957', '#2E5A88', '#2E5A88', '#8B6914', '#8B6914'];
          return colors[params.dataIndex];
        },
        borderRadius: [4, 4, 0, 0]
      },
      barWidth: '50%'
    }]
  });
  window.addEventListener('resize', function() { chartAge.resize(); });

  // --- Chart: 消费场景词云 (用柱状图模拟) ---
  var chartScene = echarts.init(document.getElementById('chart-scene'), null, { renderer: 'svg' });
  chartScene.setOption({
    ...commonOption,
    grid: { top: 10, right: 10, bottom: 25, left: 60 },
    xAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    yAxis: {
      type: 'category',
      data: ['办公室', '送礼', '待客', '熬夜', '解腻', '家庭'],
      axisLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textSecondary, fontSize: 10 }
    },
    series: [{
      type: 'bar',
      data: [3200, 2800, 2400, 1800, 1500, 1200],
      itemStyle: {
        color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
          { offset: 0, color: inkBlue },
          { offset: 1, color: inkBlue + '60' }
        ]),
        borderRadius: [0, 4, 4, 0]
      },
      barWidth: '60%',
      label: {
        show: true,
        position: 'right',
        color: textMuted,
        fontSize: 10,
        formatter: '{c}'
      }
    }]
  });
  window.addEventListener('resize', function() { chartScene.resize(); });

  // --- Chart: 季节趋势 ---
  var chartSeason = echarts.init(document.getElementById('chart-season'), null, { renderer: 'svg' });
  chartSeason.setOption({
    ...commonOption,
    grid: { top: 10, right: 10, bottom: 25, left: 40 },
    xAxis: {
      type: 'category',
      data: ['春', '夏', '秋', '冬'],
      axisLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    legend: {
      data: ['小罐茶', '茶饼', '大罐茶'],
      textStyle: { color: textMuted, fontSize: 10 },
      top: 0,
      right: 0,
      itemWidth: 12,
      itemHeight: 8
    },
    series: [
      {
        name: '小罐茶',
        type: 'line',
        data: [3200, 2100, 2800, 4500],
        smooth: true,
        lineStyle: { color: pineGreen, width: 2 },
        itemStyle: { color: pineGreen },
        symbol: 'circle',
        symbolSize: 5
      },
      {
        name: '茶饼',
        type: 'line',
        data: [1800, 1600, 2200, 2800],
        smooth: true,
        lineStyle: { color: '#8B6914', width: 2 },
        itemStyle: { color: '#8B6914' },
        symbol: 'circle',
        symbolSize: 5
      },
      {
        name: '大罐茶',
        type: 'line',
        data: [2500, 3200, 2600, 2100],
        smooth: true,
        lineStyle: { color: '#E67E22', width: 2 },
        itemStyle: { color: '#E67E22' },
        symbol: 'circle',
        symbolSize: 5
      }
    ]
  });
  window.addEventListener('resize', function() { chartSeason.resize(); });

  // --- Chart: 视频时间轴图表 ---
  var videoChart = echarts.init(document.getElementById('video-chart'), null, { renderer: 'svg' });
  videoChart.setOption({
    ...commonOption,
    grid: { top: 20, right: 10, bottom: 25, left: 40 },
    xAxis: {
      type: 'category',
      data: ['采摘', '精制', '封装', '陈化', '配送'],
      axisLine: { lineStyle: { color: borderColor } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      name: '温度(℃)',
      nameTextStyle: { color: textMuted, fontSize: 10 },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
      axisLabel: { color: textMuted, fontSize: 10 }
    },
    series: [{
      type: 'line',
      data: [25, 35, 18, 22, 15],
      smooth: true,
      lineStyle: { color: pineGreen, width: 2 },
      itemStyle: { color: pineGreen },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(167, 201, 87, 0.2)' },
          { offset: 1, color: 'rgba(167, 201, 87, 0)' }
        ])
      },
      markPoint: {
        data: [
          { type: 'max', name: '最高', itemStyle: { color: amberGold } }
        ],
        label: { color: textPrimary, fontSize: 10 }
      }
    }]
  });
  window.addEventListener('resize', function() { videoChart.resize(); });

})();
