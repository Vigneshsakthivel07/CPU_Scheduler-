// ===== CPU SCHEDULING ALGORITHMS =====

// Helper function to calculate metrics
function calculateMetrics(processes, ganttChart) {
    processes.forEach(process => {
        // Find first occurrence in Gantt chart for start time
        const firstOccurrence = ganttChart.find(block => block.process === process.id);
        process.startTime = firstOccurrence ? firstOccurrence.start : 0;

        // Find last occurrence for completion time
        const lastOccurrence = ganttChart.filter(block => block.process === process.id).pop();
        process.completionTime = lastOccurrence ? lastOccurrence.end : 0;

        // Calculate times
        process.turnaroundTime = process.completionTime - process.arrivalTime;
        process.waitingTime = process.turnaroundTime - process.burstTime;
        process.responseTime = process.startTime - process.arrivalTime;
    });

    return processes;
}

// ===== FIRST COME FIRST SERVE (FCFS) =====
function scheduleFCFS(processes) {
    // Sort by arrival time
    processes.sort((a, b) => a.arrivalTime - b.arrivalTime);

    let currentTime = 0;
    const ganttChart = [];

    processes.forEach(process => {
        // If CPU is idle, jump to next arrival
        if (currentTime < process.arrivalTime) {
            currentTime = process.arrivalTime;
        }

        const startTime = currentTime;
        const endTime = currentTime + process.burstTime;

        ganttChart.push({
            process: process.id,
            start: startTime,
            end: endTime
        });

        currentTime = endTime;
    });

    const processedData = calculateMetrics(processes, ganttChart);

    return {
        processes: processedData,
        ganttChart: ganttChart
    };
}

// ===== SHORTEST JOB FIRST (SJF) =====
function scheduleSJF(processes, preemptive) {
    if (preemptive) {
        return scheduleSRTF(processes);
    }

    // Non-preemptive SJF
    const n = processes.length;
    const completed = new Array(n).fill(false);
    let currentTime = 0;
    let completedCount = 0;
    const ganttChart = [];

    while (completedCount < n) {
        // Find process with shortest burst time that has arrived
        let idx = -1;
        let minBurst = Infinity;

        for (let i = 0; i < n; i++) {
            if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                if (processes[i].burstTime < minBurst) {
                    minBurst = processes[i].burstTime;
                    idx = i;
                }
            }
        }

        if (idx === -1) {
            // No process available, jump to next arrival
            let nextArrival = Infinity;
            for (let i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime > currentTime) {
                    nextArrival = Math.min(nextArrival, processes[i].arrivalTime);
                }
            }
            currentTime = nextArrival;
        } else {
            const process = processes[idx];
            const startTime = currentTime;
            const endTime = currentTime + process.burstTime;

            ganttChart.push({
                process: process.id,
                start: startTime,
                end: endTime
            });

            currentTime = endTime;
            completed[idx] = true;
            completedCount++;
        }
    }

    const processedData = calculateMetrics(processes, ganttChart);

    return {
        processes: processedData,
        ganttChart: ganttChart
    };
}

// ===== SHORTEST REMAINING TIME FIRST (SRTF) =====
function scheduleSRTF(processes) {
    const n = processes.length;
    const remainingTime = processes.map(p => p.burstTime);
    const completed = new Array(n).fill(false);
    let currentTime = 0;
    let completedCount = 0;
    const ganttChart = [];
    let lastProcess = -1;

    // Find maximum completion time
    const maxTime = Math.max(...processes.map(p => p.arrivalTime + p.burstTime)) * 2;

    while (completedCount < n && currentTime < maxTime) {
        // Find process with shortest remaining time
        let idx = -1;
        let minRemaining = Infinity;

        for (let i = 0; i < n; i++) {
            if (!completed[i] && processes[i].arrivalTime <= currentTime && remainingTime[i] > 0) {
                if (remainingTime[i] < minRemaining) {
                    minRemaining = remainingTime[i];
                    idx = i;
                }
            }
        }

        if (idx === -1) {
            currentTime++;
        } else {
            // Execute for 1 time unit
            if (lastProcess !== idx) {
                // New process or context switch
                if (ganttChart.length > 0 && lastProcess !== -1) {
                    // Close previous block
                }
                ganttChart.push({
                    process: processes[idx].id,
                    start: currentTime,
                    end: currentTime + 1
                });
                lastProcess = idx;
            } else {
                // Continue same process
                ganttChart[ganttChart.length - 1].end = currentTime + 1;
            }

            remainingTime[idx]--;
            currentTime++;

            if (remainingTime[idx] === 0) {
                completed[idx] = true;
                completedCount++;
            }
        }
    }

    const processedData = calculateMetrics(processes, ganttChart);

    return {
        processes: processedData,
        ganttChart: ganttChart
    };
}

