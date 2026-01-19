// Global State
let currentGPK = null;
let nationalChart = null;
let individualChart = null;

// Helper Functions
function calculateMeanIKT(scores) {
    const values = Object.values(scores);
    return values.reduce((a, b) => a + b, 0) / values.length;
}

function getCategory(score) {
    if (score >= 4.21) return { label: 'Sangat Baik', badge: 'badge-a', color: '#dcfce7', textColor: '#15803d' };
    if (score >= 3.61) return { label: 'Baik', badge: 'badge-b', color: '#dbeafe', textColor: '#1d4ed8' };
    if (score >= 3.01) return { label: 'Cukup', badge: 'badge-c', color: '#fef9c3', textColor: '#a16207' };
    if (score >= 2.51) return { label: 'Kurang', badge: 'badge-d', color: '#ffedd5', textColor: '#c2410c' };
    return { label: 'Kurang Efektif ⚠️', badge: 'badge-e', color: '#fee2e2', textColor: '#b91c1c' };
}

function getLowScoreStatus(pct) {
    if (pct > 20) return { label: 'KINERJA BERMASALAH 🚨', color: 'text-red-600 font-bold' };
    if (pct > 10) return { label: 'PERLU PERBAIKAN ⚠️', color: 'text-orange-600 font-bold' };
    if (pct > 5) return { label: 'PERLU PERHATIAN', color: 'text-yellow-600 font-bold' };
    return { label: 'AMAN', color: 'text-green-600' };
}

// Initialize App
document.addEventListener('DOMContentLoaded', function () {
    initGPKSelector();
    showDashboardView();
});

function initGPKSelector() {
    const selector = document.getElementById('gpkSelector');
    GPK_DATA.forEach(gpk => {
        const option = document.createElement('option');
        option.value = gpk.name;
        option.textContent = gpk.name;
        selector.appendChild(option);
    });

    selector.addEventListener('change', function () {
        if (this.value === 'ALL') {
            showDashboardView();
        } else {
            showReportView(this.value);
        }
    });
}

function showDashboardView() {
    document.getElementById('dashboardView').classList.remove('hidden');
    document.getElementById('reportView').classList.add('hidden');
    document.getElementById('gpkSelector').value = 'ALL';
    currentGPK = null;

    renderNationalStats();
    renderNationalChart();
    renderTopGPKTable();
    renderIndicatorAnalysis();
}

function showReportView(gpkName) {
    const gpk = GPK_DATA.find(g => g.name === gpkName);
    if (!gpk) return;

    currentGPK = gpk;
    document.getElementById('dashboardView').classList.add('hidden');
    document.getElementById('reportView').classList.remove('hidden');

    renderIndividualProfile(gpk);
    renderIndividualChart(gpk);
    renderNarrative(gpk);
    renderStatusList(gpk);
    renderComments(gpk);
    renderAuditTable(gpk);
    renderSchoolsAndRoles(gpk);
}

function renderNationalStats() {
    const totalRespondents = GPK_DATA.reduce((sum, gpk) => sum + gpk.respondents, 0);
    document.getElementById('totalRespondents').textContent = totalRespondents;
    document.getElementById('totalGPK').textContent = GPK_DATA.length;

    // Calculate weighted average IKT
    const indicatorKeys = Object.keys(INDICATOR_LABELS);
    let sumIKT = 0;
    indicatorKeys.forEach(key => {
        let weightedSum = 0;
        GPK_DATA.forEach(gpk => {
            weightedSum += gpk.scores_ikt[key] * gpk.respondents;
        });
        sumIKT += (weightedSum / totalRespondents);
    });
    const avgIKT = sumIKT / indicatorKeys.length;

    document.getElementById('avgIKT').textContent = avgIKT.toFixed(2);
    const category = getCategory(avgIKT);
    document.getElementById('avgCategory').textContent = category.label;

    // Count problematic indicators
    let problematicCount = 0;
    indicatorKeys.forEach(key => {
        let weightedLowPct = 0;
        GPK_DATA.forEach(gpk => {
            weightedLowPct += gpk.scores_low_pct[key] * gpk.respondents;
        });
        const avgLowPct = weightedLowPct / totalRespondents;
        if (avgLowPct > 5) problematicCount++;
    });

    document.getElementById('problematicCount').textContent = problematicCount;
}

