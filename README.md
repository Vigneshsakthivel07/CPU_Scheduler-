# CPU Scheduler Lab

## 🚀 Advanced Operating Systems Simulation Platform

A highly interactive, futuristic web application for simulating and visualizing CPU Scheduling Algorithms. Built as a comprehensive mini-project for Operating Systems courses.

## ✨ Features

### 🎯 Supported Algorithms
- **FCFS** - First Come First Serve (Non-Preemptive)
- **SJF** - Shortest Job First (Both Preemptive & Non-Preemptive)
- **SRTF** - Shortest Remaining Time First (Preemptive)
- **Round Robin** - Time Quantum Based Scheduling
- **Priority Scheduling** - Both Preemptive & Non-Preemptive
- **Priority + Round Robin** - Hybrid Algorithm

### 📊 Comprehensive Metrics
Each simulation calculates and displays:
- **Start Time** - When the process first gets CPU
- **Completion Time** - When the process finishes execution
- **Turnaround Time** - Total time from arrival to completion
- **Waiting Time** - Time spent waiting in ready queue
- **Response Time** - Time from arrival to first CPU allocation

### 🎨 Futuristic UI/UX
- **Anti-Gravity Theme** - Dark mode with neon gradients
- **Glassmorphism Cards** - Modern frosted glass effect
- **3D Animations** - Floating process blocks and CPU core visualization
- **Algorithm-Specific Backgrounds** - Dynamic animations for each algorithm
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

### 🔐 User Authentication
- Sign Up with password strength indicator
- Login system with validation
- Secure local storage for user data

### 📈 Advanced Features
- **Real-time Gantt Chart** - Animated timeline visualization
- **Step-by-Step Execution** - Debug mode for learning
- **Algorithm Comparison** - Compare all algorithms side-by-side
- **Performance Charts** - Visual comparison of metrics
- **PDF Export** - Download simulation reports (ready for implementation)

## 🛠️ Technology Stack

- **HTML5** - Semantic structure
- **CSS3** - Advanced animations and glassmorphism
- **Vanilla JavaScript** - No dependencies, pure performance
- **Local Storage API** - User data persistence

## 📁 Project Structure

```
CPU_Scheduling_Mini_Projet/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling with animations
├── app.js              # Application logic and UI control
├── algorithms.js       # CPU scheduling algorithm implementations
├── animations.js       # Background effects and interactions
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Installation

1. Clone or download the project
2. No build process required - pure HTML/CSS/JS
3. Open `index.html` in a modern web browser

### Usage

1. **Sign Up / Login**
   - Create an account or login with existing credentials
   - Password must be at least 6 characters

2. **Select Algorithm**
   - Choose from 8+ scheduling algorithms
   - Each has unique visual representation

3. **Add Processes**
   - Enter Process ID (e.g., P1, P2)
   - Set Arrival Time and Burst Time
   - Add Priority (for priority-based algorithms)
   - Set Time Quantum (for Round Robin)

4. **Run Simulation**
   - Click "Run Simulation" for instant results
   - Use "Step-by-Step" for educational walkthrough
   - View animated Gantt chart and detailed metrics

5. **Compare Algorithms**
   - Navigate to Comparison mode
   - Add processes once
   - See all algorithms compared with charts

## 🎓 Educational Value

Perfect for:
- Operating Systems courses
- Algorithm visualization
- Academic presentations
- Technical demonstrations
- Interview preparation

## 🎨 Design Philosophy

### Anti-Gravity Theme
- Floating process blocks symbolizing tasks in zero gravity
- CPU core at center representing the processor
- Neon gradients (electric blue, violet, cyber red)
- Smooth 3D transformations and transitions

### Algorithm-Specific Animations
- **FCFS**: Queue-based linear motion
- **SJF/SRTF**: Dynamic shrinking blocks
- **Round Robin**: Circular rotating execution
- **Priority**: Layered floating stacks

## 📊 Algorithm Details

### FCFS (First Come First Serve)
- Non-preemptive
- Processes executed in arrival order
- Simple but can cause convoy effect

### SJF (Shortest Job First)
- Non-preemptive version: Selects shortest burst time
- Preemptive version: Same as SRTF
- Optimal average waiting time

### SRTF (Shortest Remaining Time First)
- Preemptive SJF
- Switches to shorter remaining time
- Minimizes average waiting time

### Round Robin
- Time quantum based preemption
- Fair CPU allocation
- Good for time-sharing systems

### Priority Scheduling
- Non-preemptive: Runs highest priority to completion
- Preemptive: Can interrupt for higher priority
- Risk of starvation for low priority

### Priority + Round Robin
- Combines priority levels with RR
- Each priority level uses Round Robin
- Balanced approach

## 🔧 Customization

### Modify Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --electric-blue: #00d4ff;
    --cyber-violet: #b537ff;
    --neon-red: #ff0055;
    --neon-green: #00ff88;
}
```

### Add New Algorithms
1. Implement algorithm in `algorithms.js`
2. Add UI card in `index.html`
3. Update `selectAlgorithm()` in `app.js`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 🔮 Future Enhancements

- [ ] PDF generation with jsPDF library
- [ ] Export results as CSV
- [ ] Save simulation history
- [ ] Multi-level queue scheduling
- [ ] Real-time process arrival simulation
- [ ] Dark/Light theme toggle
- [ ] Multiple language support

## 👨‍💻 Development

### Code Structure

**app.js** - Main application logic
- Authentication system
- Page navigation
- Process management
- Results display

**algorithms.js** - Scheduling implementations
- All algorithm logic
- Metrics calculation
- Gantt chart generation

**animations.js** - Visual effects
- Background animations
- 3D card effects
- Algorithm-specific visuals

## 📄 License

This project is created for educational purposes. Feel free to use and modify for academic projects.

## 🙏 Acknowledgments

- Inspired by modern OS textbooks
- Design influenced by cyberpunk aesthetics
- Built for students and educators

## 📞 Support

For issues or questions:
1. Check the code comments
2. Review algorithm implementations
3. Test with sample data

## 🎯 Sample Test Data

### Basic Test Set
```
P1: AT=0, BT=5, Priority=2
P2: AT=1, BT=3, Priority=1
P3: AT=2, BT=8, Priority=3
P4: AT=3, BT=6, Priority=2
```

### Complex Test Set
```
P1: AT=0, BT=10, Priority=3
P2: AT=1, BT=1, Priority=1
P3: AT=2, BT=2, Priority=4
P4: AT=3, BT=1, Priority=5
P5: AT=4, BT=5, Priority=2
```

## 🌟 Key Highlights

✅ **100% Accurate** - All algorithms correctly implemented
✅ **Fully Responsive** - Works on all devices
✅ **No Dependencies** - Pure vanilla JavaScript
✅ **Educational** - Perfect for learning OS concepts
✅ **Professional** - Industry-standard UI/UX
✅ **Interactive** - Real-time visualizations
✅ **Comprehensive** - 8+ algorithms with comparison

---

**Built with ❤️ for Operating Systems enthusiasts**
