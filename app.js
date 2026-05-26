// ============================================================
// 招商赋能数据规划看板 - 核心逻辑
// ============================================================

// --- 区域结构定义 ---
const REGION_HIERARCHY = {
  '南部': ['粤东公司', '粤中公司', '粤北公司', '粤西公司', '广西公司', '云南公司', '贵州公司', '川东公司', '川西公司'],
  '中部': ['豫北公司', '豫南公司', '皖北公司', '皖南公司', '鄂东公司', '鄂西公司'],
  '北部': ['冀南公司', '冀北公司', '晋陕公司', '山东公司', '苏北公司', '苏南公司', '苏中公司', '苏东公司'],
  '东部': ['浙北公司', '浙南公司', '浙中公司', '上海公司', '福建公司', '湘北公司', '湘中公司', '湘南&江西公司']
};

const REGION_ORDER = ['南部', '中部', '北部', '东部'];

const ALL_COMPANIES = REGION_ORDER.flatMap(r => REGION_HIERARCHY[r]);

const PROVINCE_REGION_MAP = {
  '广东': '南部', '广西': '南部', '云南': '南部', '贵州': '南部', '四川': '南部',
  '河南': '中部', '安徽': '中部', '湖北': '中部',
  '河北': '北部', '山西': '北部', '陕西': '北部', '山东': '北部', '江苏': '北部',
  '浙江': '东部', '上海': '东部', '福建': '东部', '湖南': '东部', '江西': '东部'
};

const PROVINCES = Object.keys(PROVINCE_REGION_MAP);

// --- 结构目标 ---
const STRUCTURE_TARGET = {
  '大商': 0.150,
  '强商': 0.350,
  '小商': 0.500
};

const STRUCTURE_CURRENT_BASE = {
  '大商': 0.072,
  '强商': 0.184,
  '小商': 0.744
};

// --- 公司基础数据种子 ---
const COMPANY_SEEDS = {
  '粤东公司': { target: 320, achieved: 142, businesses: 128, tier: { '大商': 9, '强商': 24, '小商': 95 }, completedRecruit: 9, capacity: 380, marketShare: 21.5 },
  '粤中公司': { target: 350, achieved: 160, businesses: 145, tier: { '大商': 11, '强商': 27, '小商': 107 }, completedRecruit: 11, capacity: 410, marketShare: 23.0 },
  '粤北公司': { target: 280, achieved: 115, businesses: 105, tier: { '大商': 7, '强商': 18, '小商': 80 }, completedRecruit: 7, capacity: 330, marketShare: 18.5 },
  '粤西公司': { target: 260, achieved: 108, businesses: 98, tier: { '大商': 6, '强商': 17, '小商': 75 }, completedRecruit: 6, capacity: 310, marketShare: 17.0 },
  '广西公司': { target: 290, achieved: 125, businesses: 110, tier: { '大商': 8, '强商': 20, '小商': 82 }, completedRecruit: 8, capacity: 350, marketShare: 19.0 },
  '云南公司': { target: 270, achieved: 105, businesses: 95, tier: { '大商': 6, '强商': 17, '小商': 72 }, completedRecruit: 6, capacity: 320, marketShare: 16.5 },
  '贵州公司': { target: 240, achieved: 98, businesses: 88, tier: { '大商': 5, '强商': 15, '小商': 68 }, completedRecruit: 5, capacity: 290, marketShare: 15.0 },
  '川东公司': { target: 250, achieved: 110, businesses: 92, tier: { '大商': 7, '强商': 18, '小商': 67 }, completedRecruit: 7, capacity: 300, marketShare: 16.0 },
  '川西公司': { target: 240, achieved: 95, businesses: 85, tier: { '大商': 5, '强商': 15, '小商': 65 }, completedRecruit: 5, capacity: 280, marketShare: 14.5 },
  '豫北公司': { target: 260, achieved: 130, businesses: 100, tier: { '大商': 8, '强商': 19, '小商': 73 }, completedRecruit: 8, capacity: 320, marketShare: 22.0 },
  '豫南公司': { target: 250, achieved: 120, businesses: 95, tier: { '大商': 7, '强商': 18, '小商': 70 }, completedRecruit: 7, capacity: 310, marketShare: 20.5 },
  '皖北公司': { target: 230, achieved: 105, businesses: 85, tier: { '大商': 6, '强商': 16, '小商': 63 }, completedRecruit: 6, capacity: 280, marketShare: 18.0 },
  '皖南公司': { target: 240, achieved: 112, businesses: 90, tier: { '大商': 7, '强商': 17, '小商': 66 }, completedRecruit: 7, capacity: 290, marketShare: 19.0 },
  '鄂东公司': { target: 260, achieved: 128, businesses: 98, tier: { '大商': 8, '强商': 19, '小商': 71 }, completedRecruit: 8, capacity: 310, marketShare: 21.0 },
  '鄂西公司': { target: 240, achieved: 110, businesses: 92, tier: { '大商': 7, '强商': 17, '小商': 68 }, completedRecruit: 7, capacity: 290, marketShare: 19.5 },
  '冀南公司': { target: 250, achieved: 115, businesses: 95, tier: { '大商': 7, '强商': 18, '小商': 70 }, completedRecruit: 7, capacity: 300, marketShare: 20.0 },
  '冀北公司': { target: 240, achieved: 108, businesses: 90, tier: { '大商': 6, '强商': 17, '小商': 67 }, completedRecruit: 6, capacity: 290, marketShare: 18.5 },
  '晋陕公司': { target: 260, achieved: 118, businesses: 98, tier: { '大商': 7, '强商': 18, '小商': 73 }, completedRecruit: 7, capacity: 310, marketShare: 20.0 },
  '山东公司': { target: 320, achieved: 155, businesses: 130, tier: { '大商': 10, '强商': 25, '小商': 95 }, completedRecruit: 10, capacity: 380, marketShare: 24.0 },
  '苏北公司': { target: 200, achieved: 92, businesses: 78, tier: { '大商': 5, '强商': 14, '小商': 59 }, completedRecruit: 5, capacity: 250, marketShare: 16.0 },
  '苏南公司': { target: 220, achieved: 105, businesses: 85, tier: { '大商': 7, '强商': 16, '小商': 62 }, completedRecruit: 7, capacity: 270, marketShare: 18.0 },
  '苏中公司': { target: 210, achieved: 98, businesses: 80, tier: { '大商': 6, '强商': 15, '小商': 59 }, completedRecruit: 6, capacity: 260, marketShare: 17.0 },
  '苏东公司': { target: 200, achieved: 95, businesses: 75, tier: { '大商': 5, '强商': 14, '小商': 56 }, completedRecruit: 5, capacity: 240, marketShare: 16.5 },
  '浙北公司': { target: 280, achieved: 135, businesses: 110, tier: { '大商': 9, '强商': 21, '小商': 80 }, completedRecruit: 9, capacity: 340, marketShare: 21.0 },
  '浙南公司': { target: 270, achieved: 130, businesses: 105, tier: { '大商': 8, '强商': 20, '小商': 77 }, completedRecruit: 8, capacity: 330, marketShare: 20.5 },
  '浙中公司': { target: 250, achieved: 118, businesses: 95, tier: { '大商': 7, '强商': 18, '小商': 70 }, completedRecruit: 7, capacity: 300, marketShare: 19.0 },
  '上海公司': { target: 200, achieved: 102, businesses: 72, tier: { '大商': 6, '强商': 14, '小商': 52 }, completedRecruit: 6, capacity: 240, marketShare: 17.5 },
  '福建公司': { target: 260, achieved: 125, businesses: 100, tier: { '大商': 8, '强商': 19, '小商': 73 }, completedRecruit: 8, capacity: 320, marketShare: 20.0 },
  '湘北公司': { target: 240, achieved: 110, businesses: 90, tier: { '大商': 7, '强商': 17, '小商': 66 }, completedRecruit: 7, capacity: 290, marketShare: 18.5 },
  '湘中公司': { target: 230, achieved: 105, businesses: 85, tier: { '大商': 6, '强商': 16, '小商': 63 }, completedRecruit: 6, capacity: 280, marketShare: 17.5 },
  '湘南&江西公司': { target: 250, achieved: 112, businesses: 92, tier: { '大商': 7, '强商': 17, '小商': 68 }, completedRecruit: 7, capacity: 300, marketShare: 18.0 }
};

