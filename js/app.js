// ========== App Core ==========

// Navigation state
let currentPage = 'dashboard';

// Navigate to a page
function navigateTo(page) {
    currentPage = page;
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });
    
    // Render page content
    renderPage(page);
}

// Page router
function renderPage(page) {
    const content = document.getElementById('content');
    
    const pageMap = {
        'dashboard': renderDashboard,
        'workbench': renderWorkbench,
        'policy-issue': renderPolicyIssue,
        'policy-maintain': renderPolicyMaintain,
        'policy-benefit': renderPolicyBenefit,
        'policy-renewal': renderPolicyRenewal,
        'policy-terminate': renderPolicyTerminate,
        'policy-reinstate': renderPolicyReinstate,
        'uw-collect': renderUWCollect,
        'uw-review': renderUWReview,
        'uw-premium': renderUWPremium,
        'uw-underwrite': renderUWUnderwrite,
        'uw-rules': renderUWRules,
        'claim-register': renderClaimRegister,
        'claim-assess': renderClaimAssess,
        'claim-settle': renderClaimSettle,
        'claim-reserve': renderClaimReserve,
        'claim-fwa': renderClaimFWA,
        'claim-blacklist': renderClaimBlacklist,
        'acct-product': renderAcctProduct,
        'acct-policy': renderAcctPolicy,
        'acct-payment': renderAcctPayment,
        'acct-payout': renderAcctPayout,
        'acct-invest': renderAcctInvest,
        'acct-employee': renderAcctEmployee,
        'cs-consult': renderCSConsult,
        'cs-complaint': renderCSComplaint,
        'cs-vas': renderCSVas,
        'cs-experience': renderCSExperience,
        'sys-workflow': renderSysWorkflow,
        'sys-risk': renderSysRisk,
        'sys-data': renderSysData,
        'sys-report': renderSysReport,
        'sys-rules': renderSysRules,
    };
    
    const renderer = pageMap[page];
    if (renderer) {
        content.innerHTML = '';
        content.innerHTML = renderer();
        content.scrollTop = 0;
        
        // Post-render hooks
        if (page === 'dashboard') {
            initDashboardCharts();
        }
    }
}

// Helper: generate table rows
function generateTableHTML(headers, rows, actions) {
    let html = '<div class="table-wrapper"><table><thead><tr>';
    headers.forEach(h => {
        html += `<th>${h}</th>`;
    });
    if (actions) html += '<th style="width:120px">操作</th>';
    html += '</tr></thead><tbody>';
    
    rows.forEach(row => {
        html += '<tr>';
        row.forEach(cell => {
            html += `<td>${cell}</td>`;
        });
        if (actions) {
            html += `<td>${actions}</td>`;
        }
        html += '</tr>';
    });
    
    html += '</tbody></table></div>';
    return html;
}

// Helper: pagination HTML
function paginationHTML(current, total, totalItems) {
    return `
        <div class="pagination">
            <div class="pagination-info">共 <strong>${totalItems}</strong> 条记录，第 ${current}/${total} 页</div>
            <div class="pagination-btns">
                <button class="pagination-btn"><i class="fas fa-chevron-left"></i></button>
                ${Array.from({length: Math.min(total, 5)}, (_, i) => 
                    `<button class="pagination-btn ${i + 1 === current ? 'active' : ''}">${i + 1}</button>`
                ).join('')}
                ${total > 5 ? '<button class="pagination-btn">...</button><button class="pagination-btn">' + total + '</button>' : ''}
                <button class="pagination-btn"><i class="fas fa-chevron-right"></i></button>
            </div>
        </div>
    `;
}