function renderNationalChart() {
    const ctx = document.getElementById('nationalChart').getContext('2d');

    const indicatorKeys = Object.keys(INDICATOR_LABELS);
    const labels = indicatorKeys.map(key => key);

    const totalRespondents = GPK_DATA.reduce((sum, gpk) => sum + gpk.respondents, 0);

    const iktData = indicatorKeys.map(key => {
        let weightedSum = 0;
        GPK_DATA.forEach(gpk => {
            weightedSum += gpk.scores_ikt[key] * gpk.respondents;
        });
        return weightedSum / totalRespondents;
    });

    const lowPctData = indicatorKeys.map(key => {
        let weightedSum = 0;
        GPK_DATA.forEach(gpk => {
            weightedSum += gpk.scores_low_pct[key] * gpk.respondents;
        });
        return weightedSum / totalRespondents;
    });

    if (nationalChart) nationalChart.destroy();

    nationalChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Skor IKT',
                    data: iktData,
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                    borderColor: 'rgb(59, 130, 246)',
                    borderWidth: 1,
                    yAxisID: 'y'
                },
                {
                    label: '% Nilai Rendah (1-2)',
                    data: lowPctData,
                    backgroundColor: 'rgba(239, 68, 68, 0.8)',
                    borderColor: 'rgb(239, 68, 68)',
                    borderWidth: 1,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    min: 0,
                    max: 5,
                    title: {
                        display: true,
                        text: 'Skor IKT (0-5)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    min: 0,
                    max: 100,
                    title: {
                        display: true,
                        text: '% Nilai Rendah'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        title: function (context) {
                            return INDICATOR_LABELS[context[0].label];
                        }
                    }
                }
            }
        }
    });
}