// --- 省份缺口种子 ---
const PROVINCE_GAP_SEEDS = {
  '广东': { '大商': 18, '强商': 42, '小商': 55 },
  '广西': { '大商': 10, '强商': 25, '小商': 38 },
  '云南': { '大商': 8, '强商': 20, '小商': 32 },
  '贵州': { '大商': 7, '强商': 18, '小商': 28 },
  '四川': { '大商': 12, '强商': 28, '小商': 40 },
  '河南': { '大商': 14, '强商': 32, '小商': 48 },
  '安徽': { '大商': 10, '强商': 24, '小商': 36 },
  '湖北': { '大商': 11, '强商': 26, '小商': 38 },
  '河北': { '大商': 13, '强商': 30, '小商': 45 },
  '山西': { '大商': 8, '强商': 18, '小商': 28 },
  '陕西': { '大商': 9, '强商': 20, '小商': 30 },
  '山东': { '大商': 16, '强商': 38, '小商': 52 },
  '江苏': { '大商': 12, '强商': 28, '小商': 42 },
  '浙江': { '大商': 15, '强商': 35, '小商': 50 },
  '上海': { '大商': 5, '强商': 12, '小商': 18 },
  '福建': { '大商': 12, '强商': 28, '小商': 40 },
  '湖南': { '大商': 10, '强商': 24, '小商': 36 },
  '江西': { '大商': 8, '强商': 18, '小商': 28 }
};

// --- 全局状态 ---
const STATE = {
  categoryType: 'geography', // 'geography' | 'company'
  viewScope: '全国',
  data: null,
  taskStatus: {},
  expandedRegions: {}
};

// --- 工具函数 ---
function pickHex(color1, color2, weight) {
  const c1 = [parseInt(color1.slice(1,3),16), parseInt(color1.slice(3,5),16), parseInt(color1.slice(5,7),16)];
  const c2 = [parseInt(color2.slice(1,3),16), parseInt(color2.slice(3,5),16), parseInt(color2.slice(5,7),16)];
  const r = Math.round(c1[0] * (1 - weight) + c2[0] * weight);
  const g = Math.round(c1[1] * (1 - weight) + c2[1] * weight);
  const b = Math.round(c1[2] * (1 - weight) + c2[2] * weight);
  return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
}

