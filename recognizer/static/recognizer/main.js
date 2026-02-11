document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    const clearBtn = document.getElementById('clear-btn');
    const predictionText = document.getElementById('prediction');
    const confidenceText = document.getElementById('confidence');
    const confidenceChartCanvas = document.getElementById('confidence-chart');

    let isDrawing = false;
    let confidenceChart; // This will hold our chart instance

    // --- UTILITY FUNCTION TO GET THE CSRF TOKEN ---
    // This is the correct and reliable way to get the token for AJAX requests
    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    // --- CHART LOGIC ---
    function initializeChart() {
        if (confidenceChart) {
            confidenceChart.destroy();
        }
        const labels = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
        confidenceChart = new Chart(confidenceChartCanvas, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Confidence Score',
                    data: Array(10).fill(0), // Start with all zeros
                    backgroundColor: 'rgba(0, 123, 255, 0.6)',
                    borderColor: 'rgba(0, 123, 255, 1)',
                    barPercentage: 0.5,
                    categoryPercentage: 0.7,
                }]
            },
            options: {
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        min: 0,
                        max: 10,
                        ticks: { stepSize: 1 },
                        title: { display: true, text: 'Confidence Level (0-10)' }
                    },
                    x: { title: { display: true, text: 'Predicted Digit' } }
                },
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    function updateChart(predictedDigit, confidence) {
        const newData = Array(10).fill(0);
        if (predictedDigit >= 0 && predictedDigit <= 9) {
            const chartValue = Math.floor(confidence / 10);
            newData[predictedDigit] = chartValue;
        }
        confidenceChart.data.datasets[0].data = newData;
        confidenceChart.update();
    }

    // --- PREDICTION LOGIC ---
    function handlePrediction() {
        const imageData = canvas.toDataURL('image/png');
        const csrftoken = getCookie('csrftoken'); // Get the token using the correct function

        fetch('/predict/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-CSRFToken': csrftoken, // Use the token from the cookie
            },
            body: `image_data=${encodeURIComponent(imageData)}`
        })
            .then(response => {
                if (!response.ok) {
                    // Handle server errors (like 403 Forbidden, 500 Internal Server Error)
                    throw new Error(`Server responded with status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                const confidence = parseFloat(data.confidence);
                const digit = parseInt(data.prediction, 10);

                // Logic for "Not Predictable" based on the 30% threshold
                if (confidence > 30) {
                    predictionText.textContent = digit;
                    confidenceText.textContent = `${confidence.toFixed(1)}%`;
                    updateChart(digit, confidence);
                } else {
                    predictionText.textContent = "Not Predictable";
                    confidenceText.textContent = `(${confidence.toFixed(1)}%)`;
                    updateChart(-1, 0); // Reset chart to all zeros
                }
            })
            .catch(error => {
                console.error('Error during prediction:', error);
                predictionText.textContent = "Request Failed"; // Show a more specific error
            });
    }

    // --- DRAWING LOGIC ---
    let debounceTimer;
    function getPosition(event) {
        const rect = canvas.getBoundingClientRect();
        const clientX = event.touches ? event.touches[0].clientX : event.clientX;
        const clientY = event.touches ? event.touches[0].clientY : event.clientY;
        return [(clientX - rect.left) * (canvas.width / rect.width), (clientY - rect.top) * (canvas.height / rect.height)];
    }
    function startDrawing(e) {
        e.preventDefault();
        isDrawing = true;
        const [x, y] = getPosition(e);
        ctx.beginPath();
        ctx.moveTo(x, y);
    }
    function draw(e) {
        if (!isDrawing) return;
        e.preventDefault();
        const [x, y] = getPosition(e);
        ctx.lineTo(x, y);
        ctx.stroke();
    }
    function stopDrawing() {
        if (!isDrawing) return;
        isDrawing = false;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(handlePrediction, 500);
    }

    // --- INITIALIZATION AND EVENT LISTENERS ---
    function init() {
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        initializeChart();

        clearBtn.addEventListener('click', () => {
            ctx.fillStyle = "black";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            predictionText.textContent = '-';
            confidenceText.textContent = '-';
            updateChart(-1, 0); // Reset chart bars to zero
        });

        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseout', stopDrawing);
        canvas.addEventListener('touchstart', startDrawing, { passive: false });
        canvas.addEventListener('touchmove', draw, { passive: false });
        canvas.addEventListener('touchend', stopDrawing);
    }

    init();
});