function renderTopGPKTable() {
    const sorted = GPK_DATA.map(gpk => ({
        name: gpk.name,
        respondents: gpk.respondents,
        score: calculateMeanIKT(gpk.scores_ikt)
    })).sort((a, b) => b.score - a.score).slice(0, 5);

    const tbody = document.querySelector('#topGPKTable tbody');
    tbody.innerHTML = '';

    sorted.forEach(gpk => {
        const category = getCategory(gpk.score);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="font-medium">${gpk.name}</td>
            <td class="text-right">${gpk.respondents}</td>
            <td class="text-right font-bold score-blue">${gpk.score.toFixed(2)}</td>
            <td class="text-center">
                <span class="badge ${category.badge}">${category.badge.split('-')[1].toUpperCase()}</span>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderIndicatorAnalysis() {
    const indicatorKeys = Object.keys(INDICATOR_LABELS);
    const totalRespondents = GPK_DATA.reduce((sum, gpk) => sum + gpk.respondents, 0);

    const indicators = indicatorKeys.map(key => {
        let weightedSum = 0;
        let weightedLowSum = 0;
        GPK_DATA.forEach(gpk => {
            weightedSum += gpk.scores_ikt[key] * gpk.respondents;
            weightedLowSum += gpk.scores_low_pct[key] * gpk.respondents;
        });
        return {
            key,
            label: INDICATOR_LABELS[key],
            score: weightedSum / totalRespondents,
            lowPct: weightedLowSum / totalRespondents
        };
    });

    const sorted = [...indicators].sort((a, b) => b.score - a.score);

    // Strongest
    const strongestDiv = document.getElementById('strongestIndicators');
    strongestDiv.innerHTML = '';
    sorted.slice(0, 3).forEach(ind => {
        const div = document.createElement('div');
        div.className = 'indicator-item';
        div.innerHTML = `
            <span class="indicator-label">${ind.label}</span>
            <span class="indicator-score score-green">${ind.score.toFixed(2)}</span>
        `;
        strongestDiv.appendChild(div);
    });

    // Weakest
    const weakestDiv = document.getElementById('weakestIndicators');
    weakestDiv.innerHTML = '';
    sorted.reverse().slice(0, 3).forEach(ind => {
        const div = document.createElement('div');
        div.className = 'indicator-item';
        div.innerHTML = `
            <span class="indicator-label">${ind.label}</span>
            <div class="text-right">
                <div class="indicator-score score-red">${ind.score.toFixed(2)}</div>
                <div class="text-xs text-red-400">${ind.lowPct.toFixed(1)}% Nilai Rendah</div>
            </div>
        `;
        weakestDiv.appendChild(div);
    });
}

function renderIndividualProfile(gpk) {
    document.getElementById('profileName').textContent = gpk.name;
    document.getElementById('profileRespondents').textContent = gpk.respondents;

    const meanIKT = calculateMeanIKT(gpk.scores_ikt);
    const category = getCategory(meanIKT);

    const badge = document.getElementById('scoreBadge');
    badge.textContent = category.label;
    badge.className = `score-badge badge ${category.badge}`;
    badge.style.backgroundColor = category.color;
    badge.style.borderColor = category.textColor;
    badge.style.color = category.textColor;

    document.getElementById('scoreNumber').textContent = meanIKT.toFixed(2);
}

function renderIndividualChart(gpk) {
    const ctx = document.getElementById('individualChart').getContext('2d');

    const indicatorKeys = Object.keys(INDICATOR_LABELS);
    const labels = indicatorKeys.map(key => key);

    const iktData = indicatorKeys.map(key => gpk.scores_ikt[key]);
    const lowPctData = indicatorKeys.map(key => gpk.scores_low_pct[key]);

    if (individualChart) individualChart.destroy();

    individualChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Skor IKT',
                    data: iktData,
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                    borderColor: 'rgb(59, 130, 246)',
                    borderWidth: 1,
                    yAxisID: 'y'
                },
                {
                    label: '% Nilai Rendah (1-2)',
                    data: lowPctData,
                    backgroundColor: 'rgba(239, 68, 68, 0.8)',
                    borderColor: 'rgb(239, 68, 68)',
                    borderWidth: 1,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    min: 0,
                    max: 5,
                    title: {
                        display: true,
                        text: 'Skor IKT (0-5)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    min: 0,
                    max: 100,
                    title: {
                        display: true,
                        text: '% Nilai Rendah'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        title: function (context) {
                            return INDICATOR_LABELS[context[0].label];
                        }
                    }
                }
            }
        }
    });
}

function renderNarrative(gpk) {
    const meanIKT = calculateMeanIKT(gpk.scores_ikt);
    const category = getCategory(meanIKT);
    const maxLow = Math.max(...Object.values(gpk.scores_low_pct));

    let narrative = `Secara umum, kinerja ${gpk.name} berada pada kategori <strong>${category.label}</strong> dengan skor Indeks Kinerja Tertimbang (IKT) sebesar <strong>${meanIKT.toFixed(2)}</strong>. `;

    if (maxLow > 20) {
        narrative += `Namun demikian, terdapat indikator yang masuk dalam kategori <strong class="text-red-600">KINERJA BERMASALAH</strong> (>20% nilai rendah), yang memerlukan perhatian segera. `;
    } else if (maxLow > 10) {
        narrative += `Meskipun skor rata-rata baik, terdapat persentase nilai rendah (1-2) yang perlu perbaikan (>10%) pada beberapa aspek. `;
    } else {
        narrative += `Analisis lanjutan menunjukkan tidak ada persentase nilai rendah yang signifikan (<5%), menandakan layanan yang diberikan sudah merata dan stabil. `;
    }

    document.getElementById('narrative').innerHTML = narrative;
}

