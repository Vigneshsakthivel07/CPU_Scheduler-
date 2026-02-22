// ===== GLOBAL STATE =====
let currentUser = null;
let currentAlgorithm = null;
let processes = [];
let comparisonProcesses = [];
let simulationResults = null;
let stepMode = false;
let currentStep = 0;
let simulationHistory = [];

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');

        // Update user name displays
        if (currentUser) {
            const userNameElements = ['userName', 'userName2', 'userName3', 'userName4'];
            userNameElements.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.textContent = currentUser.name;
                }
            });
        }

        // Load history if navigating to history page
        if (pageId === 'historyPage') {
            loadHistory();
        }

        // Apply OS-themed background for simulator page
        if (pageId === 'simulatorPage' && currentAlgorithm) {
            applyAlgorithmBackground(currentAlgorithm);
        }
    }
}

// ===== AUTHENTICATION =====
function handleSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;

    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }

    // Store user data
    const users = JSON.parse(localStorage.getItem('cpuSchedulerUsers') || '[]');

    // Check if user already exists
    if (users.find(u => u.email === email)) {
        alert('User with this email already exists. Please login.');
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('cpuSchedulerUsers', JSON.stringify(users));

    alert('Account created successfully! Please login.');
    showPage('loginPage');

    // Clear form
    document.getElementById('signupForm').reset();
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('cpuSchedulerUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showPage('dashboardPage');
        document.getElementById('loginForm').reset();
    } else {
        alert('Invalid email or password');
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    processes = [];
    comparisonProcesses = [];
    currentAlgorithm = null;
    showPage('landingPage');
}

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showPage('dashboardPage');
    }

    // Initialize animations
    createFloatingBlocks();
});

// ===== PASSWORD STRENGTH CHECKER =====
function checkPasswordStrength(password) {
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');

    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    const width = (strength / 5) * 100;
    strengthBar.style.width = width + '%';

    if (strength <= 1) {
        strengthBar.style.background = '#ff0055';
        strengthText.textContent = 'Weak password';
        strengthText.style.color = '#ff0055';
    } else if (strength <= 3) {
        strengthBar.style.background = '#ffaa00';
        strengthText.textContent = 'Medium password';
        strengthText.style.color = '#ffaa00';
    } else {
        strengthBar.style.background = '#00ff88';
        strengthText.textContent = 'Strong password';
        strengthText.style.color = '#00ff88';
    }
}

// ===== ALGORITHM SELECTION =====
function selectAlgorithm(algo) {
    currentAlgorithm = algo;
    processes = [];
    simulationResults = null;

    const algoNames = {
        'fcfs': 'First Come First Serve (FCFS)',
        'sjf-np': 'Shortest Job First (Non-Preemptive)',
        'sjf-p': 'Shortest Job First (Preemptive)',
        'srtf': 'Shortest Remaining Time First (SRTF)',
        'rr': 'Round Robin (RR)',
        'priority-np': 'Priority Scheduling (Non-Preemptive)',
        'priority-p': 'Priority Scheduling (Preemptive)',
        'priority-rr': 'Priority + Round Robin'
    };

    document.getElementById('currentAlgoName').textContent = algoNames[algo];

    // Show/hide priority and quantum inputs based on algorithm
    const priorityInput = document.getElementById('priority');
    const quantumInput = document.getElementById('quantumInput');

    if (algo.includes('priority')) {
        priorityInput.style.display = 'block';
    } else {
        priorityInput.style.display = 'none';
    }

    if (algo === 'rr' || algo === 'priority-rr') {
        quantumInput.style.display = 'flex';
    } else {
        quantumInput.style.display = 'none';
    }

    showPage('simulatorPage');
    updateProcessTable();
}

