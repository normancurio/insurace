// ========== Claims Module ==========

// 收单/对接
function renderClaimRegister() {
    return renderGenericPage('收单/对接', '理赔案件登记、材料收集和外部系统对接', ['理赔精算', '收单/对接'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-file-medical"></i></div>
                <div class="stat-content"><div class="stat-label">本月报案数</div><div class="stat-value">456</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待受理</div><div class="stat-value">32</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-file-circle-check"></i></div>
                <div class="stat-content"><div class="stat-label">已受理</div><div class="stat-value">395</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-exclamation-triangle"></i></div>
                <div class="stat-content"><div class="stat-label">超时预警</div><div class="stat-value">3</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header"><h3>理赔流程</h3></div>
            <div class="card-body">
                <div class="claim-flow">
                    <div class="flow-node completed"><i class="fas fa-phone" style="margin-right:6px"></i>报案</div>
                    <div class="flow-arrow"><i class="fas fa-arrow-right"></i></div>
                    <div class="flow-node completed"><i class="fas fa-file-lines" style="margin-right:6px"></i>收单</div>
                    <div class="flow-arrow"><i class="fas fa-arrow-right"></i></div>
                    <div class="flow-node active"><i class="fas fa-magnifying-glass" style="margin-right:6px"></i>立案审核</div>
                    <div class="flow-arrow"><i class="fas fa-arrow-right"></i></div>
                    <div class="flow-node pending"><i class="fas fa-calculator" style="margin-right:6px"></i>理算</div>
                    <div class="flow-arrow"><i class="fas fa-arrow-right"></i></div>
                    <div class="flow-node pending"><i class="fas fa-stamp" style="margin-right:6px"></i>审批</div>
                    <div class="flow-arrow"><i class="fas fa-arrow-right"></i></div>
                    <div class="flow-node pending"><i class="fas fa-money-bill-wave" style="margin-right:6px"></i>支付</div>
                    <div class="flow-arrow"><i class="fas fa-arrow-right"></i></div>
                    <div class="flow-node pending"><i class="fas fa-flag-checkered" style="margin-right:6px"></i>结案</div>
                </div>
            </div>
        </div>

        <div class="filter-bar">
            <span class="filter-label">案件状态：</span>
            <select class="form-select" style="width:120px">
                <option>全部</option><option>待受理</option><option>审核中</option><option>理算中</option><option>已结案</option>
            </select>
            <span class="filter-label">理赔类型：</span>
            <select class="form-select" style="width:130px">
                <option>全部</option><option>门诊</option><option>住院</option><option>手术</option><option>重疾</option><option>意外</option>
            </select>
            <input type="text" class="form-input" placeholder="搜索案件号/被保人" style="width:200px">
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>理赔案件列表</h3>
                <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建报案</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['案件号', '保单号', '被保人', '理赔类型', '就诊医院', '申请金额', '案件状态', '报案日期'],
                    [
                        ['CL20260213005', 'P20250815023', '赵敏', '<span class="tag tag-red">住院</span>', '北京协和医院', '¥45,800', '<span class="tag tag-blue">待受理</span>', '2026-02-13'],
                        ['CL20260213003', 'P20250620018', '刘建华', '<span class="tag tag-orange">门诊</span>', '上海仁济医院', '¥3,200', '<span class="tag tag-blue">待受理</span>', '2026-02-13'],
                        ['CL20260212008', 'P20251105015', '王芳', '<span class="tag tag-purple">重疾</span>', '北京肿瘤医院', '¥500,000', '<span class="tag tag-orange">审核中</span>', '2026-02-12'],
                        ['CL20260212005', 'P20250310022', '张伟(恒通集团)', '<span class="tag tag-red">住院</span>', '广州中山医院', '¥28,500', '<span class="tag tag-blue">理算中</span>', '2026-02-12'],
                        ['CL20260211010', 'P20250515008', '李明', '<span class="tag tag-green">意外</span>', '深圳人民医院', '¥15,600', '<span class="tag tag-orange">审批中</span>', '2026-02-11'],
                        ['CL20260210008', 'P20250201015', '陈芳', '<span class="tag tag-orange">门诊</span>', '杭州邵逸夫医院', '¥2,800', '<span class="tag tag-green">已结案</span>', '2026-02-10'],
                        ['CL20260205008', 'P20240915025', '周建国', '<span class="tag tag-red">手术</span>', '武汉同济医院', '¥125,000', '<span class="tag tag-red"><i class="fas fa-exclamation-circle"></i> 超时预警</span>', '2026-02-05'],
                    ],
                    '<button class="btn btn-text btn-sm">受理</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 46, 456)}
            </div>
        </div>
    `);
}

// 自动理算
function renderClaimAssess() {
    return renderGenericPage('自动理算', '基于规则引擎自动计算理赔金额和赔付比例', ['理赔精算', '自动理算'], `
        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-value text-primary">395</div>
                <div class="kpi-label">待理算案件</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value text-success">82.3%</div>
                <div class="kpi-label">自动理算率</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value" style="color:var(--warning)">68.5%</div>
                <div class="kpi-label">平均赔付比例</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value text-danger">¥3,218万</div>
                <div class="kpi-label">本月赔付总额</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value" style="color:var(--info)">2.5天</div>
                <div class="kpi-label">平均理算时长</div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>自动理算结果</h3>
                <div class="btn-group">
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-filter"></i> 筛选异常</button>
                    <button class="btn btn-success btn-sm"><i class="fas fa-check-double"></i> 批量确认</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['案件号', '被保人', '类型', '申请金额', '核定金额', '赔付比例', '理算状态', '理算时间'],
                    [
                        ['CL20260212005', '张伟', '住院', '¥28,500', '¥25,600', '89.8%', '<span class="tag tag-green">自动通过</span>', '2026-02-12 16:30'],
                        ['CL20260211010', '李明', '意外', '¥15,600', '¥15,600', '100%', '<span class="tag tag-green">自动通过</span>', '2026-02-11 14:20'],
                        ['CL20260212008', '王芳', '重疾', '¥500,000', '¥500,000', '100%', '<span class="tag tag-orange">人工复核</span>', '2026-02-12 10:00'],
                        ['CL20260210008', '陈芳', '门诊', '¥2,800', '¥2,240', '80.0%', '<span class="tag tag-green">自动通过</span>', '2026-02-10 11:15'],
                        ['CL20260205008', '周建国', '手术', '¥125,000', '¥98,500', '78.8%', '<span class="tag tag-red">需人工审核</span>', '2026-02-06 09:30'],
                    ],
                    '<button class="btn btn-text btn-sm">确认</button><button class="btn btn-text btn-sm">调整</button>'
                )}
            </div>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header"><h3>理赔类型分布</h3></div>
                <div class="card-body">
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">住院</span><span style="font-size:13px;font-weight:600">42%</span></div>
                        <div class="progress-bar"><div class="progress-fill blue" style="width:42%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">门诊</span><span style="font-size:13px;font-weight:600">28%</span></div>
                        <div class="progress-bar"><div class="progress-fill green" style="width:28%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">重疾</span><span style="font-size:13px;font-weight:600">15%</span></div>
                        <div class="progress-bar"><div class="progress-fill orange" style="width:15%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">意外</span><span style="font-size:13px;font-weight:600">10%</span></div>
                        <div class="progress-bar"><div class="progress-fill red" style="width:10%"></div></div>
                    </div>
                    <div>
                        <div class="flex-between mb-8"><span style="font-size:13px">手术</span><span style="font-size:13px;font-weight:600">5%</span></div>
                        <div class="progress-bar"><div class="progress-fill" style="width:5%;background:var(--info)"></div></div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><h3>理算异常提醒</h3></div>
                <div class="card-body" style="padding:8px 20px;">
                    <ul class="task-list">
                        <li class="task-item">
                            <div class="task-priority high"></div>
                            <div class="task-info">
                                <div class="task-title">CL20260205008 赔付金额超常规阈值</div>
                                <div class="task-meta">手术费用异常 · 需人工复核</div>
                            </div>
                        </li>
                        <li class="task-item">
                            <div class="task-priority high"></div>
                            <div class="task-info">
                                <div class="task-title">CL20260212008 重疾理赔需总监审批</div>
                                <div class="task-meta">金额≥50万 · 升级审批</div>
                            </div>
                        </li>
                        <li class="task-item">
                            <div class="task-priority medium"></div>
                            <div class="task-info">
                                <div class="task-title">CL20260213003 就诊记录与告知不符</div>
                                <div class="task-meta">信息核实 · 待确认</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    `);
}

// 支付结算
function renderClaimSettle() {
    return renderGenericPage('支付结算', '理赔款项支付和财务结算管理', ['理赔精算', '支付结算'], `
        <div class="summary-box" style="background: linear-gradient(135deg, #0d9f6e, #059669);">
            <h3>结算概览</h3>
            <div class="summary-stats">
                <div class="summary-stat"><div class="ss-value">¥3,218万</div><div class="ss-label">本月赔付总额</div></div>
                <div class="summary-stat"><div class="ss-value">389</div><div class="ss-label">已结算笔数</div></div>
                <div class="summary-stat"><div class="ss-value">28</div><div class="ss-label">待支付</div></div>
                <div class="summary-stat"><div class="ss-value">1.5天</div><div class="ss-label">平均支付时效</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>待支付列表</h3>
                <div class="btn-group">
                    <button class="btn btn-success btn-sm"><i class="fas fa-money-bill-wave"></i> 批量支付</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-file-export"></i> 导出</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['结算编号', '案件号', '被保人', '核定金额', '支付方式', '收款账户', '状态', '审批时间'],
                    [
                        ['ST20260213001', 'CL20260212005', '张伟', '¥25,600', '银行转账', '工商银行****8826', '<span class="tag tag-orange">待支付</span>', '2026-02-13'],
                        ['ST20260213002', 'CL20260211010', '李明', '¥15,600', '银行转账', '建设银行****3315', '<span class="tag tag-orange">待支付</span>', '2026-02-13'],
                        ['ST20260212005', 'CL20260210008', '陈芳', '¥2,240', '银行转账', '招商银行****6692', '<span class="tag tag-green">已支付</span>', '2026-02-12'],
                        ['ST20260210003', 'CL20260208015', '刘强(国安集团)', '¥68,000', '对公转账', '中国银行****1108', '<span class="tag tag-green">已支付</span>', '2026-02-10'],
                    ],
                    '<button class="btn btn-text btn-sm">支付</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>
    `);
}

// 准备金管理
function renderClaimReserve() {
    return renderGenericPage('准备金管理', '未决赔款准备金和已发生未报告准备金管理', ['理赔精算', '准备金管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-piggy-bank"></i></div>
                <div class="stat-content"><div class="stat-label">未决赔款准备金</div><div class="stat-value">¥1.2亿</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-chart-line"></i></div>
                <div class="stat-content"><div class="stat-label">IBNR准备金</div><div class="stat-value">¥8,500万</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-scale-balanced"></i></div>
                <div class="stat-content"><div class="stat-label">准备金充足率</div><div class="stat-value">115.2%</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-arrow-trend-up"></i></div>
                <div class="stat-content"><div class="stat-label">环比变化</div><div class="stat-value">+2.3%</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header"><h3>准备金明细</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['准备金类型', '产品线', '当前余额', '本月提取', '本月释放', '充足率', '评估日期'],
                    [
                        ['未决赔款准备金', '医疗险', '¥5,800万', '¥1,200万', '¥800万', '118%', '2026-02-13'],
                        ['未决赔款准备金', '养老险', '¥3,200万', '¥500万', '¥350万', '112%', '2026-02-13'],
                        ['未决赔款准备金', '意健险', '¥3,000万', '¥600万', '¥420万', '115%', '2026-02-13'],
                        ['IBNR准备金', '医疗险', '¥4,500万', '¥800万', '¥500万', '110%', '2026-02-13'],
                        ['IBNR准备金', '养老险', '¥2,200万', '¥300万', '¥200万', '120%', '2026-02-13'],
                        ['IBNR准备金', '意健险', '¥1,800万', '¥250万', '¥180万', '116%', '2026-02-13'],
                    ],
                    '<button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>
    `);
}