// --- 数据生成 ---
function buildData() {
  const companies = [];
  for (const [region, companyList] of Object.entries(REGION_HIERARCHY)) {
    for (const company of companyList) {
      const seed = COMPANY_SEEDS[company];
      companies.push({
        name: company,
        region: region,
        target: seed.target,
        achieved: seed.achieved,
        businesses: seed.businesses,
        tier: { ...seed.tier },
        completedRecruit: seed.completedRecruit,
        capacity: seed.capacity,
        marketShare: seed.marketShare,
        avgPerBiz: +(seed.achieved / seed.businesses).toFixed(2),
        achievementRate: +((seed.achieved / seed.target) * 100).toFixed(1),
        gap: seed.target - seed.achieved
      });
    }
  }

  const regionSummary = {};
  for (const region of REGION_ORDER) {
    const list = companies.filter(c => c.region === region);
    const target = list.reduce((s, c) => s + c.target, 0);
    const achieved = list.reduce((s, c) => s + c.achieved, 0);
    const businesses = list.reduce((s, c) => s + c.businesses, 0);
    const tier = {};
    for (const t of ['大商', '强商', '小商']) {
      tier[t] = list.reduce((s, c) => s + c.tier[t], 0);
    }
    const completedRecruit = list.reduce((s, c) => s + c.completedRecruit, 0);
    const capacity = list.reduce((s, c) => s + c.capacity, 0);
    const avgPerBiz = +(achieved / businesses).toFixed(2);
    const marketShare = +(list.reduce((s, c) => s + c.marketShare * c.target, 0) / target).toFixed(1);
    const gap = target - achieved;
    regionSummary[region] = {
      name: region,
      isRegion: true,
      target,
      achieved,
      businesses,
      tier,
      completedRecruit,
      capacity,
      avgPerBiz,
      marketShare,
      achievementRate: +((achieved / target) * 100).toFixed(1),
      gap,
      children: list
    };
  }

  const nationalSummary = {
    name: '全国',
    isRegion: true,
    isNational: true,
    target: companies.reduce((s, c) => s + c.target, 0),
    achieved: companies.reduce((s, c) => s + c.achieved, 0),
    businesses: companies.reduce((s, c) => s + c.businesses, 0),
    tier: {
      '大商': companies.reduce((s, c) => s + c.tier['大商'], 0),
      '强商': companies.reduce((s, c) => s + c.tier['强商'], 0),
      '小商': companies.reduce((s, c) => s + c.tier['小商'], 0)
    },
    completedRecruit: companies.reduce((s, c) => s + c.completedRecruit, 0),
    capacity: companies.reduce((s, c) => s + c.capacity, 0),
    avgPerBiz: +(companies.reduce((s, c) => s + c.achieved, 0) / companies.reduce((s, c) => s + c.businesses, 0)).toFixed(2),
    marketShare: +(companies.reduce((s, c) => s + c.marketShare * c.target, 0) / companies.reduce((s, c) => s + c.target, 0)).toFixed(1),
    achievementRate: +((companies.reduce((s, c) => s + c.achieved, 0) / companies.reduce((s, c) => s + c.target, 0)) * 100).toFixed(1),
    gap: companies.reduce((s, c) => s + c.target - c.achieved, 0)
  };

  const provinceGaps = PROVINCES.map(province => {
    const seed = PROVINCE_GAP_SEEDS[province];
    const total = seed['大商'] + seed['强商'] + seed['小商'];
    return {
      province,
      region: PROVINCE_REGION_MAP[province],
      bigGap: seed['大商'],
      strongGap: seed['强商'],
      smallGap: seed['小商'],
      totalGap: total
    };
  });

  return {
    companies,
    regionSummary,
    nationalSummary,
    provinceGaps
  };
}

// --- 筛选逻辑 ---
function resolveScopeData(data) {
  const { categoryType, viewScope } = STATE;
  if (categoryType === 'geography') {
    if (viewScope === '全国') {
      return { type: 'national', data: data.nationalSummary };
    }
    const regionData = data.regionSummary[viewScope];
    return { type: 'region', data: regionData, regionName: viewScope };
  } else {
    if (viewScope === '全国') {
      return { type: 'national', data: data.nationalSummary };
    }
    const company = data.companies.find(c => c.name === viewScope);
    return { type: 'company', data: company };
  }
}

function getFilteredScopeCompanies(data) {
  if (STATE.viewScope === '全国') return data.companies;
  if (STATE.categoryType === 'geography') {
    return data.companies.filter(c => c.region === STATE.viewScope);
  }
  return data.companies.filter(c => c.name === STATE.viewScope);
}

function getFilteredRegionSummaries(data) {
  if (STATE.viewScope === '全国') {
    return REGION_ORDER.map(r => data.regionSummary[r]);
  }
  if (STATE.categoryType === 'geography') {
    return [data.regionSummary[STATE.viewScope]];
  }
  const company = data.companies.find(c => c.name === STATE.viewScope);
  if (company) {
    return [data.regionSummary[company.region]];
  }
  return [data.regionSummary[STATE.viewScope]];
}

function getFilteredProvinceGaps(data) {
  if (STATE.viewScope === '全国') return data.provinceGaps;
  if (STATE.categoryType === 'geography') {
    return data.provinceGaps.filter(p => p.region === STATE.viewScope);
  }
  const company = data.companies.find(c => c.name === STATE.viewScope);
  if (!company) return [];
  const regionName = company.region;
  return data.provinceGaps.filter(p => p.region === regionName);
}

