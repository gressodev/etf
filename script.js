// Historical 10-year total-return estimates (dividends reinvested) for planning.
const ETF_DATA = {
    VOO: { return: 14.52, yield: 1.10, name: 'Vanguard S&P 500 ETF' },
    QQQ: { return: 19.30, yield: 0.46, name: 'Invesco QQQ Trust' },
    VTI: { return: 13.90, yield: 1.10, name: 'Vanguard Total Stock Market' },
    SCHD: { return: 11.78, yield: 3.76, name: 'Schwab US Dividend Equity' },
    SPY: { return: 14.50, yield: 1.09, name: 'SPDR S&P 500 ETF Trust' },
    IVV: { return: 14.52, yield: 1.10, name: 'iShares Core S&P 500 ETF' },
    VIG: { return: 12.40, yield: 1.70, name: 'Vanguard Dividend Appreciation' },
    IWM: { return: 9.80, yield: 1.20, name: 'iShares Russell 2000' },
    VXUS: { return: 5.80, yield: 3.00, name: 'Vanguard Total International Stock' },
    VNQ: { return: 6.50, yield: 3.90, name: 'Vanguard Real Estate' },
    BND: { return: 1.50, yield: 3.40, name: 'Vanguard Total Bond Market' },
    GLD: { return: 10.20, yield: 0.00, name: 'SPDR Gold Shares' }
};

const CHIP_TICKERS = ['VOO', 'QQQ', 'VTI', 'SCHD', 'VXUS', 'BND'];

const I18N = {
    en: {
        title: 'ETF Growth Planner',
        subtitle: 'Compare funds, inflation, dividends, and a savings goal',
        investmentDetails: 'Investment Details',
        etfTicker: 'ETF Ticker',
        updateData: 'Update Data',
        compareWith: 'Compare with another ETF',
        initialDeposit: 'Initial Deposit ($)',
        monthlyContribution: 'Monthly Contribution ($)',
        timeHorizon: 'Time Horizon (Years)',
        expectedReturn: 'Expected Annual Return (%)',
        inflation: 'Inflation (%)',
        targetAmount: 'Goal (optional, $)',
        targetPlaceholder: 'e.g. 500000',
        reinvestDividends: 'Reinvest dividends',
        showScenarios: 'Show conservative / optimistic range',
        showRealValue: 'Show inflation-adjusted value',
        calculate: 'Calculate Growth',
        totalValue: 'Total Value',
        totalContributed: 'Total Contributed',
        interestEarned: 'Growth',
        realValue: 'Real Value (today $)',
        yearByYear: 'Year-by-year',
        hideTable: 'Hide table',
        showTable: 'Show table',
        colYear: 'Year',
        colContributed: 'Contributed',
        colValue: 'Value',
        colGrowth: 'Growth',
        colReal: 'Real',
        disclaimer: 'Historical 10-year total returns are estimates for planning only, not a forecast or advice.',
        loaded: (name, ret, yld) => `Loaded ${name}. Avg. return ${ret}% · yield ${yld}%`,
        notFound: 'Ticker not found in the local database',
        chartValue: 'Portfolio',
        chartContributed: 'Contributed',
        chartReal: 'Inflation-adjusted',
        chartConservative: 'Conservative',
        chartOptimistic: 'Optimistic',
        goalReached: (target, surplus) => `On track for ${target}. Projected surplus: ${surplus}.`,
        goalShort: (target, monthly, gap) => `To reach ${target}, contribute about ${monthly}/mo (shortfall ${gap}).`,
        goalExact: (target) => `This plan lands on the ${target} goal.`,
        compareResult: (a, av, b, bv, winner) => `${a}: ${av} vs ${b}: ${bv}. ${winner} finishes ahead.`,
        priceReturnHint: (price, yld) => `Using price return ${price}% (yield ${yld}% taken as cash).`
    },
    ru: {
        title: 'Планировщик роста ETF',
        subtitle: 'Сравнение фондов, инфляция, дивиденды и цель накопления',
        investmentDetails: 'Параметры инвестиций',
        etfTicker: 'Тикер ETF',
        updateData: 'Обновить',
        compareWith: 'Сравнить с другим ETF',
        initialDeposit: 'Первый взнос ($)',
        monthlyContribution: 'Ежемесячное пополнение ($)',
        timeHorizon: 'Горизонт (лет)',
        expectedReturn: 'Ожидаемая доходность (% год)',
        inflation: 'Инфляция (%)',
        targetAmount: 'Цель (необязательно, $)',
        targetPlaceholder: 'например 500000',
        reinvestDividends: 'Реинвестировать дивиденды',
        showScenarios: 'Показать консервативный / оптимистичный диапазон',
        showRealValue: 'Показать стоимость с учётом инфляции',
        calculate: 'Рассчитать рост',
        totalValue: 'Итоговая стоимость',
        totalContributed: 'Вложено',
        interestEarned: 'Прирост',
        realValue: 'Реальная стоимость (в сегодняшних $)',
        yearByYear: 'По годам',
        hideTable: 'Скрыть таблицу',
        showTable: 'Показать таблицу',
        colYear: 'Год',
        colContributed: 'Вложено',
        colValue: 'Стоимость',
        colGrowth: 'Прирост',
        colReal: 'Реальная',
        disclaimer: 'Историческая 10-летняя доходность — оценка для планирования, не прогноз и не рекомендация.',
        loaded: (name, ret, yld) => `Загружен ${name}. Ср. доходность ${ret}% · див. ${yld}%`,
        notFound: 'Тикер не найден в локальной базе',
        chartValue: 'Портфель',
        chartContributed: 'Вложено',
        chartReal: 'С учётом инфляции',
        chartConservative: 'Консервативный',
        chartOptimistic: 'Оптимистичный',
        goalReached: (target, surplus) => `План покрывает цель ${target}. Запас: ${surplus}.`,
        goalShort: (target, monthly, gap) => `Чтобы накопить ${target}, нужно около ${monthly}/мес (не хватает ${gap}).`,
        goalExact: (target) => `План выходит ровно на цель ${target}.`,
        compareResult: (a, av, b, bv, winner) => `${a}: ${av} против ${b}: ${bv}. Впереди ${winner}.`,
        priceReturnHint: (price, yld) => `Считаем ценовую доходность ${price}% (дивиденды ${yld}% как кэш).`
    }
};

