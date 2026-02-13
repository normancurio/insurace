// ========== Account Management Module ==========

// 产品设立
function renderAcctProduct() {
    return renderGenericPage('产品设立', '保险产品的创建、配置和生命周期管理', ['账户管理', '产品设立'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-boxes-stacked"></i></div>
                <div class="stat-content"><div class="stat-label">产品总数</div><div class="stat-value">86</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
                <div class="stat-content"><div class="stat-label">在售产品</div><div class="stat-value">52</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-pause-circle"></i></div>
                <div class="stat-content"><div class="stat-label">停售产品</div><div class="stat-value">28</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-flask"></i></div>
                <div class="stat-content"><div class="stat-label">开发中</div><div class="stat-value">6</div></div>
            </div>
        </div>

        <div class="filter-bar">
            <span class="filter-label">产品类别：</span>
            <select class="form-select" style="width:160px">
                <option>全部</option>
                <option>医保(费用型)</option>
                <option>医保(基金型)</option>
                <option>养老(分红型)</option>
                <option>养老(万能型)</option>
                <option>养老(投连型)</option>
                <option>意健(税优)</option>
                <option>意健(高端)</option>
            </select>
            <span class="filter-label">状态：</span>
            <select class="form-select" style="width:100px">
                <option>全部</option><option>在售</option><option>停售</option><option>开发中</option>
            </select>
            <input type="text" class="form-input" placeholder="搜索产品名称/编号" style="width:200px">
            <button class="btn btn-primary btn-sm"><i class="fas fa-search"></i> 查询</button>
            <button class="btn btn-primary btn-sm" style="margin-left:auto"><i class="fas fa-plus"></i> 新建产品</button>
        </div>

        <div class="card">
            <div class="card-header"><h3>产品列表</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['产品编号', '产品名称', '产品类别', '适用客群', '保障期限', '缴费方式', '在售保单', '状态', '上市日期'],
                    [
                        ['PRD-001', '企业团体医疗险A款', '<span class="tag tag-blue">医保(费用型)</span>', '团体', '1年', '年缴', '2,856', '<span class="tag tag-green">在售</span>', '2023-01-01'],
                        ['PRD-002', '个人综合医疗保障计划', '<span class="tag tag-blue">医保(费用型)</span>', '个人', '1年', '年缴/月缴', '1,665', '<span class="tag tag-green">在售</span>', '2023-03-15'],
                        ['PRD-003', '养老年金保险(分红型)', '<span class="tag tag-green">养老(分红型)</span>', '个人', '终身', '年缴/趸缴', '2,890', '<span class="tag tag-green">在售</span>', '2022-06-01'],
                        ['PRD-004', '万能型养老保障计划', '<span class="tag tag-purple">养老(万能型)</span>', '个人/团体', '终身', '灵活缴费', '1,825', '<span class="tag tag-green">在售</span>', '2022-09-15'],
                        ['PRD-005', '税优健康险标准版', '<span class="tag tag-orange">意健(税优)</span>', '个人', '至退休', '年缴', '2,310', '<span class="tag tag-green">在售</span>', '2023-07-01'],
                        ['PRD-006', '高端医疗保险(全球版)', '<span class="tag tag-red">意健(高端)</span>', '个人', '1年', '年缴', '1,454', '<span class="tag tag-green">在售</span>', '2023-01-01'],
                        ['PRD-007', '企业补充医疗保险B款', '<span class="tag tag-blue">医保(基金型)</span>', '团体', '1年', '年缴', '956', '<span class="tag tag-green">在售</span>', '2024-01-01'],
                        ['PRD-008', '企业年金计划C款', '<span class="tag tag-green">养老(分红型)</span>', '团体', '至退休', '年缴', '680', '<span class="tag tag-green">在售</span>', '2024-06-01'],
                    ],
                    '<button class="btn btn-text btn-sm">编辑</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 9, 86)}
            </div>
        </div>
    `);
}

// 保单建立
function renderAcctPolicy() {
    return renderGenericPage('保单建立', '在账户管理系统中创建和管理保单记录', ['账户管理', '保单建立'], `
        <div class="card mb-24">
            <div class="card-header"><h3>保单建立流程</h3></div>
            <div class="card-body">
                <div class="workflow-steps">
                    <div class="workflow-step done">
                        <div class="ws-icon"><i class="fas fa-check"></i></div>
                        <div class="ws-label">投保单录入</div>
                    </div>
                    <div class="workflow-step done">
                        <div class="ws-icon"><i class="fas fa-check"></i></div>
                        <div class="ws-label">保单审核</div>
                    </div>
                    <div class="workflow-step current">
                        <div class="ws-icon"><i class="fas fa-file-lines"></i></div>
                        <div class="ws-label">子保单录入</div>
                    </div>
                    <div class="workflow-step">
                        <div class="ws-icon"><i class="fas fa-shield"></i></div>
                        <div class="ws-label">保单规则校验</div>
                    </div>
                    <div class="workflow-step">
                        <div class="ws-icon"><i class="fas fa-file-circle-check"></i></div>
                        <div class="ws-label">保单生效</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>新建保单</h3>
            </div>
            <div class="card-body">
                <div class="form-row" style="grid-template-columns: repeat(3, 1fr);">
                    <div class="form-group">
                        <label class="form-label">投保单号 <span class="required">*</span></label>
                        <input type="text" class="form-input" placeholder="请输入投保单号" value="AP20260213005">
                    </div>
                    <div class="form-group">
                        <label class="form-label">产品 <span class="required">*</span></label>
                        <select class="form-select">
                            <option>企业团体医疗险A款</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">投保人 <span class="required">*</span></label>
                        <input type="text" class="form-input" value="恒通集团" readonly>
                    </div>
                </div>
                <div class="form-row" style="grid-template-columns: repeat(3, 1fr);">
                    <div class="form-group">
                        <label class="form-label">保障起期 <span class="required">*</span></label>
                        <input type="date" class="form-input" value="2026-03-01">
                    </div>
                    <div class="form-group">
                        <label class="form-label">保障止期 <span class="required">*</span></label>
                        <input type="date" class="form-input" value="2027-02-28">
                    </div>
                    <div class="form-group">
                        <label class="form-label">被保人数 <span class="required">*</span></label>
                        <input type="number" class="form-input" value="450">
                    </div>
                </div>
                <div class="form-row" style="grid-template-columns: repeat(3, 1fr);">
                    <div class="form-group">
                        <label class="form-label">保额(万) <span class="required">*</span></label>
                        <input type="number" class="form-input" value="800">
                    </div>
                    <div class="form-group">
                        <label class="form-label">年缴保费</label>
                        <input type="text" class="form-input" value="¥2,560,000" readonly>
                    </div>
                    <div class="form-group">
                        <label class="form-label">缴费方式</label>
                        <select class="form-select"><option>年缴</option></select>
                    </div>
                </div>
                <div class="btn-group" style="margin-top:8px;">
                    <button class="btn btn-primary"><i class="fas fa-save"></i> 保存</button>
                    <button class="btn btn-success"><i class="fas fa-paper-plane"></i> 提交审核</button>
                    <button class="btn btn-secondary"><i class="fas fa-redo"></i> 重置</button>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header"><h3>最近建立的保单</h3></div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['保单号', '投保单号', '产品', '投保人', '被保人/人数', '状态', '创建日期'],
                    [
                        ['P20260212018', 'AP20260212003', '个人综合医疗保障', '陈晓明', '陈晓明', '<span class="tag tag-green">已生效</span>', '2026-02-12'],
                        ['P20260212015', 'AP20260211015', '养老年金(分红型)', '王丽华', '王丽华', '<span class="tag tag-green">已生效</span>', '2026-02-12'],
                        ['P20260211035', 'AP20260210008', '企业补充医疗B款', '华科技术', '团体(89人)', '<span class="tag tag-orange">审核中</span>', '2026-02-11'],
                    ],
                    '<button class="btn btn-text btn-sm">查看</button>'
                )}
            </div>
        </div>
    `);
}

// 缴费管理
function renderAcctPayment() {
    return renderGenericPage('缴费管理', '保费缴纳、缴费通知和缴费状态管理', ['账户管理', '缴费管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-credit-card"></i></div>
                <div class="stat-content"><div class="stat-label">本月应收保费</div><div class="stat-value">¥9,200万</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check-circle"></i></div>
                <div class="stat-content"><div class="stat-label">已收保费</div><div class="stat-value">¥8,562万</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待收保费</div><div class="stat-value">¥638万</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-exclamation-circle"></i></div>
                <div class="stat-content"><div class="stat-label">逾期未缴</div><div class="stat-value">¥185万</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>缴费通知管理</h3>
                <div class="btn-group">
                    <button class="btn btn-primary btn-sm"><i class="fas fa-bell"></i> 批量发送缴费通知</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-file-export"></i> 导出缴费清单</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['缴费编号', '保单号', '投保人', '产品', '应缴金额', '缴费截止日', '缴费状态', '提醒次数'],
                    [
                        ['PY20260215001', 'P20250215023', '华信集团', '团体医疗A款', '¥1,560,000', '2026-02-15', '<span class="tag tag-red">即将到期(2天)</span>', '3'],
                        ['PY20260218001', 'P20250218008', '张明', '个人医疗保障', '¥18,500', '2026-02-18', '<span class="tag tag-orange">即将到期(5天)</span>', '2'],
                        ['PY20260301001', 'P20250301005', '国安集团', '企业补充医疗', '¥890,000', '2026-03-01', '<span class="tag tag-blue">已通知</span>', '1'],
                        ['PY20260315001', 'P20250315012', '李芳', '养老年金', '¥36,000', '2026-03-15', '<span class="tag tag-gray">待通知</span>', '0'],
                        ['PY20260110005', 'P20240815023', '周建国', '个人医疗保障', '¥18,500', '2026-01-15', '<span class="tag tag-red">已逾期(29天)</span>', '5'],
                    ],
                    '<button class="btn btn-text btn-sm">提醒</button><button class="btn btn-text btn-sm">录入</button>'
                )}
            </div>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header"><h3>缴费方式分布</h3></div>
                <div class="card-body">
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">银行代扣</span><span style="font-size:13px;font-weight:600">58%</span></div>
                        <div class="progress-bar"><div class="progress-fill blue" style="width:58%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">对公转账</span><span style="font-size:13px;font-weight:600">25%</span></div>
                        <div class="progress-bar"><div class="progress-fill green" style="width:25%"></div></div>
                    </div>
                    <div style="margin-bottom:12px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">线上支付</span><span style="font-size:13px;font-weight:600">12%</span></div>
                        <div class="progress-bar"><div class="progress-fill orange" style="width:12%"></div></div>
                    </div>
                    <div>
                        <div class="flex-between mb-8"><span style="font-size:13px">现金/支票</span><span style="font-size:13px;font-weight:600">5%</span></div>
                        <div class="progress-bar"><div class="progress-fill red" style="width:5%"></div></div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><h3>缴费费用管理</h3></div>
                <div class="card-body">
                    <div class="kpi-grid" style="grid-template-columns: repeat(2, 1fr);gap:12px;">
                        <div class="kpi-card">
                            <div class="kpi-value text-primary">93.1%</div>
                            <div class="kpi-label">缴费及时率</div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-value text-success">98.2%</div>
                            <div class="kpi-label">缴费成功率</div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-value" style="color:var(--warning)">¥185万</div>
                            <div class="kpi-label">逾期金额</div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-value text-danger">12</div>
                            <div class="kpi-label">逾期保单数</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `);
}

