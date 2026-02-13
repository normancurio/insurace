// ========== Policy Service Module ==========

// 保单签发
function renderPolicyIssue() {
    return renderGenericPage('保单签发', '管理保单签发流程，包括新保单创建、审核和签发', ['保单服务', '保单签发'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-file-circle-plus"></i></div>
                <div class="stat-content"><div class="stat-label">待签发</div><div class="stat-value">45</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-file-circle-check"></i></div>
                <div class="stat-content"><div class="stat-label">本月已签发</div><div class="stat-value">1,286</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-users"></i></div>
                <div class="stat-content"><div class="stat-label">团体保单</div><div class="stat-value">89</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-user"></i></div>
                <div class="stat-content"><div class="stat-label">个人保单</div><div class="stat-value">1,197</div></div>
            </div>
        </div>

        <div class="filter-bar">
            <span class="filter-label">保单状态：</span>
            <select class="form-select" style="width:130px">
                <option>全部</option><option>待签发</option><option>已签发</option><option>已退回</option>
            </select>
            <span class="filter-label">产品类型：</span>
            <select class="form-select" style="width:150px">
                <option>全部</option><option>医疗保险(费用型)</option><option>医疗保险(基金型)</option><option>养老保险(分红型)</option><option>养老保险(万能型)</option><option>意健险(税优)</option><option>意健险(高端)</option>
            </select>
            <span class="filter-label">投保类型：</span>
            <select class="form-select" style="width:120px">
                <option>全部</option><option>团体</option><option>个人</option>
            </select>
            <input type="text" class="form-input" placeholder="搜索保单号/投保人" style="width:200px">
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
            <button class="btn btn-secondary btn-sm"><i class="fas fa-redo"></i> 重置</button>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>保单列表</h3>
                <div class="btn-group">
                    <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建保单</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-file-export"></i> 导出</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['保单号', '产品名称', '投保类型', '投保人', '被保人/人数', '保额(万)', '年缴保费', '状态', '申请日期'],
                    [
                        ['P20260213001', '企业团体医疗险A款', '<span class="tag tag-blue">团体</span>', '恒信集团', '团体(320人)', '800', '¥2,560,000', '<span class="tag tag-orange"><span class="status-dot pending"></span>待签发</span>', '2026-02-13'],
                        ['P20260212018', '个人综合医疗保障计划', '<span class="tag tag-green">个人</span>', '陈晓明', '陈晓明', '100', '¥15,800', '<span class="tag tag-green"><span class="status-dot active"></span>已签发</span>', '2026-02-12'],
                        ['P20260212015', '养老年金保险(分红型)', '<span class="tag tag-green">个人</span>', '王丽华', '王丽华', '200', '¥42,000', '<span class="tag tag-green"><span class="status-dot active"></span>已签发</span>', '2026-02-12'],
                        ['P20260211035', '企业补充医疗保险B款', '<span class="tag tag-blue">团体</span>', '华科技术', '团体(89人)', '200', '¥456,000', '<span class="tag tag-orange"><span class="status-dot pending"></span>待签发</span>', '2026-02-11'],
                        ['P20260211028', '高端医疗保险(全球版)', '<span class="tag tag-green">个人</span>', '刘芳芳', '刘芳芳', '1,000', '¥89,000', '<span class="tag tag-blue"><span class="status-dot pending"></span>核保中</span>', '2026-02-11'],
                        ['P20260210022', '企业年金计划C款', '<span class="tag tag-blue">团体</span>', '国泰集团', '团体(560人)', '1,500', '¥5,880,000', '<span class="tag tag-orange"><span class="status-dot pending"></span>待签发</span>', '2026-02-10'],
                        ['P20260210019', '税优健康险标准版', '<span class="tag tag-green">个人</span>', '张伟', '张伟', '30', '¥4,200', '<span class="tag tag-green"><span class="status-dot active"></span>已签发</span>', '2026-02-10'],
                        ['P20260209015', '万能型养老保障计划', '<span class="tag tag-green">个人</span>', '赵敏', '赵敏', '150', '¥36,000', '<span class="tag tag-red"><span class="status-dot error"></span>已退回</span>', '2026-02-09'],
                    ],
                    '<button class="btn btn-text btn-sm"><i class="fas fa-eye"></i></button><button class="btn btn-text btn-sm"><i class="fas fa-edit"></i></button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 162, 1286)}
            </div>
        </div>
    `);
}

// 保全管理
function renderPolicyMaintain() {
    return renderGenericPage('保全管理', '处理保单变更、信息修改、责任调整等保全业务', ['保单服务', '保全管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-pen-to-square"></i></div>
                <div class="stat-content"><div class="stat-label">本月保全申请</div><div class="stat-value">328</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待处理</div><div class="stat-value">42</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check-double"></i></div>
                <div class="stat-content"><div class="stat-label">已完成</div><div class="stat-value">280</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-xmark"></i></div>
                <div class="stat-content"><div class="stat-label">已驳回</div><div class="stat-value">6</div></div>
            </div>
        </div>

        <div class="filter-bar">
            <span class="filter-label">变更类型：</span>
            <select class="form-select" style="width:150px">
                <option>全部</option><option>基本信息变更</option><option>受益人变更</option><option>保额调整</option><option>缴费方式变更</option><option>投保人变更</option>
            </select>
            <span class="filter-label">状态：</span>
            <select class="form-select" style="width:120px">
                <option>全部</option><option>待审核</option><option>处理中</option><option>已完成</option><option>已驳回</option>
            </select>
            <input type="text" class="form-input" placeholder="搜索保单号/申请人" style="width:200px">
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>保全申请列表</h3>
                <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建保全申请</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['申请编号', '关联保单', '变更类型', '申请人', '变更内容', '状态', '申请日期'],
                    [
                        ['PS20260213001', 'P20260115023', '<span class="tag tag-blue">受益人变更</span>', '王强', '变更身故受益人', '<span class="tag tag-orange">待审核</span>', '2026-02-13'],
                        ['PS20260212015', 'P20251228018', '<span class="tag tag-purple">保额调整</span>', '李四集团', '团体保额上调20%', '<span class="tag tag-blue">处理中</span>', '2026-02-12'],
                        ['PS20260212010', 'P20260105009', '<span class="tag tag-green">缴费变更</span>', '赵六', '年缴改季缴', '<span class="tag tag-green">已完成</span>', '2026-02-12'],
                        ['PS20260211008', 'P20251120045', '<span class="tag tag-orange">信息变更</span>', '陈刚', '联系地址变更', '<span class="tag tag-green">已完成</span>', '2026-02-11'],
                        ['PS20260210005', 'P20251015032', '<span class="tag tag-red">投保人变更</span>', '国泰集团', '法定代表人变更', '<span class="tag tag-orange">待审核</span>', '2026-02-10'],
                    ],
                    '<button class="btn btn-text btn-sm">审核</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 42, 328)}
            </div>
        </div>
    `);
}

// 给付管理
function renderPolicyBenefit() {
    return renderGenericPage('给付管理', '管理保单给付事项，包括满期金、年金、红利等给付', ['保单服务', '给付管理'], `
        <div class="summary-box">
            <h3>给付概览</h3>
            <div class="summary-stats">
                <div class="summary-stat"><div class="ss-value">¥2,180万</div><div class="ss-label">本月给付总额</div></div>
                <div class="summary-stat"><div class="ss-value">562</div><div class="ss-label">给付笔数</div></div>
                <div class="summary-stat"><div class="ss-value">98.5%</div><div class="ss-label">按时给付率</div></div>
                <div class="summary-stat"><div class="ss-value">1.2天</div><div class="ss-label">平均处理时长</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>待给付列表</h3>
                <div class="btn-group">
                    <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建给付</button>
                    <button class="btn btn-success btn-sm"><i class="fas fa-check-double"></i> 批量审批</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['给付编号', '保单号', '给付类型', '被保人', '给付金额', '给付状态', '到期日期'],
                    [
                        ['BF20260215001', 'P20210215008', '<span class="tag tag-blue">年金给付</span>', '李明', '¥85,000', '<span class="tag tag-orange">待审批</span>', '2026-02-15'],
                        ['BF20260215002', 'P20200301015', '<span class="tag tag-green">满期给付</span>', '张华', '¥350,000', '<span class="tag tag-orange">待审批</span>', '2026-02-15'],
                        ['BF20260220001', 'P20190520022', '<span class="tag tag-purple">红利给付</span>', '恒信集团(320人)', '¥1,280,000', '<span class="tag tag-blue">处理中</span>', '2026-02-20'],
                        ['BF20260228001', 'P20210228010', '<span class="tag tag-blue">年金给付</span>', '王建国', '¥42,000', '<span class="tag tag-gray">待给付</span>', '2026-02-28'],
                    ],
                    '<button class="btn btn-text btn-sm">审批</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>

        <div class="card">
            <div class="card-header"><h3>近期已给付记录</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['给付编号', '保单号', '类型', '被保人', '金额', '状态', '给付日期'],
                    [
                        ['BF20260210005', 'P20200310018', '<span class="tag tag-blue">年金</span>', '刘伟', '¥56,000', '<span class="tag tag-green">已给付</span>', '2026-02-10'],
                        ['BF20260205003', 'P20190505025', '<span class="tag tag-purple">红利</span>', '陈芳', '¥12,500', '<span class="tag tag-green">已给付</span>', '2026-02-05'],
                        ['BF20260201002', 'P20180301008', '<span class="tag tag-green">满期</span>', '华泰集团(150人)', '¥2,850,000', '<span class="tag tag-green">已给付</span>', '2026-02-01'],
                    ],
                    '<button class="btn btn-text btn-sm">查看</button>'
                )}
            </div>
        </div>
    `);
}

// 续期管理
function renderPolicyRenewal() {
    return renderGenericPage('续期管理', '管理保单续期、缴费提醒和续保跟踪', ['保单服务', '续期管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-calendar-check"></i></div>
                <div class="stat-content"><div class="stat-label">本月到期保单</div><div class="stat-value">186</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-rotate-right"></i></div>
                <div class="stat-content"><div class="stat-label">已续期</div><div class="stat-value">152</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待续期</div><div class="stat-value">34</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-bell"></i></div>
                <div class="stat-content"><div class="stat-label">续保率</div><div class="stat-value">92.8%</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>即将到期保单</h3>
                <div class="btn-group">
                    <button class="btn btn-primary btn-sm"><i class="fas fa-bell"></i> 批量发送提醒</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-file-export"></i> 导出清单</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['保单号', '产品名称', '投保人', '到期日', '剩余天数', '年缴保费', '续期状态', '提醒次数'],
                    [
                        ['P20250215023', '企业团体医疗险A款', '华信集团', '2026-02-15', '<span class="tag tag-red">2天</span>', '¥1,560,000', '<span class="tag tag-orange">待确认</span>', '3'],
                        ['P20250218008', '个人综合医疗保障', '张明', '2026-02-18', '<span class="tag tag-red">5天</span>', '¥18,500', '<span class="tag tag-blue">已联系</span>', '2'],
                        ['P20250220015', '养老年金(分红型)', '李丽', '2026-02-20', '<span class="tag tag-orange">7天</span>', '¥36,000', '<span class="tag tag-orange">待确认</span>', '1'],
                        ['P20250225018', '高端医疗保险', '陈伟', '2026-02-25', '<span class="tag tag-gray">12天</span>', '¥92,000', '<span class="tag tag-gray">待提醒</span>', '0'],
                        ['P20250301005', '企业补充医疗', '国安集团', '2026-03-01', '<span class="tag tag-gray">16天</span>', '¥890,000', '<span class="tag tag-gray">待提醒</span>', '0'],
                    ],
                    '<button class="btn btn-text btn-sm">提醒</button><button class="btn btn-text btn-sm">续期</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 4, 34)}
            </div>
        </div>
    `);
}

// 保单终止
function renderPolicyTerminate() {
    return renderGenericPage('保单终止', '处理保单退保、终止和注销', ['保单服务', '保单终止'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-file-circle-xmark"></i></div>
                <div class="stat-content"><div class="stat-label">本月终止申请</div><div class="stat-value">23</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待处理</div><div class="stat-value">8</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-coins"></i></div>
                <div class="stat-content"><div class="stat-label">退保金额</div><div class="stat-value">¥186万</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-percent"></i></div>
                <div class="stat-content"><div class="stat-label">退保率</div><div class="stat-value">1.8%</div></div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>终止申请列表</h3>
                <button class="btn btn-danger btn-sm"><i class="fas fa-plus"></i> 新建终止申请</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['申请编号', '保单号', '终止类型', '投保人', '退保金额', '终止原因', '状态', '申请日期'],
                    [
                        ['TM20260213001', 'P20240515008', '<span class="tag tag-red">犹豫期退保</span>', '王小明', '¥15,800', '个人原因', '<span class="tag tag-orange">待审核</span>', '2026-02-13'],
                        ['TM20260212003', 'P20230801015', '<span class="tag tag-orange">正常退保</span>', '张建国', '¥82,500', '经济困难', '<span class="tag tag-blue">处理中</span>', '2026-02-12'],
                        ['TM20260210002', 'P20220315022', '<span class="tag tag-purple">期满终止</span>', '恒通集团', '¥0', '合同到期', '<span class="tag tag-green">已完成</span>', '2026-02-10'],
                    ],
                    '<button class="btn btn-text btn-sm">审核</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>
    `);
}

// 保单失复效
function renderPolicyReinstate() {
    return renderGenericPage('保单失复效', '管理失效保单的复效申请与处理', ['保单服务', '保单失复效'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-file-circle-exclamation"></i></div>
                <div class="stat-content"><div class="stat-label">当前失效保单</div><div class="stat-value">156</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-file-circle-question"></i></div>
                <div class="stat-content"><div class="stat-label">复效申请中</div><div class="stat-value">12</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-file-circle-check"></i></div>
                <div class="stat-content"><div class="stat-label">本月已复效</div><div class="stat-value">28</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-percent"></i></div>
                <div class="stat-content"><div class="stat-label">复效成功率</div><div class="stat-value">85.7%</div></div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3>失效保单列表</h3>
                <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建复效申请</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['保单号', '产品名称', '投保人', '失效日期', '失效原因', '欠缴保费', '复效状态'],
                    [
                        ['P20240815023', '个人医疗保障计划', '周建国', '2026-01-15', '未按时缴费', '¥18,500', '<span class="tag tag-blue">复效申请中</span>'],
                        ['P20241020015', '养老年金(万能型)', '李芳', '2026-01-20', '未按时缴费', '¥36,000', '<span class="tag tag-orange">待补缴</span>'],
                        ['P20240605008', '企业补充医疗', '华信科技', '2025-12-05', '未按时缴费', '¥256,000', '<span class="tag tag-red">已失效</span>'],
                        ['P20240312018', '高端医疗险', '赵明', '2025-12-12', '未按时缴费', '¥89,000', '<span class="tag tag-green">已复效</span>'],
                    ],
                    '<button class="btn btn-text btn-sm">复效</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 16, 156)}
            </div>
        </div>
    `);
}