// Render workbench
function renderWorkbench() {
    return `
        <div class="page-header">
            <div class="breadcrumb">
                <a href="#" onclick="navigateTo('dashboard')">首页</a>
                <i class="fas fa-chevron-right"></i>
                <span>工作台管理</span>
            </div>
            <h1>工作台管理</h1>
            <p>集中管理您的待办任务、工作流程和个人工作台</p>
        </div>
        
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-clock"></i></div>
                <div class="stat-content">
                    <div class="stat-label">待处理任务</div>
                    <div class="stat-value">28</div>
                    <div class="stat-change up"><i class="fas fa-arrow-up"></i> 较昨日+3</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-exclamation-circle"></i></div>
                <div class="stat-content">
                    <div class="stat-label">紧急任务</div>
                    <div class="stat-value">5</div>
                    <div class="stat-change down"><i class="fas fa-arrow-down"></i> 较昨日-2</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
                <div class="stat-content">
                    <div class="stat-label">今日已完成</div>
                    <div class="stat-value">12</div>
                    <div class="stat-change up"><i class="fas fa-arrow-up"></i> 效率提升15%</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-hourglass-half"></i></div>
                <div class="stat-content">
                    <div class="stat-label">平均处理时长</div>
                    <div class="stat-value">2.4h</div>
                    <div class="stat-change up"><i class="fas fa-arrow-down"></i> 缩短0.3h</div>
                </div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3><i class="fas fa-list-check" style="margin-right:8px;color:var(--primary)"></i>待办任务队列</h3>
                <div class="btn-group">
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-filter"></i> 筛选</button>
                    <button class="btn btn-primary btn-sm"><i class="fas fa-refresh"></i> 刷新</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['任务编号', '任务类型', '关联单号', '客户名称', '优先级', '状态', '创建时间'],
                    [
                        ['T20260213001', '<span class="tag tag-blue">核保审批</span>', 'UW20260128003', '张三', '<span class="tag tag-red">紧急</span>', '<span class="tag tag-orange">处理中</span>', '2026-02-13 09:30'],
                        ['T20260213002', '<span class="tag tag-green">保全变更</span>', 'PS20260210015', '李四集团', '<span class="tag tag-orange">高</span>', '<span class="tag tag-blue">待处理</span>', '2026-02-13 09:15'],
                        ['T20260213003', '<span class="tag tag-purple">理赔审核</span>', 'CL20260205008', '王五', '<span class="tag tag-orange">高</span>', '<span class="tag tag-blue">待处理</span>', '2026-02-13 08:45'],
                        ['T20260213004', '<span class="tag tag-blue">保单签发</span>', 'PI20260212020', '赵六科技', '<span class="tag tag-gray">普通</span>', '<span class="tag tag-blue">待处理</span>', '2026-02-13 08:30'],
                        ['T20260213005', '<span class="tag tag-green">续期提醒</span>', 'RN20260301001', '钱七贸易', '<span class="tag tag-gray">普通</span>', '<span class="tag tag-blue">待处理</span>', '2026-02-12 17:00'],
                    ],
                    '<button class="btn btn-text btn-sm"><i class="fas fa-play"></i> 处理</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 6, 28)}
            </div>
        </div>
    `;
}

// Utility render functions for placeholder pages
function renderGenericPage(title, subtitle, breadcrumbs, contentHTML) {
    return `
        <div class="page-header">
            <div class="breadcrumb">
                <a href="#" onclick="navigateTo('dashboard')">首页</a>
                ${breadcrumbs.map(b => `<i class="fas fa-chevron-right"></i><span>${b}</span>`).join('')}
            </div>
            <div class="page-header-actions">
                <div>
                    <h1>${title}</h1>
                    <p>${subtitle}</p>
                </div>
            </div>
        </div>
        ${contentHTML}
    `;
}