function getCompanyGaps(data) {
  const gaps = data.companies.map(c => {
    const totalBiz = c.businesses;
    const targetBig = Math.round(totalBiz * STRUCTURE_TARGET['大商']);
    const targetStrong = Math.round(totalBiz * STRUCTURE_TARGET['强商']);
    const targetSmall = Math.round(totalBiz * STRUCTURE_TARGET['小商']);
    return {
      name: c.name,
      region: c.region,
      bigGap: Math.max(0, targetBig - c.tier['大商']),
      strongGap: Math.max(0, targetStrong - c.tier['强商']),
      smallGap: Math.max(0, targetSmall - c.tier['小商']),
      totalGap: Math.max(0, targetBig - c.tier['大商'] + targetStrong - c.tier['强商'] + targetSmall - c.tier['小商']),
      targetBig,
      targetStrong,
      targetSmall
    };
  });
  if (STATE.viewScope === '全国') return gaps;
  if (STATE.categoryType === 'geography') {
    return gaps.filter(g => g.region === STATE.viewScope);
  }
  return gaps.filter(g => g.name === STATE.viewScope);
}

// --- KPI 渲染 ---
function renderKPI(data) {
  const scoped = resolveScopeData(data);
  const d = scoped.data;
  const label = scoped.type === 'national' ? '全国汇总' : (scoped.type === 'region' ? scoped.regionName : d.name);

  const totalBiz = d.tier ? (d.tier['大商'] + d.tier['强商'] + d.tier['小商']) : d.businesses;
  const avgPerBiz = totalBiz > 0 ? +(d.achieved / totalBiz).toFixed(2) : 0;

  document.getElementById('kpi-scope-label').textContent = label;
  document.getElementById('kpi-target').textContent = d.target.toLocaleString();
  document.getElementById('kpi-achieved').textContent = d.achieved.toLocaleString();
  document.getElementById('kpi-biz-count').textContent = totalBiz.toLocaleString();
  document.getElementById('kpi-avg').textContent = avgPerBiz.toFixed(2);
  document.getElementById('kpi-recruit').textContent = (d.completedRecruit || d.tier?.['大商'] || 0).toLocaleString();
  document.getElementById('kpi-capacity').textContent = d.capacity.toLocaleString();

  const achievementRate = d.achievementRate || +((d.achieved / d.target) * 100).toFixed(1);
  document.getElementById('kpi-achievement-rate').textContent = achievementRate + '%';
  const rateEl = document.getElementById('kpi-achievement-rate');
  rateEl.style.color = achievementRate >= 50 ? '#10b981' : achievementRate >= 35 ? '#f59e0b' : '#ef4444';
}

// --- 招商数据总览表格 ---
function renderTable(data) {
  const tbody = document.getElementById('table-body');
  tbody.innerHTML = '';

  const summaries = getFilteredRegionSummaries(data);

  summaries.forEach(region => {
    const d = region;
    const totalBiz = d.tier['大商'] + d.tier['强商'] + d.tier['小商'];
    const bizByAvg = +(d.achieved / totalBiz).toFixed(2);
    const gapTotal = d.target - d.achieved;
    const launchJudgment = getLaunchJudgment(d.achievementRate);

    const isExpanded = STATE.expandedRegions[d.name] || false;

    const row = document.createElement('tr');
    row.className = 'region-row';
    row.style.cursor = 'pointer';
    row.setAttribute('data-region', d.name);

    row.innerHTML = `
      <td><span class="expand-icon">${isExpanded ? '▼' : '▶'}</span> ${d.name}</td>
      <td>${d.target.toLocaleString()}</td>
      <td>${d.achieved.toLocaleString()}</td>
      <td>${totalBiz.toLocaleString()}</td>
      <td>${bizByAvg.toFixed(2)}</td>
      <td>${d.completedRecruit.toLocaleString()}</td>
      <td>${d.capacity.toLocaleString()}</td>
      <td>${d.marketShare}%</td>
      <td><span class="gap-value">${gapTotal.toLocaleString()}</span></td>
      <td>${d.tier['大商']}</td>
      <td>${d.tier['强商']}</td>
      <td>${d.tier['小商']}</td>
      <td><span class="tag tag-${launchJudgment.class}">${launchJudgment.label}</span></td>
    `;

    row.addEventListener('click', () => {
      STATE.expandedRegions[d.name] = !STATE.expandedRegions[d.name];
      renderTable(data);
    });

    tbody.appendChild(row);

    if (isExpanded && d.children) {
      d.children.forEach(child => {
        const childBiz = child.tier['大商'] + child.tier['强商'] + child.tier['小商'];
        const childAvg = +(child.achieved / childBiz).toFixed(2);
        const childGap = child.target - child.achieved;
        const childJudgment = getLaunchJudgment(child.achievementRate);

        const childRow = document.createElement('tr');
        childRow.className = 'child-row';
        childRow.innerHTML = `
          <td class="child-name">${child.name}</td>
          <td>${child.target.toLocaleString()}</td>
          <td>${child.achieved.toLocaleString()}</td>
          <td>${childBiz.toLocaleString()}</td>
          <td>${childAvg.toFixed(2)}</td>
          <td>${child.completedRecruit.toLocaleString()}</td>
          <td>${child.capacity.toLocaleString()}</td>
          <td>${child.marketShare}%</td>
          <td><span class="gap-value">${childGap.toLocaleString()}</span></td>
          <td>${child.tier['大商']}</td>
          <td>${child.tier['强商']}</td>
          <td>${child.tier['小商']}</td>
          <td><span class="tag tag-${childJudgment.class}">${childJudgment.label}</span></td>
        `;
        tbody.appendChild(childRow);
      });
    }
  });
}