// ===== PROCESS MANAGEMENT =====
function addProcess() {
    const processId = document.getElementById('processId').value.trim();
    const arrivalTime = parseInt(document.getElementById('arrivalTime').value);
    const burstTime = parseInt(document.getElementById('burstTime').value);
    const priority = parseInt(document.getElementById('priority').value) || 0;

    if (!processId) {
        alert('Please enter a Process ID');
        return;
    }

    if (isNaN(arrivalTime) || arrivalTime < 0) {
        alert('Please enter a valid Arrival Time (>= 0)');
        return;
    }

    if (isNaN(burstTime) || burstTime < 1) {
        alert('Please enter a valid Burst Time (>= 1)');
        return;
    }

    // Check for duplicate process ID
    if (processes.find(p => p.id === processId)) {
        alert('Process ID already exists');
        return;
    }

    const process = {
        id: processId,
        arrivalTime: arrivalTime,
        burstTime: burstTime,
        priority: priority,
        remainingTime: burstTime
    };

    processes.push(process);
    updateProcessTable();

    // Clear inputs
    document.getElementById('processId').value = '';
    document.getElementById('arrivalTime').value = '';
    document.getElementById('burstTime').value = '';
    document.getElementById('priority').value = '';
}

function deleteProcess(processId) {
    processes = processes.filter(p => p.id !== processId);
    updateProcessTable();
}

function updateProcessTable() {
    const tableContainer = document.getElementById('processTable');

    if (processes.length === 0) {
        tableContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No processes added yet</p>';
        return;
    }

    let tableHTML = '<table><thead><tr>';
    tableHTML += '<th>Process ID</th>';
    tableHTML += '<th>Arrival Time</th>';
    tableHTML += '<th>Burst Time</th>';

    if (currentAlgorithm && currentAlgorithm.includes('priority')) {
        tableHTML += '<th>Priority</th>';
    }

    tableHTML += '<th>Action</th>';
    tableHTML += '</tr></thead><tbody>';

    processes.forEach(process => {
        tableHTML += '<tr>';
        tableHTML += `<td>${process.id}</td>`;
        tableHTML += `<td>${process.arrivalTime}</td>`;
        tableHTML += `<td>${process.burstTime}</td>`;

        if (currentAlgorithm && currentAlgorithm.includes('priority')) {
            tableHTML += `<td>${process.priority}</td>`;
        }

        tableHTML += `<td><button class="delete-btn" onclick="deleteProcess('${process.id}')">Delete</button></td>`;
        tableHTML += '</tr>';
    });

    tableHTML += '</tbody></table>';
    tableContainer.innerHTML = tableHTML;
}

// ===== SIMULATION CONTROL =====
function runSimulation() {
    if (processes.length === 0) {
        alert('Please add at least one process');
        return;
    }

    stepMode = false;
    executeSimulation();
}

function stepByStep() {
    if (processes.length === 0) {
        alert('Please add at least one process');
        return;
    }

    stepMode = true;
    currentStep = 0;
    alert('Step-by-step mode activated. Click "Step-by-Step" button to advance through execution.');
    executeSimulation();
}

function executeSimulation() {
    const timeQuantum = parseInt(document.getElementById('timeQuantum').value) || 2;

    // Call appropriate algorithm
    let results;
    switch (currentAlgorithm) {
        case 'fcfs':
            results = scheduleFCFS([...processes]);
            break;
        case 'sjf-np':
            results = scheduleSJF([...processes], false);
            break;
        case 'sjf-p':
            results = scheduleSJF([...processes], true);
            break;
        case 'srtf':
            results = scheduleSRTF([...processes]);
            break;
        case 'rr':
            results = scheduleRoundRobin([...processes], timeQuantum);
            break;
        case 'priority-np':
            results = schedulePriority([...processes], false);
            break;
        case 'priority-p':
            results = schedulePriority([...processes], true);
            break;
        case 'priority-rr':
            results = schedulePriorityRR([...processes], timeQuantum);
            break;
        default:
            alert('Please select an algorithm');
            return;
    }

    simulationResults = results;
    displayResults(results);
}