const form = document.getElementById('calculator-form');
const tickerInput = document.getElementById('ticker');
const fetchBtn = document.getElementById('fetch-btn');
const compareToggle = document.getElementById('compare-toggle');
const compareFields = document.getElementById('compare-fields');
const compareTickerInput = document.getElementById('compare-ticker');
const compareFetchBtn = document.getElementById('compare-fetch-btn');
const initialDepositInput = document.getElementById('initial-deposit');
const monthlyContributionInput = document.getElementById('monthly-contribution');
const yearsInput = document.getElementById('years');
const yearsRange = document.getElementById('years-range');
const returnRateInput = document.getElementById('return-rate');
const inflationRateInput = document.getElementById('inflation-rate');
const targetAmountInput = document.getElementById('target-amount');
const reinvestToggle = document.getElementById('reinvest-toggle');
const scenariosToggle = document.getElementById('scenarios-toggle');
const realToggle = document.getElementById('real-toggle');
const tickerChips = document.getElementById('ticker-chips');
const primaryHint = document.getElementById('primary-hint');
const compareHint = document.getElementById('compare-hint');
const totalValueEl = document.getElementById('total-value');
const totalContributedEl = document.getElementById('total-contributed');
const interestEarnedEl = document.getElementById('interest-earned');
const realValueEl = document.getElementById('real-value');
const realCard = document.getElementById('real-card');
const goalBanner = document.getElementById('goal-banner');
const compareBanner = document.getElementById('compare-banner');
const breakdownBody = document.getElementById('breakdown-body');
const tableWrap = document.getElementById('table-wrap');
const toggleTableBtn = document.getElementById('toggle-table-btn');
const realColHead = document.getElementById('real-col-head');
const ctx = document.getElementById('growthChart').getContext('2d');

