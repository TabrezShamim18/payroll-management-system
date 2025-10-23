(function () {
    const form = document.getElementById('payrollForm');
    const generateBtn = document.getElementById('generateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultsSection = document.getElementById('results');
    const resultTableBody = document.querySelector('#resultTable tbody');

    function getSelectedMonthInfo(selectEl) {
        const opt = selectEl.options[selectEl.selectedIndex];
        return { index: parseInt(opt.value, 10), name: opt.text, daysInMonth: parseInt(opt.getAttribute('data-days'), 10) };
    }

    function clampInteger(v, min, max) {
        if (!Number.isFinite(v)) return NaN;
        v = Math.trunc(v);
        if (v < min) return min;
        if (v > max) return max;
        return v;
    }

    function showError(message) {
        alert(message);
    }

    function clearResults() {
        resultTableBody.innerHTML = '';
        resultsSection.setAttribute('aria-hidden', 'true');
    }

    function formatCurrency(n) {
        return Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    generateBtn.addEventListener('click', function () {
        const name = document.getElementById('empName').value.trim();
        const monthSelect = document.getElementById('month');
        const daysWorkedRaw = Number(document.getElementById('daysWorked').value);
        const salaryRaw = Number(document.getElementById('salary').value);

        if (!name) { showError('Please enter employee name.'); return; }

        const monthInfo = getSelectedMonthInfo(monthSelect);
        const totalDays = monthInfo.daysInMonth;

        if (!Number.isFinite(daysWorkedRaw)) { showError('Please enter days worked.'); return; }
        const daysWorked = clampInteger(daysWorkedRaw, 0, totalDays);
        if (daysWorked !== daysWorkedRaw) { showError('Days worked must be an integer between 0 and ' + totalDays + '.'); return; }

        if (!Number.isFinite(salaryRaw) || salaryRaw < 0) { showError('Please enter a non-negative salary.'); return; }
        const grossPay = Number(salaryRaw);

        const absentDays = totalDays - daysWorked;
        const dailyPay = grossPay / totalDays;
        const deductions = absentDays * dailyPay;
        const netPay = grossPay - deductions;

        // populate table
        resultTableBody.innerHTML = '';
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${escapeHtml(name)}</td>
            <td>${escapeHtml(monthInfo.name)}</td>
            <td>${daysWorked}</td>
            <td>${formatCurrency(grossPay)}</td>
            <td>${formatCurrency(deductions)}</td>
            <td>${formatCurrency(netPay)}</td>
        `;

        resultTableBody.appendChild(tr);
        resultsSection.setAttribute('aria-hidden', 'false');
    });

    resetBtn.addEventListener('click', function () {
        form.reset();
        clearResults();
    });

    function escapeHtml(unsafe) {
        return unsafe.replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[m]; });
    }

})();