function renderStatusList(gpk) {
    const sorted = Object.entries(gpk.scores_low_pct)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    const div = document.getElementById('statusList');
    div.innerHTML = '';

    sorted.forEach(([key, pct]) => {
        const status = getLowScoreStatus(pct);
        const item = document.createElement('div');
        item.className = 'status-item';
        item.innerHTML = `
            <div class="status-info">
                <div class="status-name">${INDICATOR_LABELS[key]}</div>
                <div class="status-label ${status.color}">${status.label}</div>
            </div>
            <div class="status-value">
                <div class="status-pct">${pct.toFixed(0)}%</div>
                <div class="status-sublabel">Nilai 1-2</div>
            </div>
        `;
        div.appendChild(item);
    });
}

function renderComments(gpk) {
    // Positive
    const positiveDiv = document.getElementById('positiveComments');
    if (gpk.positive && gpk.positive.length > 0) {
        positiveDiv.innerHTML = gpk.positive.slice(0, 10).map(comment =>
            `<div class="comment-item comment-success">"${comment}"</div>`
        ).join('');
    } else {
        positiveDiv.innerHTML = '<div class="comment-empty">Tidak ada komentar positif.</div>';
    }

    // Constructive
    const constructiveDiv = document.getElementById('constructiveComments');
    if (gpk.constructive && gpk.constructive.length > 0) {
        constructiveDiv.innerHTML = gpk.constructive.slice(0, 10).map(comment =>
            `<div class="comment-item comment-danger">"${comment}"</div>`
        ).join('');
    } else {
        constructiveDiv.innerHTML = '<div class="comment-empty">Tidak ada saran perbaikan.</div>';
    }
}

function renderAuditTable(gpk) {
    const container = document.getElementById('auditTableContainer');
    if (!gpk.low_details || gpk.low_details.length === 0) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    const tbody = document.querySelector('#auditTable tbody');
    tbody.innerHTML = '';

    // Get unique details
    const unique = [];
    const seen = new Set();
    gpk.low_details.forEach(item => {
        const key = `${item.indicator}-${item.score}`;
        if (!seen.has(key)) {
            seen.add(key);
            unique.push(item);
        }
    });

    unique.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="font-medium">${item.label}</td>
            <td class="audit-question">${QUESTION_TEXT[item.indicator] || '-'}</td>
            <td class="text-center">
                <span class="audit-score">${item.score}</span>
            </td>
            <td class="audit-recommendation">${RECOMMENDED_ACTIONS[item.indicator] || 'Lakukan evaluasi mendalam terkait hambatan layanan.'}</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderSchoolsAndRoles(gpk) {
    // Schools
    const schools = [...new Set(gpk.schools.map(s => s.trim().toUpperCase()).filter(s => s.length > 1 && s !== '-'))];
    const schoolsDiv = document.getElementById('schoolsList');
    if (schools.length > 0) {
        schoolsDiv.innerHTML = schools.sort().map(school =>
            `<span class="tag tag-school">${school}</span>`
        ).join('');
    } else {
        schoolsDiv.innerHTML = '<span class="tag-empty">Data sekolah tidak tersedia.</span>';
    }

    // Roles
    const roles = [...new Set(gpk.roles.map(r => r.trim().toUpperCase()).filter(r => r.length > 1 && r !== '-'))];
    const rolesDiv = document.getElementById('rolesList');
    if (roles.length > 0) {
        rolesDiv.innerHTML = roles.sort().map(role =>
            `<span class="tag tag-role">${role}</span>`
        ).join('');
    } else {
        rolesDiv.innerHTML = '<span class="tag-empty">Data jabatan tidak tersedia.</span>';
    }
}

function exportToWord() {
    const title = currentGPK ? `Laporan_${currentGPK.name.replace(/[^a-zA-Z0-9]/g, '_')}` : "Laporan_Kabupaten_GPK";
    alert(`Fungsi export Word akan segera tersedia. File: ${title}.doc`);
    // TODO: Implement actual Word export
}

function exportToExcel() {
    const title = currentGPK ? `Data_${currentGPK.name.replace(/[^a-zA-Z0-9]/g, '_')}` : "Data_Nasional_GPK";
    alert(`Fungsi export Excel akan segera tersedia. File: ${title}.xls`);
    // TODO: Implement actual Excel export
}