// ===== ROUND ROBIN (RR) =====
function scheduleRoundRobin(processes, timeQuantum) {
    const n = processes.length;
    const remainingTime = processes.map(p => p.burstTime);
    const queue = [];
    const ganttChart = [];
    let currentTime = 0;
    const arrived = new Array(n).fill(false);
    let completedCount = 0;

    // Sort by arrival time initially
    const sortedProcesses = processes.map((p, idx) => ({ ...p, originalIdx: idx }))
        .sort((a, b) => a.arrivalTime - b.arrivalTime);

    // Add first arrived process to queue
    let nextToArrive = 0;
    while (nextToArrive < n && sortedProcesses[nextToArrive].arrivalTime <= currentTime) {
        queue.push(sortedProcesses[nextToArrive].originalIdx);
        arrived[sortedProcesses[nextToArrive].originalIdx] = true;
        nextToArrive++;
    }

    while (completedCount < n) {
        if (queue.length === 0) {
            // Jump to next arrival
            if (nextToArrive < n) {
                currentTime = sortedProcesses[nextToArrive].arrivalTime;
                queue.push(sortedProcesses[nextToArrive].originalIdx);
                arrived[sortedProcesses[nextToArrive].originalIdx] = true;
                nextToArrive++;
            } else {
                break;
            }
        }

        const idx = queue.shift();
        const process = processes[idx];

        const executeTime = Math.min(timeQuantum, remainingTime[idx]);
        const startTime = currentTime;
        const endTime = currentTime + executeTime;

        ganttChart.push({
            process: process.id,
            start: startTime,
            end: endTime
        });

        remainingTime[idx] -= executeTime;
        currentTime = endTime;

        // Add newly arrived processes to queue
        while (nextToArrive < n && sortedProcesses[nextToArrive].arrivalTime <= currentTime) {
            queue.push(sortedProcesses[nextToArrive].originalIdx);
            arrived[sortedProcesses[nextToArrive].originalIdx] = true;
            nextToArrive++;
        }

        // If process not complete, add back to queue
        if (remainingTime[idx] > 0) {
            queue.push(idx);
        } else {
            completedCount++;
        }
    }

    const processedData = calculateMetrics(processes, ganttChart);

    return {
        processes: processedData,
        ganttChart: ganttChart
    };
}

