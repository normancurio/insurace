// ========== Customer Service Module ==========

// 咨询受托
function renderCSConsult() {
    return renderGenericPage('咨询受托', '客户咨询受理和专业托管服务', ['客户服务', '咨询受托'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-headset"></i></div>
                <div class="stat-content"><div class="stat-label">本月咨询量</div><div class="stat-value">2,856</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待处理</div><div class="stat-value">28</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
                <div class="stat-content"><div class="stat-label">满意度</div><div class="stat-value">96.5%</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-stopwatch"></i></div>
                <div class="stat-content"><div class="stat-label">平均响应时长</div><div class="stat-value">3.2min</div></div>
            </div>
        </div>

        <div class="filter-bar">
            <span class="filter-label">咨询渠道：</span>
            <select class="form-select" style="width:120px">
                <option>全部</option><option>电话</option><option>在线</option><option>邮件</option><option>APP</option>
            </select>
            <span class="filter-label">咨询类型：</span>
            <select class="form-select" style="width:130px">
                <option>全部</option><option>保单查询</option><option>理赔咨询</option><option>缴费咨询</option><option>产品咨询</option><option>其他</option>
            </select>
            <span class="filter-label">状态：</span>
            <select class="form-select" style="width:100px">
                <option>全部</option><option>处理中</option><option>已完成</option>
            </select>
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>咨询工单列表</h3>
                <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建工单</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['工单号', '客户名称', '咨询类型', '渠道', '咨询摘要', '处理人', '状态', '创建时间'],
                    [
                        ['CS20260213015', '张明华', '<span class="tag tag-blue">保单查询</span>', '电话', '查询保单P20260212016的保障范围', '李婷', '<span class="tag tag-orange">处理中</span>', '2026-02-13 10:15'],
                        ['CS20260213012', '恒通集团HR', '<span class="tag tag-green">员工变更</span>', '邮件', '咨询批量员工增减操作流程', '王强', '<span class="tag tag-blue">待分配</span>', '2026-02-13 09:45'],
                        ['CS20260213008', '刘芳芳', '<span class="tag tag-purple">理赔咨询</span>', '在线', '咨询高端医疗险海外就医理赔流程', '赵敏', '<span class="tag tag-orange">处理中</span>', '2026-02-13 09:20'],
                        ['CS20260213005', '李建国', '<span class="tag tag-orange">缴费咨询</span>', 'APP', '咨询缴费方式变更为银行代扣', '张伟', '<span class="tag tag-green">已完成</span>', '2026-02-13 08:50'],
                        ['CS20260212028', '华科技术', '<span class="tag tag-blue">产品咨询</span>', '电话', '咨询企业补充医疗险升级方案', '李婷', '<span class="tag tag-green">已完成</span>', '2026-02-12 16:30'],
                        ['CS20260212025', '赵敏', '<span class="tag tag-red">投诉</span>', '电话', '理赔进度不满意，要求加急处理', '主管-孙华', '<span class="tag tag-red">升级处理</span>', '2026-02-12 15:00'],
                    ],
                    '<button class="btn btn-text btn-sm">处理</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 286, 2856)}
            </div>
        </div>
    `);
}

// 投诉管理
function renderCSComplaint() {
    return renderGenericPage('投诉管理', '客户投诉受理、跟踪和处理', ['客户服务', '投诉管理'], `
        <div class="summary-box" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
            <h3>投诉概览</h3>
            <div class="summary-stats">
                <div class="summary-stat"><div class="ss-value">45</div><div class="ss-label">本月投诉量</div></div>
                <div class="summary-stat"><div class="ss-value">12</div><div class="ss-label">处理中</div></div>
                <div class="summary-stat"><div class="ss-value">92.3%</div><div class="ss-label">解决率</div></div>
                <div class="summary-stat"><div class="ss-value">2.8天</div><div class="ss-label">平均处理时长</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>投诉工单列表</h3>
                <button class="btn btn-warning btn-sm"><i class="fas fa-plus"></i> 登记投诉</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['投诉编号', '客户名称', '投诉类型', '投诉渠道', '投诉内容摘要', '严重程度', '状态', '投诉时间'],
                    [
                        ['CP20260213003', '赵敏', '<span class="tag tag-orange">理赔时效</span>', '电话', '理赔案件CL20260205008超过承诺时效未处理', '<span class="tag tag-red">严重</span>', '<span class="tag tag-red">升级处理</span>', '2026-02-13'],
                        ['CP20260212008', '王建国', '<span class="tag tag-blue">服务态度</span>', '在线', '客服人员解答不专业', '<span class="tag tag-orange">一般</span>', '<span class="tag tag-orange">处理中</span>', '2026-02-12'],
                        ['CP20260210005', '华信集团', '<span class="tag tag-purple">缴费问题</span>', '邮件', '银行代扣失败但未及时通知', '<span class="tag tag-orange">一般</span>', '<span class="tag tag-blue">已回复</span>', '2026-02-10'],
                        ['CP20260208003', '李明', '<span class="tag tag-green">保全效率</span>', 'APP', '保全变更申请处理过慢', '<span class="tag tag-gray">轻微</span>', '<span class="tag tag-green">已解决</span>', '2026-02-08'],
                    ],
                    '<button class="btn btn-text btn-sm">处理</button><button class="btn btn-text btn-sm">跟踪</button>'
                )}
            </div>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header"><h3>投诉类型分布</h3></div>
                <div class="card-body">
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">理赔时效</span><span style="font-size:13px;font-weight:600">35%</span></div>
                        <div class="progress-bar"><div class="progress-fill red" style="width:35%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">服务态度</span><span style="font-size:13px;font-weight:600">25%</span></div>
                        <div class="progress-bar"><div class="progress-fill orange" style="width:25%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">缴费问题</span><span style="font-size:13px;font-weight:600">20%</span></div>
                        <div class="progress-bar"><div class="progress-fill blue" style="width:20%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">保全效率</span><span style="font-size:13px;font-weight:600">12%</span></div>
                        <div class="progress-bar"><div class="progress-fill green" style="width:12%"></div></div>
                    </div>
                    <div>
                        <div class="flex-between mb-8"><span style="font-size:13px">其他</span><span style="font-size:13px;font-weight:600">8%</span></div>
                        <div class="progress-bar"><div class="progress-fill" style="width:8%;background:var(--info)"></div></div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><h3>投诉处理时效</h3></div>
                <div class="card-body" style="padding:8px 20px;">
                    <ul class="task-list">
                        <li class="task-item">
                            <div class="task-priority high"></div>
                            <div class="task-info">
                                <div class="task-title">CP20260213003 已超过24小时SLA</div>
                                <div class="task-meta">需升级至部门主管 · 赵敏</div>
                            </div>
                            <span class="tag tag-red">超时</span>
                        </li>
                        <li class="task-item">
                            <div class="task-priority medium"></div>
                            <div class="task-info">
                                <div class="task-title">CP20260212008 距SLA还剩12小时</div>
                                <div class="task-meta">王建国 · 服务态度</div>
                            </div>
                            <span class="tag tag-orange">预警</span>
                        </li>
                        <li class="task-item">
                            <div class="task-priority low"></div>
                            <div class="task-info">
                                <div class="task-title">CP20260210005 已发送回复邮件</div>
                                <div class="task-meta">华信集团 · 等待确认</div>
                            </div>
                            <span class="tag tag-blue">跟踪中</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    `);
}

// 增值服务
function renderCSVas() {
    return renderGenericPage('增值服务', '健康管理、就医绿通、体检等增值服务管理', ['客户服务', '增值服务'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-star"></i></div>
                <div class="stat-content"><div class="stat-label">增值服务总数</div><div class="stat-value">12</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-users"></i></div>
                <div class="stat-content"><div class="stat-label">本月使用人次</div><div class="stat-value">1,856</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-heart"></i></div>
                <div class="stat-content"><div class="stat-label">满意度</div><div class="stat-value">97.2%</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-hand-holding-medical"></i></div>
                <div class="stat-content"><div class="stat-label">合作供应商</div><div class="stat-value">86</div></div>
            </div>
        </div>

        <div class="account-panels" style="grid-template-columns: repeat(4, 1fr);">
            <div class="account-panel">
                <div class="ap-icon" style="background:var(--primary-light);color:var(--primary)"><i class="fas fa-stethoscope"></i></div>
                <div class="ap-title">在线问诊</div>
                <div class="ap-desc">7×24小时在线医生咨询</div>
                <div class="ap-count">856人次/月</div>
            </div>
            <div class="account-panel">
                <div class="ap-icon" style="background:var(--success-light);color:var(--success)"><i class="fas fa-hospital"></i></div>
                <div class="ap-title">就医绿通</div>
                <div class="ap-desc">三甲医院专家预约通道</div>
                <div class="ap-count">125人次/月</div>
            </div>
            <div class="account-panel">
                <div class="ap-icon" style="background:var(--secondary-light);color:var(--secondary)"><i class="fas fa-microscope"></i></div>
                <div class="ap-title">健康体检</div>
                <div class="ap-desc">年度健康体检套餐</div>
                <div class="ap-count">580人次/月</div>
            </div>
            <div class="account-panel">
                <div class="ap-icon" style="background:var(--info-light);color:var(--info)"><i class="fas fa-heartbeat"></i></div>
                <div class="ap-title">健康管理</div>
                <div class="ap-desc">个性化健康管理方案</div>
                <div class="ap-count">295人次/月</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>增值服务使用记录</h3>
                <button class="btn btn-secondary btn-sm"><i class="fas fa-file-export"></i> 导出报表</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['记录编号', '客户名称', '服务类型', '服务内容', '服务供应商', '状态', '使用日期'],
                    [
                        ['VAS20260213008', '刘芳芳', '<span class="tag tag-blue">在线问诊</span>', '皮肤科咨询', '平安好医生', '<span class="tag tag-green">已完成</span>', '2026-02-13'],
                        ['VAS20260213005', '张明华', '<span class="tag tag-green">就医绿通</span>', '心血管专家预约', '北京协和医院', '<span class="tag tag-orange">预约中</span>', '2026-02-13'],
                        ['VAS20260212015', '恒通集团', '<span class="tag tag-orange">健康体检</span>', '年度团体体检(50人)', '美年大健康', '<span class="tag tag-blue">执行中</span>', '2026-02-12'],
                        ['VAS20260210008', '李建国', '<span class="tag tag-purple">健康管理</span>', '糖尿病管理计划', '微医', '<span class="tag tag-green">进行中</span>', '2026-02-10'],
                    ],
                    '<button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>
    `);
}