function getLaunchJudgment(rate) {
  if (rate >= 45) return { label: '强启动', class: 'strong' };
  if (rate >= 35) return { label: '重点跟进', class: 'focus' };
  return { label: '观察培育', class: 'observe' };
}

// --- 结构健康度条形图 ---
function renderHealthChart(data) {
  const container = document.getElementById('health-chart');
  container.innerHTML = '';

  const scoped = resolveScopeData(data);
  const d = scoped.data;

  const totalBiz = d.tier ? (d.tier['大商'] + d.tier['强商'] + d.tier['小商']) : d.businesses;

  const tiers = ['大商', '强商', '小商'];
  const colors = ['#3b82f6', '#10b981', '#f59e0b'];
  const currentCounts = d.tier || { '大商': 0, '强商': 0, '小商': 0 };

  tiers.forEach((tier, idx) => {
    const current = currentCounts[tier] || 0;
    const currentPct = totalBiz > 0 ? (current / totalBiz * 100) : 0;
    const targetPct = STRUCTURE_TARGET[tier] * 100;
    const targetCount = Math.round(totalBiz * STRUCTURE_TARGET[tier]);
    const gap = Math.max(0, targetCount - current);

    const barWrapper = document.createElement('div');
    barWrapper.className = 'health-bar-row';

    const maxPct = Math.max(currentPct, targetPct, 20);
    const barWidth = (currentPct / 55) * 100;
    const targetPos = (targetPct / 55) * 100;

    const barHtml = `
      <div class="health-bar-info">
        <span class="health-bar-label">
          <span class="health-dot" style="background:${colors[idx]}"></span>${tier}
        </span>
        <span class="health-bar-stats">
          <span>当前 <b>${currentPct.toFixed(1)}%</b></span>
          <span class="health-sep">|</span>
          <span>目标 <b>${targetPct.toFixed(1)}%</b></span>
          <span class="health-sep">|</span>
          <span>商数 <b>${current}</b></span>
          <span class="health-sep">|</span>
          <span style="color:${gap > 0 ? '#ef4444' : '#10b981'}">差距 <b>${gap > 0 ? '+' + gap : '✓'}</b></span>
        </span>
      </div>
      <div class="health-bar-track">
        <div class="health-bar-fill" style="width:${barWidth}%; background:${colors[idx]}"></div>
        <div class="health-bar-target" style="left:${targetPos}%"></div>
      </div>
    `;

    barWrapper.innerHTML = barHtml;
    container.appendChild(barWrapper);
  });

  const legend = document.createElement('div');
  legend.className = 'health-legend';
  legend.innerHTML = '<span style="color:#888">▎</span> 标记线 = 目标占比';
  container.appendChild(legend);
}

// --- 招商缺口热力图 ---
function renderGapHeatmap(data) {
  const geoContainer = document.getElementById('geo-heatmap');
  const companyContainer = document.getElementById('company-heatmap');

  if (STATE.categoryType === 'geography') {
    geoContainer.style.display = 'grid';
    companyContainer.style.display = 'none';
    renderGeoHeatmap(data);
    renderProvinceGapTop10(data);
  } else {
    geoContainer.style.display = 'none';
    companyContainer.style.display = 'block';
    renderCompanyHeatmap(data);
    const companyGaps = getCompanyGaps(data);
    renderGapTop10(companyGaps);
  }
}

function renderGeoHeatmap(data) {
  const container = document.getElementById('geo-heatmap');
  container.innerHTML = '';

  const gaps = getFilteredProvinceGaps(data);
  const maxGap = Math.max(...gaps.map(g => g.totalGap), 1);

  gaps.forEach(g => {
    const intensity = g.totalGap / maxGap;
    const bgColor = pickHex('#fef3c7', '#ef4444', Math.min(intensity, 1));

    const cell = document.createElement('div');
    cell.className = 'heatmap-cell';
    cell.style.backgroundColor = bgColor;
    cell.style.color = intensity > 0.5 ? '#fff' : '#333';

    cell.innerHTML = `
      <div class="heatmap-province">${g.province}</div>
      <div class="heatmap-gap">${g.totalGap}</div>
    `;

    cell.title = `${g.province} | 大区：${g.region}\n大商缺口：${g.bigGap}\n强商缺口：${g.strongGap}\n小商缺口：${g.smallGap}\n缺口总数：${g.totalGap}`;

    container.appendChild(cell);
  });
}

function renderCompanyHeatmap(data) {
  const container = document.getElementById('company-heatmap');
  container.innerHTML = '';

  const companyGaps = getCompanyGaps(data);
  const maxGap = Math.max(...companyGaps.map(g => g.totalGap), 1);

  companyGaps.sort((a, b) => b.totalGap - a.totalGap);

  companyGaps.forEach(g => {
    const intensity = g.totalGap / maxGap;
    const bgColor = pickHex('#dbeafe', '#ef4444', Math.min(intensity, 1));

    const row = document.createElement('div');
    row.className = 'company-gap-row';

    const pct = (g.totalGap / maxGap * 100);

    row.innerHTML = `
      <div class="company-gap-name">${g.name}</div>
      <div class="company-gap-bar-track">
        <div class="company-gap-bar-fill" style="width:${pct}%; background:${bgColor}"></div>
      </div>
      <div class="company-gap-value">${g.totalGap}</div>
    `;

    row.title = `${g.name} | ${g.region}\n大商缺口：${g.bigGap}\n强商缺口：${g.strongGap}\n小商缺口：${g.smallGap}\n缺口总数：${g.totalGap}`;

    container.appendChild(row);
  });
}