let growthChart;
let lang = localStorage.getItem('etf_lang') || 'en';
let tableVisible = true;
let primaryMeta = { ...ETF_DATA.VOO, ticker: 'VOO' };
let compareMeta = { ...ETF_DATA.QQQ, ticker: 'QQQ' };

function t(key) {
    return I18N[lang][key];
}

function locale() {
    return lang === 'ru' ? 'ru-RU' : 'en-US';
}

function formatCurrency(num) {
    return new Intl.NumberFormat(locale(), {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(num);
}

function applyI18n() {
    document.documentElement.lang = lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        const value = t(key);
        if (typeof value === 'string') el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    document.getElementById('lang-ru').classList.toggle('active', lang === 'ru');
    toggleTableBtn.textContent = tableVisible ? t('hideTable') : t('showTable');
    refreshHints();
}

function refreshHints() {
    if (primaryMeta) {
        setHint(primaryHint, I18N[lang].loaded(primaryMeta.name, primaryMeta.return.toFixed(2), primaryMeta.yield.toFixed(2)), '#10b981');
        if (!reinvestToggle.checked) {
            const price = Math.max(primaryMeta.return - primaryMeta.yield, 0);
            primaryHint.innerHTML += `<br>${I18N[lang].priceReturnHint(price.toFixed(2), primaryMeta.yield.toFixed(2))}`;
        }
    }
    if (compareMeta && compareToggle.checked) {
        setHint(compareHint, I18N[lang].loaded(compareMeta.name, compareMeta.return.toFixed(2), compareMeta.yield.toFixed(2)), '#f472b6');
    }
}

function setHint(el, text, color) {
    el.textContent = text;
    el.style.color = color || '';
}

function effectiveRate(meta, fallbackRate) {
    if (!meta) return fallbackRate;
    if (reinvestToggle.checked) return meta.return;
    return Math.max(meta.return - meta.yield, 0);
}

function projectSeries(initial, monthly, years, annualRate, inflationRate) {
    const monthlyRate = annualRate / 100 / 12;
    const labels = [];
    const values = [];
    const contributed = [];
    const realValues = [];
    let balance = initial;
    let paid = initial;

    for (let year = 0; year <= years; year++) {
        labels.push(String(year));
        values.push(balance);
        contributed.push(paid);
        realValues.push(balance / Math.pow(1 + inflationRate / 100, year));

        if (year < years) {
            for (let m = 0; m < 12; m++) {
                balance = balance * (1 + monthlyRate) + monthly;
                paid += monthly;
            }
        }
    }

    return { labels, values, contributed, realValues, finalValue: balance, totalContributed: paid };
}

function requiredMonthly(target, initial, years, annualRate) {
    const r = annualRate / 100 / 12;
    const n = years * 12;
    const growthOfPrincipal = initial * Math.pow(1 + r, n);
    if (target <= growthOfPrincipal) return 0;
    if (Math.abs(r) < 1e-10) return (target - initial) / n;
    return (target - growthOfPrincipal) * r / (Math.pow(1 + r, n) - 1);
}

function cacheKey(ticker) {
    const today = new Date().toISOString().split('T')[0];
    return `etf_data_${ticker}_${today}`;
}

function applyPrimary(data, ticker) {
    primaryMeta = { ...data, ticker };
    returnRateInput.value = effectiveRate(data, data.return).toFixed(2);
    flash(returnRateInput);
    refreshHints();
}

function applyCompare(data, ticker) {
    compareMeta = { ...data, ticker };
    refreshHints();
}

function flash(input) {
    input.style.backgroundColor = '#1e293b';
    setTimeout(() => {
        input.style.backgroundColor = '';
    }, 280);
}

async function fetchETFData(ticker, target) {
    const symbol = (ticker || '').trim().toUpperCase();
    if (!symbol) return;

    const key = cacheKey(symbol);
    const cached = localStorage.getItem(key);
    if (cached) {
        const data = JSON.parse(cached);
        if (target === 'compare') applyCompare(data, symbol);
        else applyPrimary(data, symbol);
        calculateAndRender();
        return;
    }

    const button = target === 'compare' ? compareFetchBtn : fetchBtn;
    const hint = target === 'compare' ? compareHint : primaryHint;
    button.textContent = lang === 'ru' ? '...' : 'Loading...';
    button.disabled = true;

    window.setTimeout(() => {
        const data = ETF_DATA[symbol];
        if (data) {
            localStorage.setItem(key, JSON.stringify(data));
            if (target === 'compare') applyCompare(data, symbol);
            else applyPrimary(data, symbol);
        } else {
            setHint(hint, t('notFound'), '#ef4444');
        }
        button.textContent = t('updateData');
        button.disabled = false;
        calculateAndRender();
    }, 450);
}

function renderChips() {
    tickerChips.innerHTML = '';
    CHIP_TICKERS.forEach((symbol) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip' + (tickerInput.value.toUpperCase() === symbol ? ' active' : '');
        chip.textContent = symbol;
        chip.addEventListener('click', () => {
            tickerInput.value = symbol;
            fetchETFData(symbol, 'primary');
            renderChips();
        });
        tickerChips.appendChild(chip);
    });
}

function calculateAndRender() {
    const initial = parseFloat(initialDepositInput.value) || 0;
    const monthly = parseFloat(monthlyContributionInput.value) || 0;
    const years = Math.max(1, parseFloat(yearsInput.value) || 10);
    const inflation = parseFloat(inflationRateInput.value) || 0;
    const target = parseFloat(targetAmountInput.value);
    const baseRate = parseFloat(returnRateInput.value) || 0;
    const showReal = realToggle.checked;
    const showCompare = compareToggle.checked && compareMeta;
    const showScenarios = scenariosToggle.checked && !showCompare;

    const base = projectSeries(initial, monthly, years, baseRate, inflation);
    const conservative = projectSeries(initial, monthly, years, Math.max(baseRate - 4, -20), inflation);
    const optimistic = projectSeries(initial, monthly, years, baseRate + 3, inflation);
    const compareRate = showCompare ? effectiveRate(compareMeta, compareMeta.return) : 0;
    const compare = showCompare ? projectSeries(initial, monthly, years, compareRate, inflation) : null;

    totalValueEl.textContent = formatCurrency(base.finalValue);
    totalContributedEl.textContent = formatCurrency(base.totalContributed);
    interestEarnedEl.textContent = formatCurrency(base.finalValue - base.totalContributed);
    realValueEl.textContent = formatCurrency(base.realValues[base.realValues.length - 1]);
    realCard.classList.toggle('hidden', !showReal);
    document.querySelector('.summary-cards').classList.toggle('has-real', showReal);

    renderGoal(target, base, initial, years, baseRate);
    renderCompareBanner(showCompare, base, compare);
    renderChart(base, conservative, optimistic, compare, showScenarios, showReal);
    renderTable(base, showReal);
    persistForm();
}

function renderGoal(target, base, initial, years, baseRate) {
    if (!target || target <= 0) {
        goalBanner.classList.add('hidden');
        goalBanner.textContent = '';
        return;
    }

    const gap = target - base.finalValue;
    goalBanner.classList.remove('hidden', 'on-track', 'off-track');

    if (Math.abs(gap) < 1) {
        goalBanner.textContent = I18N[lang].goalExact(formatCurrency(target));
        goalBanner.classList.add('on-track');
        return;
    }

    if (gap < 0) {
        goalBanner.textContent = I18N[lang].goalReached(formatCurrency(target), formatCurrency(-gap));
        goalBanner.classList.add('on-track');
        return;
    }

    const needed = requiredMonthly(target, initial, years, baseRate);
    goalBanner.textContent = I18N[lang].goalShort(
        formatCurrency(target),
        formatCurrency(needed),
        formatCurrency(gap)
    );
    goalBanner.classList.add('off-track');
}

function renderCompareBanner(showCompare, base, compare) {
    if (!showCompare || !compare) {
        compareBanner.classList.add('hidden');
        compareBanner.textContent = '';
        return;
    }

    const a = primaryMeta.ticker || tickerInput.value.toUpperCase();
    const b = compareMeta.ticker || compareTickerInput.value.toUpperCase();
    const winner = base.finalValue >= compare.finalValue ? a : b;
    compareBanner.classList.remove('hidden');
    compareBanner.textContent = I18N[lang].compareResult(
        a,
        formatCurrency(base.finalValue),
        b,
        formatCurrency(compare.finalValue),
        winner
    );
}

function makeGradient(color) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 360);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
    return gradient;
}

