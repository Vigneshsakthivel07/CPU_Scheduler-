# Quick Start Guide - CPU Scheduler Lab

## 🚀 How to Run the Application

### Method 1: Direct File Opening (Recommended for Quick Testing)
1. Navigate to the project folder: `d:\CPU_Scheduling_Mini_Projet\`
2. Double-click on `index.html`
3. The application will open in your default web browser

### Method 2: Using Live Server (Recommended for Development)
If you have VS Code with Live Server extension:
1. Open the project folder in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The app will open at `http://localhost:5500`

### Method 3: Using Python HTTP Server
```bash
# Navigate to project directory
cd d:\CPU_Scheduling_Mini_Projet

# Python 3
python -m http.server 8000

# Then open browser to: http://localhost:8000
```

### Method 4: Using Node.js HTTP Server
```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to project directory
cd d:\CPU_Scheduling_Mini_Projet

# Start server
http-server

# Open browser to: http://localhost:8080
```

## 📖 Step-by-Step Usage Tutorial

### 1️⃣ Create an Account
1. Click the **"Sign Up"** button on the landing page
2. Enter your full name
3. Enter a valid email address
4. Create a strong password (watch the strength indicator!)
5. Click **"Create Account"**

### 2️⃣ Login
1. Click **"Login"** on the landing page
2. Enter your registered email
3. Enter your password
4. Click **"Login"**

### 3️⃣ Select an Algorithm
You'll see 9 cards representing different algorithms:
- **FCFS** - First Come First Serve
- **SJF (NP)** - Shortest Job First (Non-Preemptive)
- **SJF (P)** - Shortest Job First (Preemptive)
- **SRTF** - Shortest Remaining Time First
- **Round Robin** - Time quantum based
- **Priority (NP)** - Priority Scheduling (Non-Preemptive)
- **Priority (P)** - Priority Scheduling (Preemptive)
- **Priority + RR** - Priority with Round Robin
- **Compare** - Compare all algorithms

Click any card to proceed to the simulator.

### 4️⃣ Add Processes

#### For FCFS, SJF, SRTF, Round Robin:
1. **Process ID**: Enter a unique identifier (e.g., P1, P2, P3)
2. **Arrival Time**: When the process arrives (e.g., 0, 1, 2)
3. **Burst Time**: How long the process needs CPU (e.g., 5, 3, 8)
4. Click **"Add Process"**

#### For Priority-based Algorithms:
Same as above, plus:
5. **Priority**: Lower number = higher priority (e.g., 1, 2, 3)

#### For Round Robin:
Same as basic, plus:
5. **Time Quantum**: Set the time slice (default: 2)

### 5️⃣ Run Simulation
- Click **"Run Simulation"** for instant results
- OR click **"Step-by-Step"** for educational mode

### 6️⃣ View Results
You'll see:
- **Animated Gantt Chart**: Visual timeline of process execution
- **Detailed Table**: All metrics for each process
- **Statistics Cards**: Average turnaround, waiting, and response times

### 7️⃣ Compare Algorithms (Optional)
1. Click **"Compare"** from the dashboard
2. Add processes (include priority for comprehensive comparison)
3. Set time quantum for Round Robin
4. Click **"Compare All"**
5. View side-by-side performance charts

## 🎯 Sample Test Cases

### Test Case 1: Basic FCFS
```
Process ID | Arrival Time | Burst Time
P1         | 0            | 5
P2         | 1            | 3
P3         | 2            | 8
P4         | 3            | 6
```

**Expected Results:**
- Gantt Chart: P1(0-5) → P2(5-8) → P3(8-16) → P4(16-22)
- Average Waiting Time: ~7.75
- Average Turnaround Time: ~13.25

### Test Case 2: SJF (Non-Preemptive)
```
Process ID | Arrival Time | Burst Time
P1         | 0            | 8
P2         | 1            | 4
P3         | 2            | 9
P4         | 3            | 5
```

**Expected Behavior:**
- P1 starts first (only one available)
- After P1, P2 executes (shortest burst among arrived)
- Then P4, then P3

### Test Case 3: Round Robin (Quantum = 2)
```
Process ID | Arrival Time | Burst Time
P1         | 0            | 5
P2         | 1            | 3
P3         | 2            | 1
P4         | 3            | 2
```

**Expected Behavior:**
- Processes rotate every 2 time units
- Fair CPU allocation
- Multiple context switches

### Test Case 4: Priority Scheduling
```
Process ID | Arrival Time | Burst Time | Priority
P1         | 0            | 4          | 2
P2         | 1            | 3          | 1
P3         | 2            | 1          | 3
P4         | 3            | 5          | 1
```