function resetSimulation() {
    processes = [];
    simulationResults = null;
    stepMode = false;
    currentStep = 0;
    updateProcessTable();
    document.getElementById('resultsPanel').style.display = 'none';
}

// ===== RESULTS DISPLAY =====
function displayResults(results) {
    const resultsPanel = document.getElementById('resultsPanel');
    resultsPanel.style.display = 'block';

    // Display Gantt Chart
    displayGanttChart(results.ganttChart);

    // Display Results Table
    displayResultsTable(results.processes);

    // Display Statistics
    displayStatistics(results.processes);

    // Scroll to results
    resultsPanel.scrollIntoView({ behavior: 'smooth' });
}

function displayGanttChart(ganttChart) {
    const container = document.getElementById('ganttChart');

    if (!ganttChart || ganttChart.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No Gantt chart data available</p>';
        return;
    }

    const maxTime = ganttChart[ganttChart.length - 1].end;
    const pixelsPerUnit = Math.max(40, Math.min(100, 800 / maxTime));

    let html = '<h3 style="margin-bottom: 1rem; color: var(--cyber-violet);">Gantt Chart</h3>';
    html += '<div class="gantt-timeline">';

    ganttChart.forEach((block, index) => {
        const width = (block.end - block.start) * pixelsPerUnit;
        html += `<div class="gantt-block" style="width: ${width}px; animation-delay: ${index * 0.1}s;">`;
        html += `<span>${block.process}</span>`;
        html += `<span class="gantt-label">${block.start}</span>`;
        if (index === ganttChart.length - 1) {
            html += `<span class="gantt-label" style="left: 100%;">${block.end}</span>`;
        }
        html += '</div>';
    });

    html += '</div>';
    container.innerHTML = html;
}

function displayResultsTable(processes) {
    const container = document.getElementById('resultsTable');

    let html = '<h3 style="margin-bottom: 1rem; color: var(--cyber-violet);">Process Details</h3>';
    html += '<table><thead><tr>';
    html += '<th>Process</th>';
    html += '<th>Arrival Time</th>';
    html += '<th>Burst Time</th>';
    html += '<th>Start Time</th>';
    html += '<th>Completion Time</th>';
    html += '<th>Turnaround Time</th>';
    html += '<th>Waiting Time</th>';
    html += '<th>Response Time</th>';
    html += '</tr></thead><tbody>';

    processes.forEach(p => {
        html += '<tr>';
        html += `<td>${p.id}</td>`;
        html += `<td>${p.arrivalTime}</td>`;
        html += `<td>${p.burstTime}</td>`;
        html += `<td>${p.startTime}</td>`;
        html += `<td>${p.completionTime}</td>`;
        html += `<td>${p.turnaroundTime}</td>`;
        html += `<td>${p.waitingTime}</td>`;
        html += `<td>${p.responseTime}</td>`;
        html += '</tr>';
    });

    html += '</tbody></table>';
    container.innerHTML = html;
}

function displayStatistics(processes) {
    const container = document.getElementById('statistics');

    const avgTurnaround = (processes.reduce((sum, p) => sum + p.turnaroundTime, 0) / processes.length).toFixed(2);
    const avgWaiting = (processes.reduce((sum, p) => sum + p.waitingTime, 0) / processes.length).toFixed(2);
    const avgResponse = (processes.reduce((sum, p) => sum + p.responseTime, 0) / processes.length).toFixed(2);

    let html = '<div class="stat-card">';
    html += '<h4>Avg Turnaround Time</h4>';
    html += `<p>${avgTurnaround}</p>`;
    html += '</div>';

    html += '<div class="stat-card">';
    html += '<h4>Avg Waiting Time</h4>';
    html += `<p>${avgWaiting}</p>`;
    html += '</div>';

    html += '<div class="stat-card">';
    html += '<h4>Avg Response Time</h4>';
    html += `<p>${avgResponse}</p>`;
    html += '</div>';

    container.innerHTML = html;
}

