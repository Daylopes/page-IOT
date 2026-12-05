const map = L.map('map').setView([-1.293999, -47.926397], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
  
    // Lista de pontos e dados
    const markersData = [
      {
        coords: [-1.293999, -47.926397],
        co2: [200, 150, 200, 250, 300, 310, 314, 400, 300, 250, 300, 350, 333, 400, 200, 290, 400, 250, 219, 290, 380, 150, 100, 150],
        noise: [30, 32, 31, 33, 35, 36, 38, 40, 45, 50, 55, 60, 58, 59, 55, 50, 48, 45, 42, 40, 38, 35, 33, 30],
      },
      {
        coords: [-1.298920, -47.900621],
        co2: [210, 180, 190, 260, 280, 300, 305, 380, 310, 260, 320, 340, 350, 390, 205, 280, 390, 270, 225, 300, 370, 160, 110, 160],
        noise: [28, 30, 29, 31, 34, 35, 37, 39, 43, 48, 52, 57, 56, 57, 53, 48, 46, 43, 40, 38, 35, 33, 31, 29],
      }
    ];
  
    const dates = Array.from({ length: 24 }, (_, i) => `2024-04-01 ${i.toString().padStart(2, '0')}:00`);
    let showingCO2 = true;
    let chart;
  
    // Função para abrir o balao com os dados dos pontos específico
    function openPopup(markerData) {
      document.getElementById('customPopup').style.display = 'flex';
      if (chart) chart.destroy();
  
      const ctx = document.getElementById("chart").getContext("2d");
      chart = new Chart(ctx, {
        type: "line",
        data: {
          labels: Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`),
          datasets: [{
            label: "Hourly CO2 Emissions",
            data: markerData.co2,
            backgroundColor: "white",
            borderColor: "#3DA06E",
            cubicInterpolationMode: 'monotone',
            fill: false,
          }]
        },
        options: {
          interaction: { intersect: false, mode: 'index' },
          elements: { point: { radius: 0 } },
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "#FDCA49",
              bodyColor: "#0E0A03",
              yAlign: "bottom",
              cornerRadius: 4,
              usePointStyle: true,
              callbacks: {
                title: () => '', // Remove a porra do texto superior do tooltip
                label: ctx => `${ctx.parsed.y} ${showingCO2 ? "mm CO₂" : "dB"}`,
                afterBody: ctx => "Data: " + dates[ctx[0].dataIndex]
              }
            }
          },
          scales: {
            x: { grid: { color: "#27292D" }, title: { display: true, text: "Horas" } },
            y: {
              grid: { color: "#27292D" },
              ticks: {
                callback: val => val + (showingCO2 ? "" : " "),
                stepSize: 50,
                beginAtZero: true,
              }
            }
          }
        }
      });
  
      // Atualizar botão
      document.getElementById("toggleBtn").onclick = () => toggleDataset(markerData);
      document.getElementById("toggleBtn").textContent = "Mostrar Ruído (dB)";
      showingCO2 = true;
    }
  
    function toggleDataset(markerData) {
      showingCO2 = !showingCO2;
      const data = showingCO2 ? markerData.co2 : markerData.noise;
      const yLabel = showingCO2 ? "CO₂ (mm)" : "Ruído (dB)";
      const btnLabel = showingCO2 ? "Mostrar Ruído (dB)" : "Mostrar CO₂ (mm)";
      const color = showingCO2 ? "#3DA06E" : "#FD4949";



      chart.data.datasets[0].data = data;
      chart.data.datasets[0].borderColor = color; // mudar m da cor da linha
      chart.options.scales.y.title.text = yLabel;
      document.getElementById("toggleBtn").textContent = btnLabel;
      chart.update();
    }
  
    function closePopup() {
      document.getElementById('customPopup').style.display = 'none';
    }
  
    // colocar os pontos no mapa
    markersData.forEach((markerData) => {
      const marker = L.marker(markerData.coords).addTo(map);
      marker.on('click', () => openPopup(markerData));
    });