**Expected Behavior (Non-Preemptive):**
- P1 completes first (only one available)
- P2 next (highest priority among arrived)
- P4 next (same priority as P2, but consider arrival)
- P3 last (lowest priority)

### Test Case 5: Comprehensive Comparison
```
Process ID | Arrival Time | Burst Time | Priority
P1         | 0            | 10         | 3
P2         | 1            | 1          | 1
P3         | 2            | 2          | 4
P4         | 3            | 1          | 5
P5         | 4            | 5          | 2
```

Use this in **Comparison Mode** to see how different algorithms perform on the same dataset.

## 🎨 UI Features to Explore

### Animated Background
- Watch the floating process blocks orbit the CPU core
- Different animations for each algorithm type
- Smooth 3D transitions

### Interactive Cards
- Hover over algorithm cards to see 3D tilt effect
- Cards glow with neon colors on hover
- Smooth animations throughout

### Gantt Chart Animation
- Blocks slide in sequentially
- Color-coded by process
- Timeline labels show exact times

### Password Strength Indicator
- Real-time feedback on password quality
- Color changes: Red (weak) → Orange (medium) → Green (strong)
- Checks for length, mixed case, numbers, special characters

## 🔧 Troubleshooting

### Issue: Page doesn't load properly
**Solution**: Make sure all 5 files are in the same directory:
- index.html
- styles.css
- app.js
- algorithms.js
- animations.js

### Issue: Animations not working
**Solution**: 
- Use a modern browser (Chrome, Firefox, Edge)
- Clear browser cache (Ctrl + Shift + Delete)
- Disable browser extensions that might interfere

### Issue: Can't login after signup
**Solution**: 
- Check browser console for errors (F12)
- Ensure local storage is enabled
- Try clearing local storage and signing up again

### Issue: Gantt chart not displaying
**Solution**: 
- Make sure you added at least one process
- Check that all input fields are filled correctly
- Verify arrival times and burst times are non-negative

### Issue: Comparison mode shows errors
**Solution**: 
- Add at least one process before comparing
- Ensure all processes have valid data
- Set time quantum for Round Robin algorithms

## 📊 Understanding the Metrics

### Start Time
- The time when the process **first** gets the CPU
- Important for calculating response time

### Completion Time
- The time when the process **finishes** execution
- Used to calculate turnaround time

### Turnaround Time
- **Formula**: Completion Time - Arrival Time
- Total time from arrival to completion
- Includes waiting time + burst time

### Waiting Time
- **Formula**: Turnaround Time - Burst Time
- Time spent in ready queue
- Lower is better

### Response Time
- **Formula**: Start Time - Arrival Time
- Time from arrival to first CPU allocation
- Critical for interactive systems

### Average Metrics
- Sum of all process metrics / Number of processes
- Used to compare algorithm efficiency

## 🎓 Learning Tips

1. **Start with FCFS**: Simplest algorithm to understand
2. **Compare SJF vs FCFS**: See the impact of shortest job first
3. **Try Round Robin**: Experiment with different time quantums
4. **Use Step-by-Step**: Understand execution flow
5. **Compare All**: See which algorithm performs best for your workload

## 🌟 Pro Tips

- **Use consistent naming**: P1, P2, P3... for easy tracking
- **Start with arrival time 0**: Simplifies initial understanding
- **Vary burst times**: See how algorithms handle different workloads
- **Test edge cases**: Same arrival times, same burst times, etc.
- **Document results**: Take screenshots for reports/presentations

## 📱 Mobile Usage

The app is fully responsive! On mobile:
- Cards stack vertically
- Input fields adapt to screen size
- Gantt chart scrolls horizontally
- All features remain accessible

## 🎯 Best Practices

1. **Clear old processes** before starting new simulation
2. **Use Reset button** to start fresh
3. **Save results** by taking screenshots or downloading PDF
4. **Test multiple scenarios** to understand algorithm behavior
5. **Compare algorithms** with same dataset for fair comparison

## 📈 Performance Optimization

- The app uses vanilla JavaScript (no frameworks)
- Animations use CSS transforms (GPU accelerated)
- Local storage for minimal data only
- No external dependencies = fast loading

## 🔐 Privacy & Security

- All data stored locally in browser
- No server communication
- No data collection
- Clear local storage to remove all data

## 🎉 Enjoy Learning!

This application is designed to make CPU scheduling algorithms **visual**, **interactive**, and **fun** to learn. Experiment with different scenarios, compare algorithms, and build intuition for how operating systems schedule processes.

---

**Need Help?** Check the README.md for detailed documentation.

**Found a Bug?** Review the code in the JavaScript files - it's well-commented!

**Want to Extend?** The modular structure makes it easy to add new algorithms or features.