// ===== COMPARISON MODE =====
function addComparisonProcess() {
    const processId = document.getElementById('compProcessId').value.trim();
    const arrivalTime = parseInt(document.getElementById('compArrivalTime').value);
    const burstTime = parseInt(document.getElementById('compBurstTime').value);
    const priority = parseInt(document.getElementById('compPriority').value) || 0;

    if (!processId || isNaN(arrivalTime) || isNaN(burstTime)) {
        alert('Please fill in all required fields');
        return;
    }

    if (comparisonProcesses.find(p => p.id === processId)) {
        alert('Process ID already exists');
        return;
    }

    const process = {
        id: processId,
        arrivalTime: arrivalTime,
        burstTime: burstTime,
        priority: priority,
        remainingTime: burstTime
    };

    comparisonProcesses.push(process);
    updateComparisonProcessTable();

    // Clear inputs
    document.getElementById('compProcessId').value = '';
    document.getElementById('compArrivalTime').value = '';
    document.getElementById('compBurstTime').value = '';
    document.getElementById('compPriority').value = '';
}

function updateComparisonProcessTable() {
    const tableContainer = document.getElementById('comparisonProcessTable');

    if (comparisonProcesses.length === 0) {
        tableContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No processes added yet</p>';
        return;
    }

    let html = '<table><thead><tr>';
    html += '<th>Process ID</th><th>Arrival Time</th><th>Burst Time</th><th>Priority</th><th>Action</th>';
    html += '</tr></thead><tbody>';

    comparisonProcesses.forEach(p => {
        html += '<tr>';
        html += `<td>${p.id}</td><td>${p.arrivalTime}</td><td>${p.burstTime}</td><td>${p.priority}</td>`;
        html += `<td><button class="delete-btn" onclick="deleteComparisonProcess('${p.id}')">Delete</button></td>`;
        html += '</tr>';
    });

    html += '</tbody></table>';
    tableContainer.innerHTML = html;
}

function deleteComparisonProcess(processId) {
    comparisonProcesses = comparisonProcesses.filter(p => p.id !== processId);
    updateComparisonProcessTable();
}

function runComparison() {
    if (comparisonProcesses.length === 0) {
        alert('Please add at least one process');
        return;
    }

    const timeQuantum = parseInt(document.getElementById('compTimeQuantum').value) || 2;

    const algorithms = [
        { name: 'FCFS', func: () => scheduleFCFS([...comparisonProcesses]) },
        { name: 'SJF (NP)', func: () => scheduleSJF([...comparisonProcesses], false) },
        { name: 'SJF (P)', func: () => scheduleSJF([...comparisonProcesses], true) },
        { name: 'SRTF', func: () => scheduleSRTF([...comparisonProcesses]) },
        { name: 'Round Robin', func: () => scheduleRoundRobin([...comparisonProcesses], timeQuantum) },
        { name: 'Priority (NP)', func: () => schedulePriority([...comparisonProcesses], false) },
        { name: 'Priority (P)', func: () => schedulePriority([...comparisonProcesses], true) },
        { name: 'Priority + RR', func: () => schedulePriorityRR([...comparisonProcesses], timeQuantum) }
    ];

    const results = algorithms.map(algo => {
        const result = algo.func();
        const processes = result.processes;
        return {
            name: algo.name,
            avgTurnaround: (processes.reduce((sum, p) => sum + p.turnaroundTime, 0) / processes.length).toFixed(2),
            avgWaiting: (processes.reduce((sum, p) => sum + p.waitingTime, 0) / processes.length).toFixed(2),
            avgResponse: (processes.reduce((sum, p) => sum + p.responseTime, 0) / processes.length).toFixed(2)
        };
    });

    displayComparisonResults(results);
}