function renderChart(base, conservative, optimistic, compare, showScenarios, showReal) {
    if (growthChart) growthChart.destroy();

    const datasets = [
        {
            label: t('chartValue'),
            data: base.values,
            borderColor: '#2563eb',
            backgroundColor: makeGradient('rgba(37, 99, 235, 0.35)'),
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointRadius: 0,
            pointHoverRadius: 5
        },
        {
            label: t('chartContributed'),
            data: base.contributed,
            borderColor: '#94a3b8',
            borderDash: [6, 4],
            borderWidth: 2,
            fill: false,
            tension: 0.2,
            pointRadius: 0
        }
    ];

    if (showReal) {
        datasets.push({
            label: t('chartReal'),
            data: base.realValues,
            borderColor: '#38bdf8',
            borderWidth: 2,
            fill: false,
            tension: 0.35,
            pointRadius: 0
        });
    }

    if (showScenarios) {
        datasets.push({
            label: t('chartConservative'),
            data: conservative.values,
            borderColor: '#64748b',
            borderDash: [4, 4],
            borderWidth: 1.5,
            fill: false,
            tension: 0.35,
            pointRadius: 0
        });
        datasets.push({
            label: t('chartOptimistic'),
            data: optimistic.values,
            borderColor: '#8b5cf6',
            borderDash: [4, 4],
            borderWidth: 1.5,
            fill: false,
            tension: 0.35,
            pointRadius: 0
        });
    }

    if (compare) {
        const label = compareMeta.ticker || 'Compare';
        datasets.push({
            label,
            data: compare.values,
            borderColor: '#f472b6',
            borderWidth: 2.5,
            fill: false,
            tension: 0.35,
            pointRadius: 0
        });
    }

    growthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: base.labels.map((year) => (lang === 'ru' ? `Год ${year}` : `Year ${year}`)),
            datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#94a3b8', boxWidth: 12, font: { size: 11 } }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label(context) {
                            return `${context.dataset.label}: ${formatCurrency(context.raw)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#94a3b8', maxTicksLimit: 12 }
                },
                y: {
                    grid: { color: '#334155', borderDash: [5, 5] },
                    ticks: {
                        color: '#94a3b8',
                        callback(value) {
                            if (Math.abs(value) >= 1000000) return '$' + (value / 1000000).toFixed(1) + 'M';
                            return '$' + Math.round(value / 1000) + 'k';
                        }
                    }
                }
            },
            interaction: { mode: 'nearest', axis: 'x', intersect: false }
        }
    });
}

function renderTable(base, showReal) {
    realColHead.classList.toggle('hidden', !showReal);
    breakdownBody.innerHTML = '';

    base.labels.forEach((year, index) => {
        const value = base.values[index];
        const contributed = base.contributed[index];
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${year}</td>
            <td>${formatCurrency(contributed)}</td>
            <td>${formatCurrency(value)}</td>
            <td>${formatCurrency(value - contributed)}</td>
            ${showReal ? `<td>${formatCurrency(base.realValues[index])}</td>` : ''}
        `;
        breakdownBody.appendChild(row);
    });
}