// System pages (simplified)
function renderSysWorkflow() {
    return renderGenericPage('业务流程管理', '配置和管理业务流程引擎', ['系统支撑', '业务流程管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-diagram-project"></i></div>
                <div class="stat-content"><div class="stat-label">活跃流程</div><div class="stat-value">45</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-play"></i></div>
                <div class="stat-content"><div class="stat-label">运行中实例</div><div class="stat-value">1,238</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-pause"></i></div>
                <div class="stat-content"><div class="stat-label">挂起实例</div><div class="stat-value">23</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-bug"></i></div>
                <div class="stat-content"><div class="stat-label">异常实例</div><div class="stat-value">5</div></div>
            </div>
        </div>
        <div class="card">
            <div class="card-header"><h3>流程列表</h3><button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建流程</button></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['流程名称', '流程类型', '版本', '实例数', '状态', '更新时间'],
                    [
                        ['投保核保流程', '<span class="tag tag-blue">核保</span>', 'V3.2', '456', '<span class="tag tag-green">已发布</span>', '2026-02-10'],
                        ['理赔审核流程', '<span class="tag tag-purple">理赔</span>', 'V2.8', '312', '<span class="tag tag-green">已发布</span>', '2026-02-08'],
                        ['保全变更流程', '<span class="tag tag-orange">保全</span>', 'V4.1', '278', '<span class="tag tag-green">已发布</span>', '2026-02-05'],
                        ['保单签发流程', '<span class="tag tag-blue">签发</span>', 'V2.0', '192', '<span class="tag tag-green">已发布</span>', '2026-01-28'],
                    ],
                    '<button class="btn btn-text btn-sm">编辑</button><button class="btn btn-text btn-sm">查看</button>'
                )}
            </div>
        </div>
    `);
}

function renderSysRisk() {
    return renderGenericPage('风险管理', '监控和管理业务风险指标', ['系统支撑', '风险管理'], `
        <div class="summary-box">
            <h3>风险概览</h3>
            <div class="summary-stats">
                <div class="summary-stat"><div class="ss-value">92</div><div class="ss-label">风险评分</div></div>
                <div class="summary-stat"><div class="ss-value">3</div><div class="ss-label">高风险预警</div></div>
                <div class="summary-stat"><div class="ss-value">15</div><div class="ss-label">待跟踪项</div></div>
                <div class="summary-stat"><div class="ss-value">98.5%</div><div class="ss-label">合规率</div></div>
            </div>
        </div>
        <div class="card">
            <div class="card-header"><h3>风险事件列表</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['事件编号', '风险类型', '风险等级', '描述', '状态', '发现时间'],
                    [
                        ['RK20260213001', '操作风险', '<span class="risk-indicator risk-high">高</span>', '异常大额理赔频率上升', '<span class="tag tag-orange">跟踪中</span>', '2026-02-13'],
                        ['RK20260212005', '合规风险', '<span class="risk-indicator risk-medium">中</span>', '部分产品信息披露不完整', '<span class="tag tag-blue">处理中</span>', '2026-02-12'],
                        ['RK20260210003', '信用风险', '<span class="risk-indicator risk-low">低</span>', '个别供应商信用评级下调', '<span class="tag tag-green">已解决</span>', '2026-02-10'],
                    ],
                    '<button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>
    `);
}

function renderSysData() {
    return renderGenericPage('数据分析', '业务数据可视化分析与报告', ['系统支撑', '数据分析'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-database"></i></div>
                <div class="stat-content"><div class="stat-label">数据总量</div><div class="stat-value">2.8TB</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-chart-bar"></i></div>
                <div class="stat-content"><div class="stat-label">分析报告</div><div class="stat-value">156</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-robot"></i></div>
                <div class="stat-content"><div class="stat-label">AI模型</div><div class="stat-value">12</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-clock-rotate-left"></i></div>
                <div class="stat-content"><div class="stat-label">定时任务</div><div class="stat-value">34</div></div>
            </div>
        </div>
        <div class="card">
            <div class="card-header"><h3>最近报告</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['报告名称', '类型', '周期', '最近运行', '状态'],
                    [
                        ['月度理赔分析报告', '<span class="tag tag-blue">理赔</span>', '月度', '2026-02-01', '<span class="tag tag-green">已完成</span>'],
                        ['核保通过率分析', '<span class="tag tag-purple">核保</span>', '周', '2026-02-10', '<span class="tag tag-green">已完成</span>'],
                        ['保费收入趋势分析', '<span class="tag tag-orange">财务</span>', '日', '2026-02-13', '<span class="tag tag-blue">运行中</span>'],
                        ['客户满意度调查', '<span class="tag tag-green">客服</span>', '季度', '2026-01-15', '<span class="tag tag-green">已完成</span>'],
                    ],
                    '<button class="btn btn-text btn-sm">查看</button><button class="btn btn-text btn-sm">下载</button>'
                )}
            </div>
        </div>
    `);
}