function displayComparisonResults(results) {
    const container = document.getElementById('comparisonResults');
    container.style.display = 'block';

    // Display charts
    const chartsContainer = document.getElementById('comparisonCharts');
    chartsContainer.innerHTML = '';

    ['avgTurnaround', 'avgWaiting', 'avgResponse'].forEach(metric => {
        const titles = {
            avgTurnaround: 'Average Turnaround Time',
            avgWaiting: 'Average Waiting Time',
            avgResponse: 'Average Response Time'
        };

        const maxValue = Math.max(...results.map(r => parseFloat(r[metric])));

        let html = '<div class="chart-card glass-card">';
        html += `<h3>${titles[metric]}</h3>`;
        html += '<div class="chart-bars">';

        results.forEach(r => {
            const percentage = (parseFloat(r[metric]) / maxValue) * 100;
            html += '<div class="chart-bar-item">';
            html += `<div class="chart-bar-label">${r.name}</div>`;
            html += '<div class="chart-bar-container">';
            html += `<div class="chart-bar-fill" style="width: ${percentage}%">${r[metric]}</div>`;
            html += '</div>';
            html += '</div>';
        });

        html += '</div></div>';
        chartsContainer.innerHTML += html;
    });

    // Display comparison table
    const tableContainer = document.getElementById('comparisonTable');
    let html = '<h3 style="margin: 2rem 0 1rem; color: var(--cyber-violet);">Detailed Comparison</h3>';
    html += '<table><thead><tr>';
    html += '<th>Algorithm</th><th>Avg Turnaround</th><th>Avg Waiting</th><th>Avg Response</th>';
    html += '</tr></thead><tbody>';

    results.forEach(r => {
        html += '<tr>';
        html += `<td>${r.name}</td><td>${r.avgTurnaround}</td><td>${r.avgWaiting}</td><td>${r.avgResponse}</td>`;
        html += '</tr>';
    });

    html += '</tbody></table>';
    tableContainer.innerHTML = html;

    container.scrollIntoView({ behavior: 'smooth' });
}

function resetComparison() {
    comparisonProcesses = [];
    updateComparisonProcessTable();
    document.getElementById('comparisonResults').style.display = 'none';
}

// ===== PDF DOWNLOAD =====
function downloadPDF() {
    if (!simulationResults) {
        alert('No simulation results to download');
        return;
    }

    alert('PDF download feature would be implemented using a library like jsPDF. For this demo, results are displayed on screen.');
    // In production, you would use jsPDF library to generate and download PDF
}

// ===== HISTORY MANAGEMENT =====
function saveToHistory() {
    if (!simulationResults || !currentUser || !currentAlgorithm) return;

    const algoNames = {
        'fcfs': 'FCFS',
        'sjf-np': 'SJF (Non-Preemptive)',
        'sjf-p': 'SJF (Preemptive)',
        'srtf': 'SRTF',
        'rr': 'Round Robin',
        'priority-np': 'Priority (Non-Preemptive)',
        'priority-p': 'Priority (Preemptive)',
        'priority-rr': 'Priority + Round Robin'
    };

    const avgTurnaround = (simulationResults.processes.reduce((sum, p) => sum + p.turnaroundTime, 0) / simulationResults.processes.length).toFixed(2);
    const avgWaiting = (simulationResults.processes.reduce((sum, p) => sum + p.waitingTime, 0) / simulationResults.processes.length).toFixed(2);
    const avgResponse = (simulationResults.processes.reduce((sum, p) => sum + p.responseTime, 0) / simulationResults.processes.length).toFixed(2);

    const historyItem = {
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        algorithm: currentAlgorithm,
        algorithmName: algoNames[currentAlgorithm],
        processCount: simulationResults.processes.length,
        processes: simulationResults.processes.map(p => ({
            id: p.id,
            arrivalTime: p.arrivalTime,
            burstTime: p.burstTime
        })),
        avgTurnaround: avgTurnaround,
        avgWaiting: avgWaiting,
        avgResponse: avgResponse,
        user: currentUser.email
    };

    // Load existing history
    let history = JSON.parse(localStorage.getItem('cpuSchedulerHistory') || '[]');

    // Add new item at the beginning
    history.unshift(historyItem);

    // Keep only last 50 items
    if (history.length > 50) {
        history = history.slice(0, 50);
    }

    // Save to localStorage
    localStorage.setItem('cpuSchedulerHistory', JSON.stringify(history));
}

