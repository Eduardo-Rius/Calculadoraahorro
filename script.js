document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calculator-form');
    const resetBtn = document.getElementById('reset-btn');
    
    // Inputs
    const currencySelect = document.getElementById('currency');
    const initialPrincipalInput = document.getElementById('initialPrincipal');
    const yearsInput = document.getElementById('years');
    const rateInput = document.getElementById('annualRatePercent');
    const contributionInput = document.getElementById('monthlyContribution');
    const timingSelect = document.getElementById('contributionTiming');

    // Display elements
    const totalInvestedEl = document.getElementById('total-invested');
    const interestEarnedEl = document.getElementById('interest-earned');
    const futureValueEl = document.getElementById('future-value');

    let donutChart = null;
    let lineChart = null;

    const formatter = (currency) => new Intl.NumberFormat(currency === 'MXN' ? 'es-MX' : 'en-US', {
        style: 'currency',
        currency: currency,
    });

    function calculate() {
        const initialPrincipal = parseFloat(initialPrincipalInput.value) || 0;
        const years = parseFloat(yearsInput.value) || 0;
        const annualRate = parseFloat(rateInput.value) || 0;
        const monthlyContribution = parseFloat(contributionInput.value) || 0;
        const timing = timingSelect.value;
        const currency = currencySelect.value;

        const months = Math.round(years * 12);
        const monthlyRate = (annualRate / 100) / 12;

        let balance = initialPrincipal;
        let cumulativeInvested = initialPrincipal;
        
        const balanceData = [initialPrincipal];
        const investedData = [initialPrincipal];
        const labels = ['Month 0'];

        for (let i = 1; i <= months; i++) {
            if (timing === 'START_OF_MONTH') {
                balance = (balance + monthlyContribution) * (1 + monthlyRate);
            } else {
                balance = (balance * (1 + monthlyRate)) + monthlyContribution;
            }
            
            cumulativeInvested += monthlyContribution;
            
            // Collect data for charts (limit granularity for very long durations)
            if (months <= 60 || i % Math.ceil(months / 60) === 0 || i === months) {
                balanceData.push(balance.toFixed(2));
                investedData.push(cumulativeInvested.toFixed(2));
                labels.push(`Month ${i}`);
            }
        }

        const interestEarned = balance - cumulativeInvested;
        const f = formatter(currency);

        // Update KPIs
        totalInvestedEl.textContent = f.format(cumulativeInvested);
        interestEarnedEl.textContent = f.format(interestEarned);
        interestEarnedEl.style.color = interestEarned < 0 ? '#ef4444' : '#10b981';
        futureValueEl.textContent = f.format(balance);

        updateCharts(cumulativeInvested, interestEarned, labels, balanceData, investedData);
    }

    function updateCharts(invested, interest, labels, balanceData, investedData) {
        // Donut Chart
        const donutCtx = document.getElementById('donutChart').getContext('2d');
        if (donutChart) donutChart.destroy();
        
        // Handle negative interest for the donut chart
        const interestDisplay = Math.max(0, interest);
        const isLoss = interest < 0;

        donutChart = new Chart(donutCtx, {
            type: 'doughnut',
            data: {
                labels: ['Invested', isLoss ? 'Loss' : 'Interest'],
                datasets: [{
                    data: [invested, interestDisplay],
                    backgroundColor: ['#2563eb', isLoss ? '#ef4444' : '#10b981'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                },
                cutout: '70%'
            }
        });

        // Line Chart
        const lineCtx = document.getElementById('lineChart').getContext('2d');
        if (lineChart) lineChart.destroy();

        lineChart = new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Total Balance',
                        data: balanceData,
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Total Invested',
                        data: investedData,
                        borderColor: '#64748b',
                        borderDash: [5, 5],
                        fill: false,
                        tension: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: value => formatter(currencySelect.value).format(value)
                        }
                    }
                }
            }
        });
    }

    // Event Listeners
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        calculate();
    });

    [initialPrincipalInput, yearsInput, rateInput, contributionInput, timingSelect, currencySelect].forEach(input => {
        input.addEventListener('input', calculate);
    });

    resetBtn.addEventListener('click', () => {
        form.reset();
        calculate();
    });

    // Initial calculation
    calculate();
});
