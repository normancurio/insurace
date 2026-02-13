// ========== Underwriting Module ==========

// 投保信息收集
function renderUWCollect() {
    return renderGenericPage('投保信息收集', '收集和管理投保人、被保人的基本信息和健康告知', ['核保管理', '投保信息收集'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-clipboard-list"></i></div>
                <div class="stat-content"><div class="stat-label">本月投保申请</div><div class="stat-value">1,352</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-edit"></i></div>
                <div class="stat-content"><div class="stat-label">信息待补充</div><div class="stat-value">68</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check"></i></div>
                <div class="stat-content"><div class="stat-label">已提交核保</div><div class="stat-value">1,256</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-times"></i></div>
                <div class="stat-content"><div class="stat-label">已退回</div><div class="stat-value">28</div></div>
            </div>
        </div>

        <!-- 投保流程步骤 -->
        <div class="card mb-24">
            <div class="card-header"><h3>投保流程</h3></div>
            <div class="card-body">
                <div class="workflow-steps">
                    <div class="workflow-step done">
                        <div class="ws-icon"><i class="fas fa-check"></i></div>
                        <div class="ws-label">基本信息录入</div>
                    </div>
                    <div class="workflow-step done">
                        <div class="ws-icon"><i class="fas fa-check"></i></div>
                        <div class="ws-label">健康告知</div>
                    </div>
                    <div class="workflow-step current">
                        <div class="ws-icon"><i class="fas fa-file-lines"></i></div>
                        <div class="ws-label">资料上传</div>
                    </div>
                    <div class="workflow-step">
                        <div class="ws-icon"><i class="fas fa-user-check"></i></div>
                        <div class="ws-label">资格审核</div>
                    </div>
                    <div class="workflow-step">
                        <div class="ws-icon"><i class="fas fa-calculator"></i></div>
                        <div class="ws-label">保费测算</div>
                    </div>
                    <div class="workflow-step">
                        <div class="ws-icon"><i class="fas fa-stamp"></i></div>
                        <div class="ws-label">核保审批</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>投保申请列表</h3>
                <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建投保</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['申请编号', '投保人', '被保人/人数', '产品类型', '健康告知', '资料状态', '申请状态', '提交日期'],
                    [
                        ['AP20260213005', '恒通集团', '团体(450人)', '<span class="tag tag-blue">团体医疗</span>', '<span class="tag tag-green">已完成</span>', '<span class="tag tag-orange">待补充</span>', '<span class="tag tag-blue">收集中</span>', '2026-02-13'],
                        ['AP20260213003', '李明华', '李明华', '<span class="tag tag-green">养老年金</span>', '<span class="tag tag-green">已完成</span>', '<span class="tag tag-green">齐全</span>', '<span class="tag tag-green">已提交</span>', '2026-02-13'],
                        ['AP20260212018', '张建设', '张建设', '<span class="tag tag-purple">高端医疗</span>', '<span class="tag tag-orange">待完善</span>', '<span class="tag tag-orange">待补充</span>', '<span class="tag tag-orange">信息待补充</span>', '2026-02-12'],
                        ['AP20260212015', '国泰科技', '团体(120人)', '<span class="tag tag-blue">补充医疗</span>', '<span class="tag tag-green">已完成</span>', '<span class="tag tag-green">齐全</span>', '<span class="tag tag-green">已提交</span>', '2026-02-12'],
                        ['AP20260211010', '王芳', '王芳', '<span class="tag tag-orange">意健险</span>', '<span class="tag tag-red">异常</span>', '<span class="tag tag-red">缺失</span>', '<span class="tag tag-red">已退回</span>', '2026-02-11'],
                    ],
                    '<button class="btn btn-text btn-sm">编辑</button><button class="btn btn-text btn-sm">提交</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 136, 1352)}
            </div>
        </div>
    `);
}

// 资格审核
function renderUWReview() {
    return renderGenericPage('资格审核', '审核投保人资格条件，验证信息真实性', ['核保管理', '资格审核'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-user-check"></i></div>
                <div class="stat-content"><div class="stat-label">待审核</div><div class="stat-value">86</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-circle-check"></i></div>
                <div class="stat-content"><div class="stat-label">审核通过</div><div class="stat-value">1,185</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-circle-xmark"></i></div>
                <div class="stat-content"><div class="stat-label">审核拒绝</div><div class="stat-value">45</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-stopwatch"></i></div>
                <div class="stat-content"><div class="stat-label">平均审核时长</div><div class="stat-value">4.2h</div></div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>资格审核队列</h3>
                <div class="btn-group">
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-filter"></i> 筛选</button>
                    <button class="btn btn-success btn-sm"><i class="fas fa-check-double"></i> 批量通过</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['审核编号', '投保申请', '投保人', '产品', '投保类型', '风险等级', '状态', '提交时间'],
                    [
                        ['QR20260213008', 'AP20260213005', '恒通集团', '团体医疗A款', '<span class="tag tag-blue">团体</span>', '<span class="risk-indicator risk-medium">中</span>', '<span class="tag tag-orange">待审核</span>', '2026-02-13 09:30'],
                        ['QR20260213005', 'AP20260212018', '张建设', '高端医疗险', '<span class="tag tag-green">个人</span>', '<span class="risk-indicator risk-high">高</span>', '<span class="tag tag-orange">待审核</span>', '2026-02-13 08:15'],
                        ['QR20260213003', 'AP20260212015', '国泰科技', '补充医疗B款', '<span class="tag tag-blue">团体</span>', '<span class="risk-indicator risk-low">低</span>', '<span class="tag tag-blue">审核中</span>', '2026-02-12 16:00'],
                        ['QR20260212010', 'AP20260212010', '李明华', '养老年金', '<span class="tag tag-green">个人</span>', '<span class="risk-indicator risk-low">低</span>', '<span class="tag tag-green">已通过</span>', '2026-02-12 14:30'],
                    ],
                    '<button class="btn btn-text btn-sm">审核</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 9, 86)}
            </div>
        </div>
    `);
}

// 保费测算
function renderUWPremium() {
    return renderGenericPage('保费测算', '根据投保信息和精算模型计算保费', ['核保管理', '保费测算'], `
        <div class="card mb-24">
            <div class="card-header"><h3>保费测算工具</h3></div>
            <div class="card-body">
                <div class="form-row" style="grid-template-columns: repeat(4, 1fr);">
                    <div class="form-group">
                        <label class="form-label">产品类型 <span class="required">*</span></label>
                        <select class="form-select">
                            <option>请选择产品</option>
                            <option>医疗保险(费用型)A款</option>
                            <option>医疗保险(基金型)B款</option>
                            <option>养老保险(分红型)</option>
                            <option>养老保险(万能型)</option>
                            <option>意健险(税优版)</option>
                            <option>高端医疗保险</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">投保类型 <span class="required">*</span></label>
                        <select class="form-select">
                            <option>个人</option>
                            <option>团体</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">投保年龄 <span class="required">*</span></label>
                        <input type="number" class="form-input" placeholder="请输入年龄" value="35">
                    </div>
                    <div class="form-group">
                        <label class="form-label">性别 <span class="required">*</span></label>
                        <select class="form-select">
                            <option>男</option>
                            <option>女</option>
                        </select>
                    </div>
                </div>
                <div class="form-row" style="grid-template-columns: repeat(4, 1fr);">
                    <div class="form-group">
                        <label class="form-label">保额(万) <span class="required">*</span></label>
                        <input type="number" class="form-input" placeholder="请输入保额" value="100">
                    </div>
                    <div class="form-group">
                        <label class="form-label">缴费方式</label>
                        <select class="form-select">
                            <option>年缴</option>
                            <option>半年缴</option>
                            <option>季缴</option>
                            <option>月缴</option>
                            <option>趸缴</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">缴费期限</label>
                        <select class="form-select">
                            <option>20年</option>
                            <option>15年</option>
                            <option>10年</option>
                            <option>5年</option>
                            <option>一次性</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">保障期限</label>
                        <select class="form-select">
                            <option>终身</option>
                            <option>至70周岁</option>
                            <option>至80周岁</option>
                            <option>20年</option>
                            <option>1年</option>
                        </select>
                    </div>
                </div>
                <div class="btn-group" style="margin-top:8px;">
                    <button class="btn btn-primary"><i class="fas fa-calculator"></i> 计算保费</button>
                    <button class="btn btn-secondary"><i class="fas fa-redo"></i> 重置</button>
                </div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header"><h3>测算结果</h3></div>
            <div class="card-body">
                <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr);">
                    <div class="kpi-card">
                        <div class="kpi-value text-primary">¥15,800</div>
                        <div class="kpi-label">年缴保费</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-value text-success">¥316,000</div>
                        <div class="kpi-label">总保费</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-value" style="color:var(--warning)">1,000,000</div>
                        <div class="kpi-label">保障额度</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-value text-danger">63.3x</div>
                        <div class="kpi-label">杠杆比</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header"><h3>历史测算记录</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['测算编号', '产品', '投保人', '保额', '年缴保费', '测算时间', '状态'],
                    [
                        ['PC20260213003', '医疗保险A款', '恒通集团(450人)', '800万', '¥2,560,000', '2026-02-13 10:00', '<span class="tag tag-green">已引用</span>'],
                        ['PC20260213001', '高端医疗险', '张建设', '1,000万', '¥89,000', '2026-02-13 09:15', '<span class="tag tag-blue">待引用</span>'],
                        ['PC20260212008', '养老年金(分红)', '李明华', '200万', '¥42,000', '2026-02-12 15:30', '<span class="tag tag-green">已引用</span>'],
                    ],
                    '<button class="btn btn-text btn-sm">引用</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>
    `);
}

// 核保审批
function renderUWUnderwrite() {
    return renderGenericPage('核保审批', '对投保申请进行风险评估和审批决策', ['核保管理', '核保审批'], `
        <div class="summary-box" style="background: linear-gradient(135deg, #1a73e8, #6366f1);">
            <h3>核保概览</h3>
            <div class="summary-stats">
                <div class="summary-stat"><div class="ss-value">86</div><div class="ss-label">待核保</div></div>
                <div class="summary-stat"><div class="ss-value">95.2%</div><div class="ss-label">通过率</div></div>
                <div class="summary-stat"><div class="ss-value">3.8h</div><div class="ss-label">平均时长</div></div>
                <div class="summary-stat"><div class="ss-value">12</div><div class="ss-label">今日已处理</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>核保审批队列</h3>
                <div class="btn-group">
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-filter"></i> 按风险等级</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-sort"></i> 按优先级排序</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['核保编号', '投保申请', '投保人', '产品', '保额(万)', '风险评分', '核保建议', '状态', '提交时间'],
                    [
                        ['UW20260213005', 'AP20260213005', '恒通集团', '团体医疗A款', '800', '<span class="risk-indicator risk-medium">72分 中</span>', '加费承保', '<span class="tag tag-orange">待审批</span>', '2026-02-13 09:30'],
                        ['UW20260213003', 'AP20260212018', '张建设', '高端医疗险', '1,000', '<span class="risk-indicator risk-high">45分 高</span>', '需体检', '<span class="tag tag-red">风险预警</span>', '2026-02-13 08:15'],
                        ['UW20260212010', 'AP20260212015', '国泰科技', '补充医疗B款', '200', '<span class="risk-indicator risk-low">88分 低</span>', '标准承保', '<span class="tag tag-blue">审核中</span>', '2026-02-12 16:00'],
                        ['UW20260212008', 'AP20260212010', '李明华', '养老年金', '200', '<span class="risk-indicator risk-low">92分 低</span>', '标准承保', '<span class="tag tag-green">已通过</span>', '2026-02-12 14:30'],
                        ['UW20260211005', 'AP20260211010', '王芳', '意健险', '50', '<span class="risk-indicator risk-high">35分 高</span>', '拒保', '<span class="tag tag-red">已拒绝</span>', '2026-02-11 10:00'],
                    ],
                    '<button class="btn btn-text btn-sm">审批</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 9, 86)}
            </div>
        </div>
    `);
}

// 核保规则管理
function renderUWRules() {
    return renderGenericPage('核保规则管理', '配置和管理自动核保规则引擎', ['核保管理', '核保规则管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-gavel"></i></div>
                <div class="stat-content"><div class="stat-label">规则总数</div><div class="stat-value">186</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-toggle-on"></i></div>
                <div class="stat-content"><div class="stat-label">已启用</div><div class="stat-value">162</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-toggle-off"></i></div>
                <div class="stat-content"><div class="stat-label">已停用</div><div class="stat-value">24</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-robot"></i></div>
                <div class="stat-content"><div class="stat-label">自动通过率</div><div class="stat-value">72.5%</div></div>
            </div>
        </div>

        <div class="filter-bar">
            <span class="filter-label">规则类型：</span>
            <select class="form-select" style="width:150px">
                <option>全部</option><option>准入规则</option><option>费率规则</option><option>责任免除</option><option>加费规则</option><option>拒保规则</option>
            </select>
            <span class="filter-label">状态：</span>
            <select class="form-select" style="width:100px">
                <option>全部</option><option>启用</option><option>停用</option>
            </select>
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
            <button class="btn btn-primary btn-sm" style="margin-left:auto"><i class="fas fa-plus"></i> 新建规则</button>
        </div>

        <div class="rule-card">
            <div class="rule-header">
                <div><span class="rule-name">R-UW-001 年龄准入限制</span> <span class="tag tag-blue" style="margin-left:8px">准入规则</span></div>
                <label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label>
            </div>
            <div class="rule-desc">投保年龄限制：医疗险18-65周岁，养老险22-55周岁，高端医疗不限</div>
            <div class="rule-meta">
                <span><i class="fas fa-clock"></i> 更新：2026-02-10</span>
                <span><i class="fas fa-user"></i> 创建人：张明</span>
                <span><i class="fas fa-chart-bar"></i> 触发次数：2,856</span>
                <span><i class="fas fa-code-branch"></i> 版本：V3.2</span>
            </div>
        </div>
        <div class="rule-card">
            <div class="rule-header">
                <div><span class="rule-name">R-UW-002 健康告知自动筛选</span> <span class="tag tag-green" style="margin-left:8px">自动核保</span></div>
                <label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label>
            </div>
            <div class="rule-desc">根据健康告知问卷自动评估风险等级，无异常告知项自动通过</div>
            <div class="rule-meta">
                <span><i class="fas fa-clock"></i> 更新：2026-02-08</span>
                <span><i class="fas fa-user"></i> 创建人：李伟</span>
                <span><i class="fas fa-chart-bar"></i> 触发次数：5,123</span>
                <span><i class="fas fa-code-branch"></i> 版本：V4.1</span>
            </div>
        </div>
        <div class="rule-card">
            <div class="rule-header">
                <div><span class="rule-name">R-UW-003 BMI加费规则</span> <span class="tag tag-orange" style="margin-left:8px">加费规则</span></div>
                <label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label>
            </div>
            <div class="rule-desc">BMI≥30加费15%，BMI≥35加费30%，BMI≥40需人工核保</div>
            <div class="rule-meta">
                <span><i class="fas fa-clock"></i> 更新：2026-01-28</span>
                <span><i class="fas fa-user"></i> 创建人：张明</span>
                <span><i class="fas fa-chart-bar"></i> 触发次数：892</span>
                <span><i class="fas fa-code-branch"></i> 版本：V2.0</span>
            </div>
        </div>
        <div class="rule-card">
            <div class="rule-header">
                <div><span class="rule-name">R-UW-004 既往症责任免除</span> <span class="tag tag-red" style="margin-left:8px">责任免除</span></div>
                <label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label>
            </div>
            <div class="rule-desc">投保前已确诊的疾病，等待期内发生的疾病不在保障范围内</div>
            <div class="rule-meta">
                <span><i class="fas fa-clock"></i> 更新：2026-01-15</span>
                <span><i class="fas fa-user"></i> 创建人：王华</span>
                <span><i class="fas fa-chart-bar"></i> 触发次数：1,456</span>
                <span><i class="fas fa-code-branch"></i> 版本：V2.5</span>
            </div>
        </div>
        <div class="rule-card">
            <div class="rule-header">
                <div><span class="rule-name">R-UW-005 高风险职业拒保</span> <span class="tag tag-red" style="margin-left:8px">拒保规则</span></div>
                <label class="toggle"><input type="checkbox"><span class="toggle-slider"></span></label>
            </div>
            <div class="rule-desc">5-6类高风险职业自动拒保，4类职业加费承保</div>
            <div class="rule-meta">
                <span><i class="fas fa-clock"></i> 更新：2025-12-20</span>
                <span><i class="fas fa-user"></i> 创建人：李伟</span>
                <span><i class="fas fa-chart-bar"></i> 触发次数：345</span>
                <span><i class="fas fa-code-branch"></i> 版本：V1.8</span>
                <span class="tag tag-gray" style="margin-left:auto">已停用</span>
            </div>
        </div>
    `);
}