function loadHistory() {
    const historyGrid = document.getElementById('historyGrid');

    if (!currentUser) {
        historyGrid.innerHTML = '<p class="no-history">Please login to view history</p>';
        return;
    }

    // Load history from localStorage
    const allHistory = JSON.parse(localStorage.getItem('cpuSchedulerHistory') || '[]');

    // Filter by current user
    const userHistory = allHistory.filter(item => item.user === currentUser.email);

    if (userHistory.length === 0) {
        historyGrid.innerHTML = '<p class="no-history">No simulation history yet. Run some simulations to see them here!</p>';
        return;
    }

    let html = '';
    userHistory.forEach(item => {
        html += '<div class="history-card">';
        html += '<div class="history-card-header">';
        html += '<div>';
        html += `<div class="history-algo-name">${item.algorithmName}</div>`;
        html += `<div class="history-timestamp">${item.timestamp}</div>`;
        html += '</div>';
        html += `<button class="history-delete-btn" onclick="deleteHistoryItem(${item.id})">Delete</button>`;
        html += '</div>';

        html += '<div class="history-stats">';
        html += '<div class="history-stat">';
        html += '<div class="history-stat-label">Avg TAT</div>';
        html += `<div class="history-stat-value">${item.avgTurnaround}</div>`;
        html += '</div>';
        html += '<div class="history-stat">';
        html += '<div class="history-stat-label">Avg WT</div>';
        html += `<div class="history-stat-value">${item.avgWaiting}</div>`;
        html += '</div>';
        html += '<div class="history-stat">';
        html += '<div class="history-stat-label">Avg RT</div>';
        html += `<div class="history-stat-value">${item.avgResponse}</div>`;
        html += '</div>';
        html += '</div>';

        html += `<div class="history-processes">Processes: ${item.processes.map(p => p.id).join(', ')}</div>`;
        html += '</div>';
    });

    historyGrid.innerHTML = html;
}

function deleteHistoryItem(id) {
    let history = JSON.parse(localStorage.getItem('cpuSchedulerHistory') || '[]');
    history = history.filter(item => item.id !== id);
    localStorage.setItem('cpuSchedulerHistory', JSON.stringify(history));
    loadHistory();
}

function clearHistory() {
    if (!confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
        return;
    }

    let history = JSON.parse(localStorage.getItem('cpuSchedulerHistory') || '[]');
    history = history.filter(item => item.user !== currentUser.email);
    localStorage.setItem('cpuSchedulerHistory', JSON.stringify(history));
    loadHistory();
}

// ===== OS-THEMED BACKGROUNDS =====
function applyAlgorithmBackground(algorithm) {
    const bg = document.querySelector('.simulator-bg');
    if (!bg) return;

    // Remove all algorithm-specific classes
    bg.classList.remove('fcfs-bg', 'sjf-bg', 'rr-bg', 'priority-bg', 'srtf-bg');

    // Add appropriate class based on algorithm
    if (algorithm === 'fcfs') {
        bg.classList.add('fcfs-bg');
    } else if (algorithm === 'sjf-np' || algorithm === 'sjf-p') {
        bg.classList.add('sjf-bg');
    } else if (algorithm === 'srtf') {
        bg.classList.add('srtf-bg');
    } else if (algorithm === 'rr') {
        bg.classList.add('rr-bg');
    } else if (algorithm.includes('priority')) {
        bg.classList.add('priority-bg');
    }
}

// Update displayResults to save to history
const originalDisplayResults = displayResults;
displayResults = function (results) {
    originalDisplayResults(results);
    saveToHistory();
};