function renderSysReport() {
    return renderGenericPage('报表管理', '报表配置、生成与导出', ['系统支撑', '报表管理'], `
        <div class="filter-bar">
            <span class="filter-label">报表类型：</span>
            <select class="form-select" style="width:150px">
                <option>全部</option><option>业务报表</option><option>财务报表</option><option>监管报表</option>
            </select>
            <span class="filter-label">时间范围：</span>
            <input type="date" class="form-input" style="width:150px" value="2026-01-01">
            <span>至</span>
            <input type="date" class="form-input" style="width:150px" value="2026-02-13">
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
        </div>
        <div class="card">
            <div class="card-header"><h3>报表列表</h3><button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建报表</button></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['报表名称', '类型', '生成方式', '格式', '最近生成', '状态'],
                    [
                        ['月度保费收入报表', '<span class="tag tag-blue">财务</span>', '自动', 'Excel', '2026-02-01', '<span class="tag tag-green">正常</span>'],
                        ['理赔明细报表', '<span class="tag tag-purple">业务</span>', '手动', 'PDF', '2026-02-12', '<span class="tag tag-green">正常</span>'],
                        ['偿付能力报告', '<span class="tag tag-red">监管</span>', '自动', 'PDF', '2026-01-31', '<span class="tag tag-green">正常</span>'],
                        ['客户投诉统计', '<span class="tag tag-orange">客服</span>', '自动', 'Excel', '2026-02-10', '<span class="tag tag-green">正常</span>'],
                    ],
                    '<button class="btn btn-text btn-sm">生成</button><button class="btn btn-text btn-sm">下载</button>'
                )}
            </div>
        </div>
    `);
}

function renderSysRules() {
    return renderGenericPage('规则管理', '业务规则引擎配置与管理', ['系统支撑', '规则管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-gavel"></i></div>
                <div class="stat-content"><div class="stat-label">规则总数</div><div class="stat-value">328</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check"></i></div>
                <div class="stat-content"><div class="stat-label">已启用</div><div class="stat-value">295</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-pause"></i></div>
                <div class="stat-content"><div class="stat-label">已停用</div><div class="stat-value">33</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待审核</div><div class="stat-value">8</div></div>
            </div>
        </div>
        <div class="card">
            <div class="card-header"><h3>规则列表</h3><button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建规则</button></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['规则编号', '规则名称', '所属模块', '类型', '版本', '状态', '更新时间'],
                    [
                        ['R001', '保费规则', '<span class="tag tag-blue">核保</span>', '计算规则', 'V2.3', '<span class="tag tag-green">启用</span>', '2026-02-10'],
                        ['R002', '最低支付规则', '<span class="tag tag-purple">理赔</span>', '业务规则', 'V1.8', '<span class="tag tag-green">启用</span>', '2026-02-08'],
                        ['R003', '归属规则', '<span class="tag tag-orange">账户</span>', '分配规则', 'V3.0', '<span class="tag tag-green">启用</span>', '2026-02-05'],
                        ['R004', '缴费规则', '<span class="tag tag-blue">缴费</span>', '业务规则', 'V1.5', '<span class="tag tag-green">启用</span>', '2026-01-28'],
                    ],
                    '<button class="btn btn-text btn-sm">编辑</button><button class="btn btn-text btn-sm">历史</button>'
                )}
            </div>
        </div>
    `);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('dashboard');
});