// 客户体验管理
function renderCSExperience() {
    return renderGenericPage('客户体验管理', '客户满意度调查、NPS评分和体验优化', ['客户服务', '客户体验管理'], `
        <div class="summary-box" style="background: linear-gradient(135deg, #6366f1, #818cf8);">
            <h3>客户体验指标</h3>
            <div class="summary-stats">
                <div class="summary-stat"><div class="ss-value">96.5%</div><div class="ss-label">客户满意度</div></div>
                <div class="summary-stat"><div class="ss-value">+62</div><div class="ss-label">NPS评分</div></div>
                <div class="summary-stat"><div class="ss-value">92.8%</div><div class="ss-label">续保率</div></div>
                <div class="summary-stat"><div class="ss-value">3.2min</div><div class="ss-label">平均响应时间</div></div>
            </div>
        </div>

        <div class="kpi-grid">
            <div class="kpi-card">
                <div class="kpi-value text-success">98.5%</div>
                <div class="kpi-label">保单签发满意度</div>
                <div class="kpi-trend text-success">↑ 1.2%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value text-primary">95.2%</div>
                <div class="kpi-label">核保流程满意度</div>
                <div class="kpi-trend text-success">↑ 0.8%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value" style="color:var(--warning)">88.5%</div>
                <div class="kpi-label">理赔服务满意度</div>
                <div class="kpi-trend text-danger">↓ 2.1%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value text-success">97.8%</div>
                <div class="kpi-label">客服热线满意度</div>
                <div class="kpi-trend text-success">↑ 0.5%</div>
            </div>
            <div class="kpi-card">
                <div class="kpi-value text-primary">94.3%</div>
                <div class="kpi-label">增值服务满意度</div>
                <div class="kpi-trend text-success">↑ 3.2%</div>
            </div>
        </div>

        <div class="grid-2" style="margin-top:24px;">
            <div class="card">
                <div class="card-header"><h3>客户忠诚度分析</h3></div>
                <div class="card-body">
                    <div style="margin-bottom:16px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">忠诚客户 (5年以上)</span><span style="font-size:13px;font-weight:600">3,856 (30%)</span></div>
                        <div class="progress-bar"><div class="progress-fill blue" style="width:30%"></div></div>
                    </div>
                    <div style="margin-bottom:16px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">稳定客户 (3-5年)</span><span style="font-size:13px;font-weight:600">4,520 (35%)</span></div>
                        <div class="progress-bar"><div class="progress-fill green" style="width:35%"></div></div>
                    </div>
                    <div style="margin-bottom:16px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">新客户 (1-3年)</span><span style="font-size:13px;font-weight:600">3,214 (25%)</span></div>
                        <div class="progress-bar"><div class="progress-fill orange" style="width:25%"></div></div>
                    </div>
                    <div>
                        <div class="flex-between mb-8"><span style="font-size:13px">试用客户 (<1年)</span><span style="font-size:13px;font-weight:600">1,270 (10%)</span></div>
                        <div class="progress-bar"><div class="progress-fill" style="width:10%;background:var(--info)"></div></div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><h3>最近满意度调查</h3></div>
                <div class="card-body" style="padding:0;">
                    ${generateTableHTML(
                        ['调查名称', '目标群体', '回收率', '满意度', '时间'],
                        [
                            ['Q1理赔服务满意度', '理赔客户', '68%', '88.5%', '2026-02'],
                            ['年度综合满意度', '全量客户', '42%', '96.5%', '2026-01'],
                            ['增值服务体验调查', 'VIP客户', '75%', '94.3%', '2026-01'],
                            ['新客户入职体验', '新客户', '82%', '97.2%', '2025-12'],
                        ],
                        '<button class="btn btn-text btn-sm">查看</button>'
                    )}
                </div>
            </div>
        </div>
    `);
}
