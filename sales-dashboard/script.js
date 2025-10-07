function showContent(section) {
    let content = document.getElementById("content");

    if (section === "processSales") {
        content.innerHTML = `
            <h3>🛒 Process Sales Transactions</h3>
            
            <label>Product Name:</label>
            <input type="text" id="productName" placeholder="Enter product name">
            
            <label>Quantity:</label>
            <input type="number" id="quantity" placeholder="Enter quantity">
            
            <label>Price (₹):</label>
            <input type="number" id="price" placeholder="Enter price">
            
            <button onclick="processSale()">✅ Confirm Sale</button>
            <p id="saleResult"></p>
        `;
    }
}

function processSale() {
    let productName = document.getElementById("productName").value;
    let quantity = document.getElementById("quantity").value;
    let price = document.getElementById("price").value;

    if (productName && quantity && price) {
        let total = quantity * price;
        document.getElementById("saleResult").innerHTML = 
            `<b>Sale Processed:</b> ${quantity} × ${productName} = ₹${total}`;
    } else {
        document.getElementById("saleResult").innerHTML = 
            `<span style="color:red;">Please fill all fields!</span>`;
    }
}