// 支付管理
function renderAcctPayout() {
    return renderGenericPage('支付管理', '管理支付申请、审核和支付执行', ['账户管理', '支付管理'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-building-columns"></i></div>
                <div class="stat-content"><div class="stat-label">本月支付总额</div><div class="stat-value">¥5,398万</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-clock"></i></div>
                <div class="stat-content"><div class="stat-label">待审核支付</div><div class="stat-value">18</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-check"></i></div>
                <div class="stat-content"><div class="stat-label">已支付笔数</div><div class="stat-value">951</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-exclamation"></i></div>
                <div class="stat-content"><div class="stat-label">支付异常</div><div class="stat-value">3</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>支付审核列表</h3>
                <div class="btn-group">
                    <button class="btn btn-success btn-sm"><i class="fas fa-check-double"></i> 批量审核</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-file-export"></i> 导出</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['支付编号', '支付类型', '关联单号', '收款方', '支付金额', '支付方式', '状态', '申请时间'],
                    [
                        ['PAY20260213005', '<span class="tag tag-orange">理赔支付</span>', 'CL20260212005', '张伟', '¥25,600', '银行转账', '<span class="tag tag-orange">待审核</span>', '2026-02-13 10:00'],
                        ['PAY20260213003', '<span class="tag tag-blue">给付支付</span>', 'BF20260215001', '李明', '¥85,000', '银行转账', '<span class="tag tag-orange">待审核</span>', '2026-02-13 09:30'],
                        ['PAY20260212010', '<span class="tag tag-green">退保支付</span>', 'TM20260212003', '张建国', '¥82,500', '银行转账', '<span class="tag tag-blue">审核中</span>', '2026-02-12 16:00'],
                        ['PAY20260212008', '<span class="tag tag-orange">理赔支付</span>', 'CL20260210008', '陈芳', '¥2,240', '银行转账', '<span class="tag tag-green">已支付</span>', '2026-02-12 11:00'],
                        ['PAY20260210005', '<span class="tag tag-purple">供应商结算</span>', 'SP20260210001', '北京协和医院', '¥356,000', '对公转账', '<span class="tag tag-green">已支付</span>', '2026-02-10 15:00'],
                    ],
                    '<button class="btn btn-text btn-sm">审核</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 96, 951)}
            </div>
        </div>
    `);
}

// 投资变更
function renderAcctInvest() {
    return renderGenericPage('投资变更', '管理投连险、万能险的投资账户变更', ['账户管理', '投资变更'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-chart-line"></i></div>
                <div class="stat-content"><div class="stat-label">投资账户总额</div><div class="stat-value">¥12.8亿</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-arrow-trend-up"></i></div>
                <div class="stat-content"><div class="stat-label">本月收益率</div><div class="stat-value">4.2%</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-exchange-alt"></i></div>
                <div class="stat-content"><div class="stat-label">本月转换笔数</div><div class="stat-value">156</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon purple"><i class="fas fa-wallet"></i></div>
                <div class="stat-content"><div class="stat-label">活跃投资账户</div><div class="stat-value">3,825</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>投资变更申请</h3>
                <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> 新建变更</button>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['变更编号', '保单号', '投保人', '变更类型', '原投资组合', '目标投资组合', '变更金额', '状态', '申请时间'],
                    [
                        ['IV20260213001', 'P20240515018', '陈明华', '<span class="tag tag-blue">转换</span>', '稳健型60%/激进型40%', '保守型80%/稳健型20%', '¥856,000', '<span class="tag tag-orange">待审核</span>', '2026-02-13'],
                        ['IV20260212005', 'P20240801022', '王建国', '<span class="tag tag-green">追加</span>', '平衡型100%', '平衡型100%', '¥200,000', '<span class="tag tag-green">已完成</span>', '2026-02-12'],
                        ['IV20260210003', 'P20230315008', '李芳', '<span class="tag tag-orange">部分提取</span>', '稳健型100%', '稳健型100%', '¥50,000', '<span class="tag tag-green">已完成</span>', '2026-02-10'],
                    ],
                    '<button class="btn btn-text btn-sm">审核</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header"><h3>投资组合分布</h3></div>
                <div class="card-body">
                    <div style="margin-bottom:16px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">保守型 (年化2.5-3.5%)</span><span style="font-size:13px;font-weight:600">¥3.2亿 (25%)</span></div>
                        <div class="progress-bar"><div class="progress-fill blue" style="width:25%"></div></div>
                    </div>
                    <div style="margin-bottom:16px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">稳健型 (年化3.5-5.0%)</span><span style="font-size:13px;font-weight:600">¥5.1亿 (40%)</span></div>
                        <div class="progress-bar"><div class="progress-fill green" style="width:40%"></div></div>
                    </div>
                    <div style="margin-bottom:16px;">
                        <div class="flex-between mb-8"><span style="font-size:13px">平衡型 (年化4.0-6.0%)</span><span style="font-size:13px;font-weight:600">¥2.9亿 (23%)</span></div>
                        <div class="progress-bar"><div class="progress-fill orange" style="width:23%"></div></div>
                    </div>
                    <div>
                        <div class="flex-between mb-8"><span style="font-size:13px">激进型 (年化5.0-8.0%)</span><span style="font-size:13px;font-weight:600">¥1.6亿 (12%)</span></div>
                        <div class="progress-bar"><div class="progress-fill red" style="width:12%"></div></div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><h3>最近收益表现</h3></div>
                <div class="card-body">
                    <div class="kpi-grid" style="grid-template-columns: repeat(2, 1fr);gap:12px;">
                        <div class="kpi-card">
                            <div class="kpi-value text-success">+4.2%</div>
                            <div class="kpi-label">本月收益率</div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-value text-primary">+12.8%</div>
                            <div class="kpi-label">今年累计收益</div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-value" style="color:var(--warning)">¥1.64亿</div>
                            <div class="kpi-label">累计收益金额</div>
                        </div>
                        <div class="kpi-card">
                            <div class="kpi-value" style="color:var(--info)">4.8%</div>
                            <div class="kpi-label">基准收益率</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `);
}

// 员工账户变更
function renderAcctEmployee() {
    return renderGenericPage('员工账户变更', '管理团体保单中的员工账户增减和变更', ['账户管理', '员工账户变更'], `
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-users"></i></div>
                <div class="stat-content"><div class="stat-label">在保员工数</div><div class="stat-value">28,560</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-user-plus"></i></div>
                <div class="stat-content"><div class="stat-label">本月新增</div><div class="stat-value">856</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-user-minus"></i></div>
                <div class="stat-content"><div class="stat-label">本月减员</div><div class="stat-value">312</div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-user-pen"></i></div>
                <div class="stat-content"><div class="stat-label">信息变更</div><div class="stat-value">145</div></div>
            </div>
        </div>

        <div class="card mb-24">
            <div class="card-header">
                <h3>变更申请列表</h3>
                <div class="btn-group">
                    <button class="btn btn-primary btn-sm"><i class="fas fa-user-plus"></i> 新增员工</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-file-arrow-up"></i> 批量导入</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-file-arrow-down"></i> 下载模板</button>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['变更编号', '团体保单', '企业名称', '变更类型', '涉及人数', '生效日期', '状态', '申请日期'],
                    [
                        ['EC20260213001', 'P20250501008', '恒通集团', '<span class="tag tag-green">批量新增</span>', '45人', '2026-03-01', '<span class="tag tag-orange">待审核</span>', '2026-02-13'],
                        ['EC20260212005', 'P20250815023', '华信集团', '<span class="tag tag-red">批量减员</span>', '12人', '2026-02-28', '<span class="tag tag-blue">审核中</span>', '2026-02-12'],
                        ['EC20260212003', 'P20250620018', '国泰科技', '<span class="tag tag-blue">信息变更</span>', '8人', '2026-02-12', '<span class="tag tag-green">已完成</span>', '2026-02-12'],
                        ['EC20260210008', 'P20240301015', '恒信集团', '<span class="tag tag-orange">离职转保</span>', '3人', '2026-02-10', '<span class="tag tag-green">已完成</span>', '2026-02-10'],
                    ],
                    '<button class="btn btn-text btn-sm">审核</button><button class="btn btn-text btn-sm">详情</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 14, 135)}
            </div>
        </div>
    `);
}
