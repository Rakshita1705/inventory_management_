function fetchInventory() {
    fetch("http://localhost:3000/inventory")
    .then(response => response.json())
    .then(data => {
        const inventoryTable = document.getElementById("inventoryTable");
        inventoryTable.innerHTML = ''; // Clear the table before populating new data

        data.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${item.product_name}</td>
                <td>${item.quantity}</td>
                <td>${item.category}</td>
                <td>${item.price}</td>
                <td><button onclick="deleteItem(${item.id})">Delete</button></td>
            `;
            inventoryTable.appendChild(row);
        });
    })
    .catch(error => {
        console.error("Error fetching inventory:", error);
    });
}

function deleteItem(itemId) {
    fetch(`http://localhost:3000/inventory/${itemId}`, {
        method: "DELETE",
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        fetchInventory(); // Refresh the inventory list
    })
    .catch(error => {
        console.error("Error deleting item:", error);
        alert("Error deleting item");
    });
}
