// Note: AOS, Locomotive Scroll, and Anime.js initialized in animations.js
// This file handles app-specific logic

// Tab Switching
function switchTab(tabId) {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    document.getElementById(`${tabId}-panel`).classList.add('active');

    const btns = document.querySelectorAll('.nav-btn');
    if (tabId === 'predict') btns[0].classList.add('active');
    else btns[1].classList.add('active');

    if (tabId === 'data') {
        loadTable();
        loadStats();
    }
}

// Prediction Logic
const predictForm = document.getElementById('predict-form');
let performanceChart = null;

if (predictForm) {
    predictForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const study_hours = document.getElementById('study_hours').value;
        const attendance = document.getElementById('attendance').value;
        const assignments = document.getElementById('assignments').value;

        try {
            const response = await fetch('/api/predict/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    study_hours: study_hours,
                    attendance: attendance,
                    assignments_completed: assignments
                })
            });

            const data = await response.json();

            if (response.ok) {
                displayResult(data.predicted_marks);
                renderChart(data.graph_data, study_hours, data.predicted_marks);

                // Initialize and render 3D visualization (lazy loaded)
                if (typeof renderStudents3D === 'function') {
                    const container = document.getElementById('threejs-container');

                    // Remove skeleton loader
                    if (container) {
                        const skeleton = container.querySelector('.skeleton');
                        if (skeleton) skeleton.remove();
                        container.classList.add('loaded');
                    }

                    const prediction = {
                        hours: parseFloat(study_hours),
                        attendance: parseFloat(attendance),
                        assignments: parseInt(assignments),
                        marks: data.predicted_marks
                    };
                    renderStudents3D(data.graph_data, prediction);
                }

                Swal.fire({
                    icon: 'success',
                    title: 'Prediction Complete',
                    text: `Predicted Score: ${data.predicted_marks}%`,
                    background: '#0f172a',
                    color: '#fff'
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Prediction Failed',
                    text: data.error || 'Not enough data to predict.',
                    background: '#0f172a',
                    color: '#fff'
                });
            }
        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: 'error',
                title: 'Network Error',
                text: 'Could not connect to server.',
                background: '#0f172a',
                color: '#fff'
            });
        }
    });
}

function displayResult(marks) {
    const card = document.getElementById('result-card');
    if (card) {
        card.classList.remove('hidden');

        // Trigger entrance animation
        if (typeof animateResultReveal === 'function') {
            animateResultReveal();
        }
    }

    const scoreEl = document.getElementById('predicted-score');
    if (scoreEl) scoreEl.innerText = `${marks}%`;

    const deg = (marks / 100) * 180;
    const gaugeFill = document.getElementById('gauge-fill');

    if (gaugeFill) {
        gaugeFill.style.transform = `rotate(0deg)`;
        setTimeout(() => {
            gaugeFill.style.transform = `rotate(${deg}deg)`;
        }, 100);
    }

    const txt = document.getElementById('prediction-text');
    if (txt) {
        if (marks > 75) txt.innerText = "Excellent! Keep it up.";
        else if (marks > 50) txt.innerText = "Good, but can improve.";
        else txt.innerText = "Needs attention.";
    }
}

function renderChart(allData, currentHours, currentMarks) {
    const ctx = document.getElementById('performanceChart').getContext('2d');

    if (performanceChart) {
        performanceChart.destroy();
    }

    const scatterData = allData.map(d => ({ x: d.study_hours, y: d.marks }));
    const currentPoint = { x: parseFloat(currentHours), y: currentMarks };

    performanceChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Existing Students',
                    data: scatterData,
                    backgroundColor: 'rgba(99, 102, 241, 0.6)',
                    borderColor: 'rgba(99, 102, 241, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Your Prediction',
                    data: [currentPoint],
                    backgroundColor: '#ec4899',
                    borderColor: '#fff',
                    borderWidth: 2,
                    pointRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    type: 'linear',
                    position: 'bottom',
                    title: { display: true, text: 'Study Hours', color: '#94a3b8' },
                    grid: { color: 'rgba(255,255,255,0.1)' }
                },
                y: {
                    title: { display: true, text: 'Marks (%)', color: '#94a3b8' },
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    min: 0,
                    max: 100
                }
            },
            plugins: {
                legend: { labels: { color: '#fff' } }
            }
        }
    });
}

// Add Data Logic
const addDataForm = document.getElementById('add-data-form');
if (addDataForm) {
    addDataForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const hours = document.getElementById('new_hours').value;
        const attendance = document.getElementById('new_attendance').value;
        const assignments = document.getElementById('new_assignments').value;
        const marks = document.getElementById('new_marks').value;

        try {
            const response = await fetch('/api/training-data/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    study_hours: hours,
                    attendance: attendance,
                    assignments_completed: assignments,
                    marks: marks
                })
            });

            if (response.ok) {
                Swal.fire({
                    icon: 'success',
                    title: 'Added!',
                    text: 'New training data record added.',
                    background: '#0f172a',
                    color: '#fff',
                    timer: 1500,
                    showConfirmButton: false
                });
                addDataForm.reset();
                loadTable();
                loadStats();
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Failed to add data.',
                    background: '#0f172a',
                    color: '#fff'
                });
            }
        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: 'error',
                title: 'Network Error',
                background: '#0f172a',
                color: '#fff'
            });
        }
    });
}