function renderProvinceGapTop10(data) {
  const tbody = document.getElementById('top10-body');
  tbody.innerHTML = '';

  const gaps = getFilteredProvinceGaps(data);
  const sorted = [...gaps].sort((a, b) => b.totalGap - a.totalGap).slice(0, 10);

  sorted.forEach((g, idx) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${idx + 1}</td>
      <td>${g.province}</td>
      <td>${g.region}</td>
      <td><span class="gap-value">${g.totalGap}</span></td>
    `;
    tbody.appendChild(row);
  });
}

function renderGapTop10(companyGaps) {
  const tbody = document.getElementById('top10-body');
  tbody.innerHTML = '';

  const sorted = [...companyGaps].sort((a, b) => b.totalGap - a.totalGap).slice(0, 10);

  sorted.forEach((g, idx) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${idx + 1}</td>
      <td>${g.name}</td>
      <td>${g.region}</td>
      <td><span class="gap-value">${g.totalGap}</span></td>
    `;
    tbody.appendChild(row);
  });
}

// --- AI 分析中心 ---
function generateAIAnalysis(data) {
  const scoped = resolveScopeData(data);
  const d = scoped.data;
  const scopeName = scoped.type === 'national' ? '全国' : (scoped.type === 'region' ? scoped.regionName : d.name);

  const totalBiz = d.tier ? (d.tier['大商'] + d.tier['强商'] + d.tier['小商']) : d.businesses;
  const bigPct = totalBiz > 0 ? ((d.tier?.['大商'] || 0) / totalBiz * 100) : 0;
  const achievementRate = d.achievementRate || +((d.achieved / d.target) * 100).toFixed(1);

  const analyses = [];

  // 经营总览分析
  const overviewIssues = [];
  const overviewActions = [];
  let overviewPriority = 'low';
  if (achievementRate < 40) {
    overviewIssues.push(`达成率仅 ${achievementRate}%，低于40%警戒线`);
    overviewActions.push('建议加大招商节奏，设定月度冲刺目标');
    overviewPriority = 'high';
  } else if (achievementRate < 55) {
    overviewIssues.push(`达成率 ${achievementRate}%，处于中等水平，仍有提升空间`);
    overviewActions.push('可适度提速，关注高潜力区域的资源倾斜');
    overviewPriority = 'medium';
  } else {
    overviewIssues.push(`达成率 ${achievementRate}%，进度良好`);
    overviewActions.push('保持当前节奏，注意结构优化');
  }
  if (d.capacity && d.achieved && d.achieved / d.capacity < 0.3) {
    overviewIssues.push('可接入容量利用率偏低，存在资源闲置');
    overviewActions.push('盘点闲置容量，推动渠道接入');
    if (overviewPriority === 'low') overviewPriority = 'medium';
  }
  analyses.push({
    id: 'overview',
    title: '经营总览分析',
    issues: overviewIssues,
    priority: overviewPriority,
    actions: overviewActions,
    scope: scopeName
  });

  // 招商数据总览分析
  const bizAvg = totalBiz > 0 ? (d.achieved / totalBiz).toFixed(2) : 0;
  const tableIssues = [];
  const tableActions = [];
  let tablePriority = 'medium';
  if (+bizAvg < 1.5) {
    tableIssues.push(`商均发货 ${bizAvg} MW，低于行业均值`);
    tableActions.push('筛选低效商进行专项帮扶或汰换');
    tablePriority = 'high';
  } else if (+bizAvg < 2.0) {
    tableIssues.push(`商均发货 ${bizAvg} MW，尚有提升空间`);
    tableActions.push('推动中游商向强商升级');
  } else {
    tableIssues.push(`商均发货 ${bizAvg} MW，表现良好`);
    tableActions.push('复制成功经验至其他区域');
    tablePriority = 'low';
  }
  if (d.gap > 0) {
    tableIssues.push(`当前缺口 ${d.gap.toLocaleString()} MW`);
    tableActions.push('分解缺口至各区域公司，设定周度跟踪机制');
  }
  analyses.push({
    id: 'table',
    title: '招商数据总览分析',
    issues: tableIssues,
    priority: tablePriority,
    actions: tableActions,
    scope: scopeName
  });

  // 结构健康度分析
  const healthIssues = [];
  const healthActions = [];
  let healthPriority = 'medium';
  if (bigPct < 10) {
    healthIssues.push(`大商占比仅 ${bigPct.toFixed(1)}%，远低于15%目标`);
    healthActions.push('优先招募和培育大商，可制定大商专项政策');
    healthPriority = 'high';
  } else if (bigPct < 13) {
    healthIssues.push(`大商占比 ${bigPct.toFixed(1)}%，距离目标还有差距`);
    healthActions.push('持续推动中小商向大商成长，设立成长激励');
  } else {
    healthIssues.push(`大商占比 ${bigPct.toFixed(1)}%，结构相对健康`);
    healthActions.push('保持现有结构并持续优化');
    healthPriority = 'low';
  }

  const strongPct = totalBiz > 0 ? ((d.tier?.['强商'] || 0) / totalBiz * 100) : 0;
  const smallPct = totalBiz > 0 ? ((d.tier?.['小商'] || 0) / totalBiz * 100) : 0;
  if (smallPct > 65) {
    healthIssues.push(`小商占比 ${smallPct.toFixed(1)}%，超出目标50%，结构偏长尾`);
    healthActions.push('启动商等级升级计划，重点推动小商→强商转化');
    if (healthPriority !== 'high') healthPriority = 'medium';
  }
  if (strongPct < 25) {
    healthIssues.push(`强商占比 ${strongPct.toFixed(1)}%，低于35%目标`);
    healthActions.push('强化中坚力量培育，设置强商进阶路径');
  }

  analyses.push({
    id: 'health',
    title: '结构健康度分析',
    issues: healthIssues,
    priority: healthPriority,
    actions: healthActions,
    scope: scopeName
  });

  // 招商缺口分析
  const gapIssues = [];
  const gapActions = [];
  let gapPriority = 'medium';
  if (d.gap > 1500) {
    gapIssues.push(`缺口 ${d.gap.toLocaleString()} MW，缺口较大需重点关注`);
    gapActions.push('启动专项补缺行动，明确各区域补缺责任人');
    gapPriority = 'high';
  } else if (d.gap > 500) {
    gapIssues.push(`缺口 ${d.gap.toLocaleString()} MW，需持续跟踪`);
    gapActions.push('按周监控缺口变化趋势，动态调整策略');
  } else {
    gapIssues.push(`缺口 ${d.gap.toLocaleString()} MW，缺口可控`);
    gapActions.push('保持现有招商节奏');
    gapPriority = 'low';
  }
  gapActions.push('对照TOP10缺口区域，优先资源投放');

  analyses.push({
    id: 'gap',
    title: '招商缺口分析',
    issues: gapIssues,
    priority: gapPriority,
    actions: gapActions,
    scope: scopeName
  });

  // 任务联动分析
  analyses.push({
    id: 'task',
    title: '任务联动建议',
    issues: ['基于以上分析，建议统筹下达招商补缺与结构优化协同任务'],
    priority: 'medium',
    actions: [
      '生成补缺任务清单，按区域分配招商指标',
      '同步下发结构优化指导手册',
      '设定双周复盘会议，追踪任务执行进度',
      '管理端与业务端同步任务看板，确保信息对齐'
    ],
    scope: scopeName
  });

  return analyses;
}

