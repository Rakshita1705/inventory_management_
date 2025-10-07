// Sample sales data
const salesData = [
    { date: "2025-02-01", product: "T-shirts", quantity: 5, revenue: 250000 },
    { date: "2025-02-02", product: "Jeans", quantity: 10, revenue: 50000 },
    { date: "2025-02-03", product: "Formal Shirts", quantity: 8, revenue: 160000 },
    { date: "2025-02-04", product: "Sarees", quantity: 3, revenue: 90000 }
];

function loadSalesData(filteredData = salesData) {
    let table = document.getElementById("salesTable");
    table.innerHTML = ""; // Clear previous data

    filteredData.forEach((sale) => {
        let row = table.insertRow();
        row.innerHTML = `
            <td>${sale.date}</td>
            <td>${sale.product}</td>
            <td>${sale.quantity}</td>
            <td>₹${sale.revenue.toLocaleString()}</td>
        `;
    });

    updateChart(filteredData);
}

function filterReports() {
    let selectedDate = document.getElementById("filterDate").value;
    let filteredData = salesData.filter(sale => sale.date === selectedDate || selectedDate === "");
    loadSalesData(filteredData);
}

// Chart.js for visual representation
let ctx = document.getElementById("salesChart").getContext("2d");
let salesChart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: salesData.map(sale => sale.product),
        datasets: [{
            label: "Revenue (₹)",
            data: salesData.map(sale => sale.revenue),
            backgroundColor: "blue"
        }]
    }
});

function updateChart(filteredData) {
    salesChart.data.labels = filteredData.map(sale => sale.product);
    salesChart.data.datasets[0].data = filteredData.map(sale => sale.revenue);
    salesChart.update();
}

// Load initial data
window.onload = () => loadSalesData();
