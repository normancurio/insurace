// ========== Dashboard Page ==========

function renderDashboard() {
    return `
        <div class="page-header">
            <div class="page-header-actions">
                <div>
                    <h1>业务仪表盘</h1>
                    <p>健康险长险业务运营概览 · 数据更新至 2026-02-13 10:00</p>
                </div>
                <div class="btn-group">
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-calendar"></i> 本月</button>
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-download"></i> 导出</button>
                    <button class="btn btn-primary btn-sm"><i class="fas fa-sync-alt"></i> 刷新数据</button>
                </div>
            </div>
        </div>

        <!-- 告警横幅 -->
        <div class="alerts-banner">
            <i class="fas fa-exclamation-triangle"></i>
            <span class="alert-text">
                <strong>系统提醒：</strong>有 3 笔理赔案件即将超过处理时效，5 份保单续期在未来7天到期需要跟进。
            </span>
            <span class="alert-action" onclick="navigateTo('claim-register')">立即查看 →</span>
        </div>

        <!-- 核心指标卡片 -->
        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fas fa-file-signature"></i></div>
                <div class="stat-content">
                    <div class="stat-label">本月新保单</div>
                    <div class="stat-value">1,286</div>
                    <div class="stat-change up"><i class="fas fa-arrow-up"></i> 12.5%</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fas fa-coins"></i></div>
                <div class="stat-content">
                    <div class="stat-label">本月保费收入</div>
                    <div class="stat-value">¥8,562万</div>
                    <div class="stat-change up"><i class="fas fa-arrow-up"></i> 8.3%</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fas fa-file-medical"></i></div>
                <div class="stat-content">
                    <div class="stat-label">本月理赔案件</div>
                    <div class="stat-value">456</div>
                    <div class="stat-change down"><i class="fas fa-arrow-down"></i> 3.2%</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fas fa-hand-holding-dollar"></i></div>
                <div class="stat-content">
                    <div class="stat-label">本月赔付金额</div>
                    <div class="stat-value">¥3,218万</div>
                    <div class="stat-change down"><i class="fas fa-arrow-up"></i> 5.1%</div>
                </div>
            </div>
        </div>

        <!-- 快捷操作 -->
        <div class="quick-actions">
            <div class="quick-action-item" onclick="navigateTo('uw-collect')">
                <div class="action-icon" style="background:#e8f0fe;color:#1a73e8"><i class="fas fa-clipboard-list"></i></div>
                <span class="action-label">新投保</span>
            </div>
            <div class="quick-action-item" onclick="navigateTo('policy-issue')">
                <div class="action-icon" style="background:#def7ec;color:#0d9f6e"><i class="fas fa-file-signature"></i></div>
                <span class="action-label">保单签发</span>
            </div>
            <div class="quick-action-item" onclick="navigateTo('claim-register')">
                <div class="action-icon" style="background:#fff3e0;color:#ff6d00"><i class="fas fa-file-medical"></i></div>
                <span class="action-label">理赔报案</span>
            </div>
            <div class="quick-action-item" onclick="navigateTo('policy-maintain')">
                <div class="action-icon" style="background:#eef2ff;color:#6366f1"><i class="fas fa-file-pen"></i></div>
                <span class="action-label">保全变更</span>
            </div>
            <div class="quick-action-item" onclick="navigateTo('acct-payment')">
                <div class="action-icon" style="background:#fef3c7;color:#d97706"><i class="fas fa-credit-card"></i></div>
                <span class="action-label">缴费管理</span>
            </div>
            <div class="quick-action-item" onclick="navigateTo('cs-consult')">
                <div class="action-icon" style="background:#fee2e2;color:#dc2626"><i class="fas fa-headset"></i></div>
                <span class="action-label">客户服务</span>
            </div>
        </div>

        <!-- 图表区域 -->
        <div class="chart-grid">
            <div class="card">
                <div class="card-header">
                    <h3>保费收入趋势</h3>
                    <div class="btn-group">
                        <button class="btn btn-secondary btn-sm active-filter" data-range="month">月度</button>
                        <button class="btn btn-secondary btn-sm" data-range="quarter">季度</button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="chart-container">
                        <canvas id="premiumChart"></canvas>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <h3>产品分布</h3>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px;">
                        <canvas id="productChart"></canvas>
                    </div>
                    <ul class="product-list" style="margin-top:12px;">
                        <li class="product-item">
                            <span class="product-color" style="background:#1a73e8"></span>
                            <span class="product-name">医疗保险（费用型）</span>
                            <span class="product-count">4,521</span>
                            <span class="product-pct">35%</span>
                        </li>
                        <li class="product-item">
                            <span class="product-color" style="background:#0d9f6e"></span>
                            <span class="product-name">养老保险（分红型）</span>
                            <span class="product-count">2,890</span>
                            <span class="product-pct">22%</span>
                        </li>
                        <li class="product-item">
                            <span class="product-color" style="background:#ff6d00"></span>
                            <span class="product-name">意外健康险（税优）</span>
                            <span class="product-count">2,310</span>
                            <span class="product-pct">18%</span>
                        </li>
                        <li class="product-item">
                            <span class="product-color" style="background:#6366f1"></span>
                            <span class="product-name">万能型养老险</span>
                            <span class="product-count">1,825</span>
                            <span class="product-pct">14%</span>
                        </li>
                        <li class="product-item">
                            <span class="product-color" style="background:#dc2626"></span>
                            <span class="product-name">高端医疗险</span>
                            <span class="product-count">1,454</span>
                            <span class="product-pct">11%</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- 关键比率 -->
        <div class="card mb-24">
            <div class="card-header"><h3>核心运营指标</h3></div>
            <div class="card-body">
                <div class="ratio-grid">
                    <div class="ratio-card">
                        <div class="ratio-value text-success">95.2%</div>
                        <div class="ratio-label">核保通过率</div>
                        <div class="ratio-bar">
                            <div class="progress-bar"><div class="progress-fill green" style="width:95.2%"></div></div>
                        </div>
                    </div>
                    <div class="ratio-card">
                        <div class="ratio-value text-primary">68.5%</div>
                        <div class="ratio-label">综合赔付率</div>
                        <div class="ratio-bar">
                            <div class="progress-bar"><div class="progress-fill blue" style="width:68.5%"></div></div>
                        </div>
                    </div>
                    <div class="ratio-card">
                        <div class="ratio-value" style="color:var(--warning)">92.8%</div>
                        <div class="ratio-label">续保率</div>
                        <div class="ratio-bar">
                            <div class="progress-bar"><div class="progress-fill orange" style="width:92.8%"></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 双栏信息 -->
        <div class="dashboard-table-section">
            <!-- 待办任务 -->
            <div class="card">
                <div class="card-header">
                    <h3>待办任务</h3>
                    <a class="btn btn-text btn-sm" onclick="navigateTo('workbench')">查看全部 →</a>
                </div>
                <div class="card-body" style="padding:12px 20px;">
                    <ul class="task-list">
                        <li class="task-item">
                            <div class="task-priority high"></div>
                            <div class="task-info">
                                <div class="task-title">理赔案件CL20260205008审核超时预警</div>
                                <div class="task-meta">理赔管理 · 2小时前</div>
                            </div>
                            <span class="tag tag-red">紧急</span>
                        </li>
                        <li class="task-item">
                            <div class="task-priority high"></div>
                            <div class="task-info">
                                <div class="task-title">核保单UW20260128003需要二次审核</div>
                                <div class="task-meta">核保管理 · 3小时前</div>
                            </div>
                            <span class="tag tag-red">紧急</span>
                        </li>
                        <li class="task-item">
                            <div class="task-priority medium"></div>
                            <div class="task-info">
                                <div class="task-title">团体保单PS20260210015保全变更审批</div>
                                <div class="task-meta">保单服务 · 5小时前</div>
                            </div>
                            <span class="tag tag-orange">高</span>
                        </li>
                        <li class="task-item">
                            <div class="task-priority medium"></div>
                            <div class="task-info">
                                <div class="task-title">5份续期保单缴费提醒待确认</div>
                                <div class="task-meta">续期管理 · 今天</div>
                            </div>
                            <span class="tag tag-orange">高</span>
                        </li>
                        <li class="task-item">
                            <div class="task-priority low"></div>
                            <div class="task-info">
                                <div class="task-title">产品规则RU0045更新审批</div>
                                <div class="task-meta">规则管理 · 昨天</div>
                            </div>
                            <span class="tag tag-gray">普通</span>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- 最近动态 -->
            <div class="card">
                <div class="card-header">
                    <h3>最近动态</h3>
                    <button class="btn btn-text btn-sm">查看全部 →</button>
                </div>
                <div class="card-body" style="padding:12px 20px;">
                    <ul class="activity-list">
                        <li class="activity-item">
                            <div class="activity-avatar" style="background:#def7ec;color:#0d9f6e"><i class="fas fa-check"></i></div>
                            <div class="activity-content">
                                <div class="activity-text"><strong>李婷</strong> 完成了保单 <strong>P20260212018</strong> 的签发</div>
                                <div class="activity-time">10分钟前</div>
                            </div>
                        </li>
                        <li class="activity-item">
                            <div class="activity-avatar" style="background:#e8f0fe;color:#1a73e8"><i class="fas fa-file-pen"></i></div>
                            <div class="activity-content">
                                <div class="activity-text"><strong>王强</strong> 提交了保全变更申请 <strong>PS20260213001</strong></div>
                                <div class="activity-time">25分钟前</div>
                            </div>
                        </li>
                        <li class="activity-item">
                            <div class="activity-avatar" style="background:#fff3e0;color:#ff6d00"><i class="fas fa-file-medical"></i></div>
                            <div class="activity-content">
                                <div class="activity-text"><strong>赵敏</strong> 登记了新理赔案件 <strong>CL20260213005</strong></div>
                                <div class="activity-time">1小时前</div>
                            </div>
                        </li>
                        <li class="activity-item">
                            <div class="activity-avatar" style="background:#eef2ff;color:#6366f1"><i class="fas fa-stamp"></i></div>
                            <div class="activity-content">
                                <div class="activity-text"><strong>孙华</strong> 通过了核保审批 <strong>UW20260212015</strong></div>
                                <div class="activity-time">2小时前</div>
                            </div>
                        </li>
                        <li class="activity-item">
                            <div class="activity-avatar" style="background:#fee2e2;color:#dc2626"><i class="fas fa-money-check"></i></div>
                            <div class="activity-content">
                                <div class="activity-text"><strong>系统</strong> 完成理赔支付 <strong>CL20260210002</strong> ¥28,500</div>
                                <div class="activity-time">3小时前</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- 最近保单 -->
        <div class="card">
            <div class="card-header">
                <h3>最近保单</h3>
                <div class="btn-group">
                    <button class="btn btn-secondary btn-sm"><i class="fas fa-filter"></i> 筛选</button>
                    <a class="btn btn-text btn-sm" onclick="navigateTo('policy-issue')">查看全部 →</a>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                ${generateTableHTML(
                    ['保单号', '产品类型', '投保人', '被保人', '保额(万)', '保费(元)', '状态', '签发日期'],
                    [
                        ['P20260212018', '<span class="tag tag-blue">医疗险</span>', '恒大集团', '团体(256人)', '500', '1,280,000', '<span class="tag tag-green"><span class="status-dot active"></span>有效</span>', '2026-02-12'],
                        ['P20260212016', '<span class="tag tag-green">养老险</span>', '张明华', '张明华', '100', '35,800', '<span class="tag tag-green"><span class="status-dot active"></span>有效</span>', '2026-02-12'],
                        ['P20260211035', '<span class="tag tag-purple">万能险</span>', '华科技术', '团体(89人)', '200', '456,000', '<span class="tag tag-orange"><span class="status-dot pending"></span>待签发</span>', '2026-02-11'],
                        ['P20260210028', '<span class="tag tag-orange">意健险</span>', '李建国', '李建国', '50', '12,600', '<span class="tag tag-green"><span class="status-dot active"></span>有效</span>', '2026-02-10'],
                        ['P20260209022', '<span class="tag tag-red">高端医疗</span>', '刘芳芳', '刘芳芳', '1,000', '89,000', '<span class="tag tag-blue"><span class="status-dot pending"></span>核保中</span>', '2026-02-09'],
                    ],
                    '<button class="btn btn-text btn-sm">查看</button>'
                )}
            </div>
            <div class="card-footer">
                ${paginationHTML(1, 50, 12860)}
            </div>
        </div>
    `;
}