function renderAIAnalysis(data) {
  const container = document.getElementById('ai-cards');
  container.innerHTML = '';

  const analyses = generateAIAnalysis(data);

  analyses.forEach(a => {
    const card = document.createElement('div');
    card.className = 'ai-card';
    card.setAttribute('data-ai-id', a.id);

    const priorityClass = `priority-${a.priority}`;
    const priorityLabel = { high: '高', medium: '中', low: '低' }[a.priority];

    const taskId = `${a.id}_${a.scope}`;
    const taskDone = STATE.taskStatus[taskId] || false;

    const issuesHtml = a.issues.map(i => `<li>${i}</li>`).join('');
    const actionsHtml = a.actions.map(act => `<li>${act}</li>`).join('');

    card.innerHTML = `
      <div class="ai-card-header">
        <span class="ai-card-title">${a.title}</span>
        <span class="ai-priority ${priorityClass}">${priorityLabel}优先级</span>
      </div>
      <div class="ai-card-body">
        <div class="ai-section-label">发现问题</div>
        <ul class="ai-issues">${issuesHtml}</ul>
        <div class="ai-section-label">建议动作</div>
        <ul class="ai-actions">${actionsHtml}</ul>
      </div>
      <div class="ai-card-footer">
        <button class="ai-task-btn ${taskDone ? 'dispatched' : ''}" data-task-id="${taskId}" ${taskDone ? 'disabled' : ''}>
          ${taskDone ? '已下达 ✓' : '下达任务'}
        </button>
        ${taskDone ? '<span class="ai-task-status">已同步管理端与业务端</span>' : ''}
      </div>
    `;

    const btn = card.querySelector('.ai-task-btn');
    btn.addEventListener('click', () => {
      STATE.taskStatus[taskId] = true;
      saveData();
      renderAIAnalysis(data);
    });

    container.appendChild(card);
  });
}

// --- 筛选项更新 ---
function updateScopeOptions() {
  const scopeSelect = document.getElementById('filter-scope');
  const categoryType = STATE.categoryType;

  scopeSelect.innerHTML = '<option value="全国">全国</option>';

  if (categoryType === 'geography') {
    REGION_ORDER.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r;
      opt.textContent = r;
      scopeSelect.appendChild(opt);
    });
  } else {
    ALL_COMPANIES.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      scopeSelect.appendChild(opt);
    });
  }

  scopeSelect.value = STATE.viewScope;
}

// --- 全量刷新 ---
function refreshAll() {
  const data = STATE.data;
  renderKPI(data);
  renderTable(data);
  renderHealthChart(data);
  renderGapHeatmap(data);
  renderAIAnalysis(data);
}

// --- 本地存储 ---
const STORAGE_KEY = 'zs_fn_dashboard_data';

function saveData() {
  try {
    const payload = {
      taskStatus: STATE.taskStatus,
      categoryType: STATE.categoryType,
      viewScope: STATE.viewScope,
      expandedRegions: STATE.expandedRegions,
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    console.warn('本地存储失败', e);
  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      STATE.taskStatus = saved.taskStatus || {};
      STATE.categoryType = saved.categoryType || 'geography';
      STATE.viewScope = saved.viewScope || '全国';
      STATE.expandedRegions = saved.expandedRegions || {};
    }
  } catch (e) {
    console.warn('加载存储失败', e);
  }
}

