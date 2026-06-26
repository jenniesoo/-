(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart: Tea Production by Type ---
  var chart1 = echarts.init(document.getElementById('chart-tea-production'), null, { renderer: 'svg' });
  chart1.setOption({
    animation: false,
    tooltip: {
      trigger: 'item',
      appendToBody: true,
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink }
    },
    legend: {
      orient: 'horizontal',
      bottom: '5%',
      textStyle: { color: muted },
      itemWidth: 14,
      itemHeight: 14
    },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['50%', '45%'],
      avoidLabelOverlap: true,
      itemStyle: {
        borderRadius: 6,
        borderColor: bg2,
        borderWidth: 2
      },
      label: {
        show: true,
        color: ink,
        formatter: '{b}\n{d}%'
      },
      labelLine: {
        lineStyle: { color: rule }
      },
      data: [
        { value: 58, name: '绿茶', itemStyle: { color: '#6b8e5a' } },
        { value: 14, name: '红茶', itemStyle: { color: '#a0522d' } },
        { value: 11, name: '乌龙茶', itemStyle: { color: '#8fbc8f' } },
        { value: 8, name: '黑茶', itemStyle: { color: '#4a3728' } },
        { value: 5, name: '白茶', itemStyle: { color: '#d4c5a9' } },
        { value: 4, name: '黄茶', itemStyle: { color: '#c4a35a' } }
      ]
    }]
  });
  window.addEventListener('resize', function() { chart1.resize(); });

  // --- Chart: Tea Production by Region ---
  var chart2 = echarts.init(document.getElementById('chart-tea-regions'), null, { renderer: 'svg' });
  chart2.setOption({
    animation: false,
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      appendToBody: true,
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['福建', '云南', '湖北', '四川', '湖南', '浙江', '贵州', '安徽'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      name: '产量（万吨）',
      nameTextStyle: { color: muted },
      axisLine: { show: false },
      axisLabel: { color: muted },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    series: [{
      type: 'bar',
      data: [
        { value: 46.1, itemStyle: { color: accent } },
        { value: 43.7, itemStyle: { color: accent } },
        { value: 35.3, itemStyle: { color: accent } },
        { value: 33.5, itemStyle: { color: accent } },
        { value: 28.6, itemStyle: { color: accent } },
        { value: 19.3, itemStyle: { color: accent } },
        { value: 17.1, itemStyle: { color: accent } },
        { value: 14.2, itemStyle: { color: accent } }
      ],
      barWidth: '50%',
      itemStyle: {
        borderRadius: [4, 4, 0, 0]
      },
      label: {
        show: true,
        position: 'top',
        color: muted,
        fontSize: 12
      }
    }]
  });
  window.addEventListener('resize', function() { chart2.resize(); });
})();
