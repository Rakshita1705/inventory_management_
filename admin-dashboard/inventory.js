document.getElementById("inventoryForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const productName = document.getElementById("productName").value;
    const productQuantity = document.getElementById("productQuantity").value;
    const productCategory = document.getElementById("productCategory").value;
    const productPrice = document.getElementById("productPrice").value;

    // Validate input values
    if (!productName || !productQuantity || !productCategory || !productPrice) {
        alert("Please fill out all fields.");
        return;
    }

    fetch("http://localhost:3000/inventory", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ productName, productQuantity, productCategory, productPrice }),
    })
    .then(response => {
        if (!response.ok) {
            // If the response isn't OK, throw an error with the response text
            return response.text().then(text => { 
                throw new Error(text);
            });
        }
        return response.json(); // Expecting JSON
    })
    .then(data => {
        alert(data.message);  // Display success message
        document.getElementById("inventoryForm").reset();  // Clear form fields
        fetchInventory();  // Call function to refresh inventory list if needed
    })
    .catch(error => {
        console.error("Error adding product:", error);
        alert("Error: " + error.message);  // Display the error to the user
    });
});