// ===== PRIORITY SCHEDULING =====
function schedulePriority(processes, preemptive) {
    const n = processes.length;

    if (!preemptive) {
        // Non-preemptive Priority
        const completed = new Array(n).fill(false);
        let currentTime = 0;
        let completedCount = 0;
        const ganttChart = [];

        while (completedCount < n) {
            // Find highest priority process (lower number = higher priority)
            let idx = -1;
            let highestPriority = Infinity;

            for (let i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                    if (processes[i].priority < highestPriority) {
                        highestPriority = processes[i].priority;
                        idx = i;
                    } else if (processes[i].priority === highestPriority && idx !== -1) {
                        // If same priority, choose by arrival time
                        if (processes[i].arrivalTime < processes[idx].arrivalTime) {
                            idx = i;
                        }
                    }
                }
            }

            if (idx === -1) {
                // No process available
                let nextArrival = Infinity;
                for (let i = 0; i < n; i++) {
                    if (!completed[i] && processes[i].arrivalTime > currentTime) {
                        nextArrival = Math.min(nextArrival, processes[i].arrivalTime);
                    }
                }
                currentTime = nextArrival;
            } else {
                const process = processes[idx];
                const startTime = currentTime;
                const endTime = currentTime + process.burstTime;

                ganttChart.push({
                    process: process.id,
                    start: startTime,
                    end: endTime
                });

                currentTime = endTime;
                completed[idx] = true;
                completedCount++;
            }
        }

        const processedData = calculateMetrics(processes, ganttChart);

        return {
            processes: processedData,
            ganttChart: ganttChart
        };
    } else {
        // Preemptive Priority
        const remainingTime = processes.map(p => p.burstTime);
        const completed = new Array(n).fill(false);
        let currentTime = 0;
        let completedCount = 0;
        const ganttChart = [];
        let lastProcess = -1;

        const maxTime = Math.max(...processes.map(p => p.arrivalTime + p.burstTime)) * 2;

        while (completedCount < n && currentTime < maxTime) {
            // Find highest priority process
            let idx = -1;
            let highestPriority = Infinity;

            for (let i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime <= currentTime && remainingTime[i] > 0) {
                    if (processes[i].priority < highestPriority) {
                        highestPriority = processes[i].priority;
                        idx = i;
                    }
                }
            }

            if (idx === -1) {
                currentTime++;
            } else {
                if (lastProcess !== idx) {
                    ganttChart.push({
                        process: processes[idx].id,
                        start: currentTime,
                        end: currentTime + 1
                    });
                    lastProcess = idx;
                } else {
                    ganttChart[ganttChart.length - 1].end = currentTime + 1;
                }

                remainingTime[idx]--;
                currentTime++;

                if (remainingTime[idx] === 0) {
                    completed[idx] = true;
                    completedCount++;
                }
            }
        }

        const processedData = calculateMetrics(processes, ganttChart);

        return {
            processes: processedData,
            ganttChart: ganttChart
        };
    }
}

// ===== PRIORITY + ROUND ROBIN =====
function schedulePriorityRR(processes, timeQuantum) {
    // Group processes by priority
    const priorityGroups = {};

    processes.forEach(p => {
        if (!priorityGroups[p.priority]) {
            priorityGroups[p.priority] = [];
        }
        priorityGroups[p.priority].push({ ...p });
    });

    // Sort priorities (lower number = higher priority)
    const sortedPriorities = Object.keys(priorityGroups).map(Number).sort((a, b) => a - b);

    const ganttChart = [];
    let currentTime = 0;
    const allProcesses = [];

    // Execute each priority level with Round Robin
    sortedPriorities.forEach(priority => {
        const groupProcesses = priorityGroups[priority];
        const n = groupProcesses.length;
        const remainingTime = groupProcesses.map(p => p.burstTime);
        const queue = [];
        let completedCount = 0;

        // Adjust arrival times relative to current time
        const minArrival = Math.min(...groupProcesses.map(p => p.arrivalTime));
        if (currentTime < minArrival) {
            currentTime = minArrival;
        }

        // Add arrived processes
        let nextToArrive = 0;
        const sortedGroup = groupProcesses.map((p, idx) => ({ ...p, originalIdx: idx }))
            .sort((a, b) => a.arrivalTime - b.arrivalTime);

        while (nextToArrive < n && sortedGroup[nextToArrive].arrivalTime <= currentTime) {
            queue.push(sortedGroup[nextToArrive].originalIdx);
            nextToArrive++;
        }

        while (completedCount < n) {
            if (queue.length === 0) {
                if (nextToArrive < n) {
                    currentTime = sortedGroup[nextToArrive].arrivalTime;
                    queue.push(sortedGroup[nextToArrive].originalIdx);
                    nextToArrive++;
                } else {
                    break;
                }
            }

            const idx = queue.shift();
            const process = groupProcesses[idx];

            const executeTime = Math.min(timeQuantum, remainingTime[idx]);
            const startTime = currentTime;
            const endTime = currentTime + executeTime;

            ganttChart.push({
                process: process.id,
                start: startTime,
                end: endTime
            });

            remainingTime[idx] -= executeTime;
            currentTime = endTime;

            // Add newly arrived processes
            while (nextToArrive < n && sortedGroup[nextToArrive].arrivalTime <= currentTime) {
                queue.push(sortedGroup[nextToArrive].originalIdx);
                nextToArrive++;
            }

            if (remainingTime[idx] > 0) {
                queue.push(idx);
            } else {
                completedCount++;
            }
        }

        allProcesses.push(...groupProcesses);
    });

    const processedData = calculateMetrics(allProcesses, ganttChart);

    return {
        processes: processedData,
        ganttChart: ganttChart
    };
}