// Initialize Charts
function initDashboardCharts() {
    // Premium Trend Chart
    const premiumCtx = document.getElementById('premiumChart');
    if (premiumCtx) {
        new Chart(premiumCtx, {
            type: 'line',
            data: {
                labels: ['2025-09', '2025-10', '2025-11', '2025-12', '2026-01', '2026-02'],
                datasets: [
                    {
                        label: '保费收入(万元)',
                        data: [6580, 7120, 7450, 7890, 8120, 8562],
                        borderColor: '#1a73e8',
                        backgroundColor: 'rgba(26, 115, 232, 0.08)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#1a73e8',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                    },
                    {
                        label: '赔付支出(万元)',
                        data: [3200, 3450, 3100, 3580, 3050, 3218],
                        borderColor: '#ff6d00',
                        backgroundColor: 'rgba(255, 109, 0, 0.05)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#ff6d00',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.04)' },
                        ticks: { font: { size: 11 } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11 } }
                    }
                }
            }
        });
    }

    // Product Distribution Chart
    const productCtx = document.getElementById('productChart');
    if (productCtx) {
        new Chart(productCtx, {
            type: 'doughnut',
            data: {
                labels: ['医疗保险', '养老保险', '意健险', '万能险', '高端医疗'],
                datasets: [{
                    data: [35, 22, 18, 14, 11],
                    backgroundColor: ['#1a73e8', '#0d9f6e', '#ff6d00', '#6366f1', '#dc2626'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
}