// FWA反欺诈
function renderClaimFWA() {
    return renderGenericPage('FWA反欺诈', '欺诈检测、预警和调查管理', ['理赔精算', 'FWA反欺诈'], `
        <div class="summary-box" style="background: linear-gradient(135deg, #dc2626, #b91c1c);">
            <h3>反欺诈监控</h3>
            <div class="summary-stats">
                <div class="summary-stat"><div class="ss-value">15</div><div class="ss-label">本月疑似欺诈</div></div>
                <div class="summary-stat"><div class="ss-value">3</div><div class="ss-label">确认欺诈</div></div>
                <div class="summary-stat"><div class="ss-value">¥285万</div><div class="ss-label">挽回损失</div></div>
                <div class="summary-stat"><div class="ss-value">0.7%</div><div class="ss-label">欺诈率</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>欺诈预警案件</h3>
                <button class="btn btn-danger btn-sm"><i class="fas fa-flag"></i> 手动标记</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['预警编号', '案件号', '被保人', '预警类型', '风险评分', '预警原因', '状态', '预警时间'],
                    [
                        ['FWA20260213001', 'CL20260213003', '刘建华', '<span class="tag tag-red">高风险</span>', '<span class="risk-indicator risk-high">92分</span>', '短期内频繁理赔，就诊记录异常', '<span class="tag tag-orange">调查中</span>', '2026-02-13'],
                        ['FWA20260212003', 'CL20260208015', '匿名举报', '<span class="tag tag-red">高风险</span>', '<span class="risk-indicator risk-high">88分</span>', '伪造住院证明嫌疑', '<span class="tag tag-blue">已立案</span>', '2026-02-12'],
                        ['FWA20260210005', 'CL20260205008', '周建国', '<span class="tag tag-orange">中风险</span>', '<span class="risk-indicator risk-medium">65分</span>', '手术费用异常偏高', '<span class="tag tag-orange">调查中</span>', '2026-02-10'],
                        ['FWA20260208002', 'CL20260201018', '陈某某', '<span class="tag tag-red">高风险</span>', '<span class="risk-indicator risk-high">95分</span>', '投保后短期内重疾理赔', '<span class="tag tag-red">确认欺诈</span>', '2026-02-08'],
                    ],
                    '<button class="btn btn-text btn-sm">调查</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>
    `);
}