function persistForm() {
    const snapshot = {
        ticker: tickerInput.value,
        compare: compareToggle.checked,
        compareTicker: compareTickerInput.value,
        initial: initialDepositInput.value,
        monthly: monthlyContributionInput.value,
        years: yearsInput.value,
        returnRate: returnRateInput.value,
        inflation: inflationRateInput.value,
        target: targetAmountInput.value,
        reinvest: reinvestToggle.checked,
        scenarios: scenariosToggle.checked,
        real: realToggle.checked
    };
    localStorage.setItem('etf_planner_form', JSON.stringify(snapshot));
}

function restoreForm() {
    const raw = localStorage.getItem('etf_planner_form');
    if (!raw) return;
    try {
        const snapshot = JSON.parse(raw);
        tickerInput.value = snapshot.ticker || 'VOO';
        compareToggle.checked = Boolean(snapshot.compare);
        compareTickerInput.value = snapshot.compareTicker || 'QQQ';
        initialDepositInput.value = snapshot.initial ?? '10000';
        monthlyContributionInput.value = snapshot.monthly ?? '500';
        yearsInput.value = snapshot.years ?? '10';
        yearsRange.value = yearsInput.value;
        returnRateInput.value = snapshot.returnRate ?? '14.52';
        inflationRateInput.value = snapshot.inflation ?? '2.5';
        targetAmountInput.value = snapshot.target ?? '';
        reinvestToggle.checked = snapshot.reinvest !== false;
        scenariosToggle.checked = snapshot.scenarios !== false;
        realToggle.checked = snapshot.real !== false;
        compareFields.classList.toggle('hidden', !compareToggle.checked);
    } catch (error) {
        console.warn('Could not restore planner form', error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    restoreForm();
    applyI18n();
    renderChips();

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            lang = btn.dataset.lang;
            localStorage.setItem('etf_lang', lang);
            applyI18n();
            calculateAndRender();
        });
    });

    yearsRange.addEventListener('input', (e) => {
        yearsInput.value = e.target.value;
        calculateAndRender();
    });
    yearsInput.addEventListener('input', (e) => {
        yearsRange.value = e.target.value;
        calculateAndRender();
    });

    [tickerInput, compareTickerInput].forEach((input) => {
        input.addEventListener('focus', function () {
            this.select();
        });
        input.addEventListener('change', function () {
            this.value = this.value.toUpperCase();
        });
    });

    fetchBtn.addEventListener('click', () => fetchETFData(tickerInput.value, 'primary'));
    compareFetchBtn.addEventListener('click', () => fetchETFData(compareTickerInput.value, 'compare'));

    tickerInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            fetchETFData(tickerInput.value, 'primary');
        }
    });

    compareToggle.addEventListener('change', () => {
        compareFields.classList.toggle('hidden', !compareToggle.checked);
        if (compareToggle.checked) fetchETFData(compareTickerInput.value, 'compare');
        else calculateAndRender();
    });

    reinvestToggle.addEventListener('change', () => {
        if (primaryMeta) applyPrimary(primaryMeta, primaryMeta.ticker);
        calculateAndRender();
    });

    [scenariosToggle, realToggle, inflationRateInput, targetAmountInput, initialDepositInput, monthlyContributionInput, returnRateInput]
        .forEach((el) => el.addEventListener('input', calculateAndRender));

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        fetchETFData(tickerInput.value, 'primary');
    });

    toggleTableBtn.addEventListener('click', () => {
        tableVisible = !tableVisible;
        tableWrap.classList.toggle('hidden', !tableVisible);
        toggleTableBtn.textContent = tableVisible ? t('hideTable') : t('showTable');
    });

    const known = ETF_DATA[tickerInput.value.toUpperCase()];
    if (known) primaryMeta = { ...known, ticker: tickerInput.value.toUpperCase() };
    const knownCompare = ETF_DATA[compareTickerInput.value.toUpperCase()];
    if (knownCompare) compareMeta = { ...knownCompare, ticker: compareTickerInput.value.toUpperCase() };

    refreshHints();
    calculateAndRender();
});