// Data Management
async function loadStats() {
    try {
        const res = await fetch('/api/stats/');
        if (res.ok) {
            const stats = await res.json();
            const totalEl = document.getElementById('total-records');
            const avgMarksEl = document.getElementById('avg-marks');
            const avgHoursEl = document.getElementById('avg-hours');

            // Remove skeleton loaders
            if (totalEl) {
                totalEl.innerHTML = stats.total_students;
            }
            if (avgMarksEl) {
                avgMarksEl.innerHTML = Math.round(stats.avg_marks || 0) + '%';
            }
            if (avgHoursEl) {
                avgHoursEl.innerHTML = Math.round(stats.avg_hours || 0) + 'h';
            }

            const advEl = document.getElementById('count-adv');
            const interEl = document.getElementById('count-inter');
            const basicEl = document.getElementById('count-basic');

            if (advEl) advEl.innerHTML = stats.advanced || 0;
            if (interEl) interEl.innerHTML = stats.intermediate || 0;
            if (basicEl) basicEl.innerHTML = stats.basic || 0;

            // Toggle Predictor State
            togglePredictorState(stats.total_students > 0);
        }
    } catch (e) { console.error(e); }
}

function togglePredictorState(hasData) {
    const form = document.getElementById('predict-form');
    const warning = document.getElementById('no-data-warning');
    const inputs = form.querySelectorAll('input');
    const btn = form.querySelector('button');

    if (!hasData) {
        warning.style.display = 'block';
        btn.disabled = true;
        btn.style.opacity = '0.5';
        btn.style.cursor = 'not-allowed';
        inputs.forEach(i => i.disabled = true);
    } else {
        warning.style.display = 'none';
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
        inputs.forEach(i => i.disabled = false);
    }
}

async function loadTable() {
    try {
        const res = await fetch('/api/training-data/');
        if (res.ok) {
            const data = await res.json();
            const tbody = document.getElementById('data-table-body');
            if (!tbody) return;

            // Clear skeleton loaders
            tbody.innerHTML = '';

            data.forEach(item => {
                const tr = document.createElement('tr');

                let category = 'Basic';
                let catClass = 'cat-basic';
                if (item.marks >= 85) { category = 'Advanced'; catClass = 'cat-adv'; }
                else if (item.marks >= 60) { category = 'Intermediate'; catClass = 'cat-inter'; }

                tr.innerHTML = `
                    <td>${item.study_hours.toFixed(1)}</td>
                    <td>${item.attendance}%</td>
                    <td>${item.assignments_completed}</td>
                    <td><span style="color:var(--success)">${item.marks}%</span></td>
                    <td><span class="badge ${catClass}">${category}</span></td>
                    <td><button class="delete-row" onclick="deleteData(${item.id})">Delete</button></td>
                `;
                tbody.appendChild(tr);
            });

            // Trigger animation if function exists
            if (typeof animateTableRows === 'function') {
                animateTableRows();
            }
        }
    } catch (e) { console.error(e); }
}

async function resetData() {
    Swal.fire({
        title: 'Reset to Defaults?',
        text: "This will delete all current data and restore the default dataset.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, reset it!',
        background: '#0f172a',
        color: '#fff'
    }).then(async (result) => {
        if (result.isConfirmed) {
            await fetch('/api/reset-data/', { method: 'POST' });
            loadTable();
            loadStats();
            Swal.fire({
                title: 'Reset!',
                text: 'Data has been reset to defaults.',
                icon: 'success',
                background: '#0f172a',
                color: '#fff'
            });
        }
    });
}

async function clearData() {
    Swal.fire({
        title: 'Delete ALL Data?',
        text: "You won't be able to revert this! The model will be untrained.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete everything!',
        background: '#0f172a',
        color: '#fff'
    }).then(async (result) => {
        if (result.isConfirmed) {
            await fetch('/api/clear-data/', { method: 'POST' });
            loadTable();
            loadStats();
            Swal.fire({
                title: 'Deleted!',
                text: 'All training data has been deleted.',
                icon: 'success',
                background: '#0f172a',
                color: '#fff'
            });
        }
    });
}

async function deleteData(id) {
    Swal.fire({
        title: 'Delete this record?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        background: '#0f172a',
        color: '#fff'
    }).then(async (result) => {
        if (result.isConfirmed) {
            await fetch(`/api/training-data/${id}/`, { method: 'DELETE' });
            loadTable();
            loadStats();
            Swal.fire({
                title: 'Deleted!',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
                background: '#0f172a',
                color: '#fff'
            });
        }
    });
}