// 黑名单管理
function renderClaimBlacklist() {
    return renderGenericPage('黑名单管理', '管理理赔欺诈黑名单和高风险人员库', ['理赔精算', '黑名单管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-ban"></i></div>
                <div class="stat-content"><div class="stat-label">黑名单总数</div><div class="stat-value">256</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-user-xmark"></i></div>
                <div class="stat-content"><div class="stat-label">个人黑名单</div><div class="stat-value">198</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-hospital"></i></div>
                <div class="stat-content"><div class="stat-label">机构黑名单</div><div class="stat-value">45</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-user-doctor"></i></div>
                <div class="stat-content"><div class="stat-label">供应商黑名单</div><div class="stat-value">13</div></div>
            </div>
        </div>

        <div class="filter-bar">
            <span class="filter-label">类型：</span>
            <select class="form-select" style="width:120px">
                <option>全部</option><option>个人</option><option>机构</option><option>供应商</option>
            </select>
            <span class="filter-label">原因：</span>
            <select class="form-select" style="width:150px">
                <option>全部</option><option>欺诈</option><option>恶意理赔</option><option>信息造假</option>
            </select>
            <input type="text" class="form-input" placeholder="搜索名称/证件号" style="width:200px">
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
            <button class="btn btn-danger btn-sm" style="margin-left:auto"><i class="fas fa-plus"></i> 添加黑名单</button>
        </div>

        <div class="card">
            <div class="card-header"><h3>黑名单列表</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['编号', '名称', '类型', '证件号', '加入原因', '关联案件', '状态', '加入日期'],
                    [
                        ['BL001', '陈某某', '<span class="tag tag-red">个人</span>', '310***1234', '伪造理赔材料', 'CL20260201018', '<span class="tag tag-red">永久</span>', '2026-02-08'],
                        ['BL002', '某某诊所', '<span class="tag tag-orange">机构</span>', '91310***', '虚开诊断证明', 'FWA20260110005', '<span class="tag tag-red">永久</span>', '2026-01-15'],
                        ['BL003', '张某', '<span class="tag tag-red">个人</span>', '420***5678', '恶意重复理赔', 'CL20251220008', '<span class="tag tag-orange">3年</span>', '2025-12-25'],
                        ['BL004', '某药房', '<span class="tag tag-purple">供应商</span>', '91420***', '虚假发票', 'FWA20251205003', '<span class="tag tag-red">永久</span>', '2025-12-10'],
                    ],
                    '<button class="btn btn-text btn-sm">详情</button><button class="btn btn-text btn-sm text-danger">移除</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 26, 256)}
            </div>
        </div>
    `);
}