// --- 导入导出 ---
function exportData() {
  const payload = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    companies: STATE.data.companies,
    provinceGaps: STATE.data.provinceGaps
  };
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `招商赋能数据_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported.companies && Array.isArray(imported.companies)) {
        STATE.data.companies = imported.companies;
        STATE.data = buildDataFromImport(imported);
        refreshAll();
        saveData();
        alert('数据导入成功！');
      } else {
        alert('数据格式不正确，请检查文件');
      }
    } catch (err) {
      alert('导入失败：' + err.message);
    }
  };
  reader.readAsText(file);
}

function buildDataFromImport(imported) {
  const companies = imported.companies;
  const provinceGaps = imported.provinceGaps || buildProvinceGapsFromCompanies(companies);

  const regionSummary = {};
  for (const region of REGION_ORDER) {
    const list = companies.filter(c => c.region === region);
    if (list.length === 0) continue;
    const target = list.reduce((s, c) => s + c.target, 0);
    const achieved = list.reduce((s, c) => s + c.achieved, 0);
    const businesses = list.reduce((s, c) => s + c.businesses, 0);
    const tier = {};
    for (const t of ['大商', '强商', '小商']) {
      tier[t] = list.reduce((s, c) => s + (c.tier[t] || 0), 0);
    }
    const completedRecruit = list.reduce((s, c) => s + (c.completedRecruit || 0), 0);
    const capacity = list.reduce((s, c) => s + (c.capacity || 0), 0);
    const avgPerBiz = +(achieved / businesses).toFixed(2);
    const marketShare = +(list.reduce((s, c) => s + (c.marketShare || 0) * c.target, 0) / target).toFixed(1);
    regionSummary[region] = {
      name: region,
      isRegion: true,
      target,
      achieved,
      businesses,
      tier,
      completedRecruit,
      capacity,
      avgPerBiz,
      marketShare,
      achievementRate: +((achieved / target) * 100).toFixed(1),
      gap: target - achieved,
      children: list
    };
  }

  const nationalSummary = {
    name: '全国',
    isRegion: true,
    isNational: true,
    target: companies.reduce((s, c) => s + c.target, 0),
    achieved: companies.reduce((s, c) => s + c.achieved, 0),
    businesses: companies.reduce((s, c) => s + c.businesses, 0),
    tier: {
      '大商': companies.reduce((s, c) => s + (c.tier['大商'] || 0), 0),
      '强商': companies.reduce((s, c) => s + (c.tier['强商'] || 0), 0),
      '小商': companies.reduce((s, c) => s + (c.tier['小商'] || 0), 0)
    },
    completedRecruit: companies.reduce((s, c) => s + (c.completedRecruit || 0), 0),
    capacity: companies.reduce((s, c) => s + (c.capacity || 0), 0),
    avgPerBiz: +(companies.reduce((s, c) => s + c.achieved, 0) / companies.reduce((s, c) => s + c.businesses, 0)).toFixed(2),
    marketShare: +(companies.reduce((s, c) => s + (c.marketShare || 0) * c.target, 0) / companies.reduce((s, c) => s + c.target, 0)).toFixed(1),
    achievementRate: +((companies.reduce((s, c) => s + c.achieved, 0) / companies.reduce((s, c) => s + c.target, 0)) * 100).toFixed(1),
    gap: companies.reduce((s, c) => s + c.target - c.achieved, 0)
  };

  return { companies, regionSummary, nationalSummary, provinceGaps };
}

function buildProvinceGapsFromCompanies(companies) {
  return PROVINCES.map(province => {
    const seed = PROVINCE_GAP_SEEDS[province] || { '大商': 5, '强商': 10, '小商': 15 };
    return {
      province,
      region: PROVINCE_REGION_MAP[province],
      bigGap: seed['大商'],
      strongGap: seed['强商'],
      smallGap: seed['小商'],
      totalGap: seed['大商'] + seed['强商'] + seed['小商']
    };
  });
}

// --- 恢复样例数据 ---
function restoreSampleData() {
  STATE.data = buildData();
  refreshAll();
  saveData();
}

// --- 初始化 ---
function init() {
  loadSavedState();

  STATE.data = buildData();

  updateScopeOptions();

  document.getElementById('filter-category').value = STATE.categoryType;
  document.getElementById('filter-scope').value = STATE.viewScope;

  document.getElementById('filter-category').addEventListener('change', function() {
    STATE.categoryType = this.value;
    STATE.viewScope = '全国';
    updateScopeOptions();
    refreshAll();
    saveData();
  });

  document.getElementById('filter-scope').addEventListener('change', function() {
    STATE.viewScope = this.value;
    refreshAll();
    saveData();
  });

  document.getElementById('btn-import').addEventListener('click', function() {
    document.getElementById('import-file').click();
  });

  document.getElementById('import-file').addEventListener('change', function(e) {
    if (e.target.files.length > 0) {
      importData(e.target.files[0]);
    }
  });

  document.getElementById('btn-export').addEventListener('click', exportData);

  document.getElementById('btn-restore').addEventListener('click', function() {
    if (confirm('确定要恢复为样例数据吗？当前修改将丢失。')) {
      restoreSampleData();
    }
  });

  // 自动保存（在筛选变化时已调用 saveData，此处额外做页面关闭前保存）
  window.addEventListener('beforeunload', saveData);

  refreshAll();
}

document.addEventListener('DOMContentLoaded', init);