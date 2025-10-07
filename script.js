document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password, role }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.message === "Login successful") {
            // Redirect based on the role
            if (role === "admin") {
                window.location.href = "admin-dashboard/admin-dashboard.html";
            } else if (role === "manager") {
                window.location.href = "manager-dashboard/manager-dashboard.html";
            } else {
                window.location.href = "sales-dashboard/sales-dashboard.html";
            }
        } else {
            // Display error message for invalid credentials
            document.getElementById("errorMessage").innerText = "Invalid credentials.";
        }
    })
    .catch(error => {
        console.error("Error:", error);
        document.getElementById("errorMessage").innerText = "An error occurred. Try again.";
    });
});
