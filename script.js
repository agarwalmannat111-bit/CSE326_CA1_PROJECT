function openLogin() {
    document.getElementById("loginBox").style.display = "block";
}

function closeLogin() {
    document.getElementById("loginBox").style.display = "none";
}

function login() {
    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;

    if (email == "" || password == "") {
        document.getElementById("loginMessage").innerHTML =
        "Please enter email and password.";
    }
    else {
        alert("Login successful!");
        document.getElementById("loginEmail").value = "";
        document.getElementById("loginPassword").value = "";
        closeLogin();
    }
}
// Place a bid on an item
function placeBid(itemNumber) {
    var priceId = "price" + itemNumber;
    var currentPrice = Number(document.getElementById(priceId).innerHTML);
    var newBid = prompt("Current bid is Rs. " + currentPrice + ". Enter your bid:");

    if (newBid == null) {
        return;
    }

    newBid = Number(newBid);
    if (newBid > currentPrice) {
        document.getElementById(priceId).innerHTML = newBid;
        alert("Your bid has been placed!");
    } else {
        alert("Your bid must be higher than the current bid.");
    }
}

// Search for an item
function searchItems() {
    var searchText = document.getElementById("searchBox").value.toLowerCase();
    var items = document.getElementsByClassName("item");
    var found = 0;

    for (var i = 0; i < items.length; i++) {
        var itemName = items[i].getElementsByTagName("h3")[0].innerHTML.toLowerCase();
        if (itemName.includes(searchText)) {
            items[i].style.display = "block";
            found++;
        } else {
            items[i].style.display = "none";
        }
    }

    if (found == 0) {
        document.getElementById("noResult").innerHTML = "No item found.";
    } else {
        document.getElementById("noResult").innerHTML = "";
    }
}

// Show all products
function showAll() {
    var items = document.getElementsByClassName("item");
    for (var i = 0; i < items.length; i++) {
        items[i].style.display = "block";
    }
    document.getElementById("searchBox").value = "";
    document.getElementById("noResult").innerHTML = "";
}

// Add a new product
function addItem() {
    var name = document.getElementById("itemName").value;
    var category = document.getElementById("itemCategory").value;
    var price = document.getElementById("itemPrice").value;
    var seller = document.getElementById("sellerName").value;

    if (name == "" || price == "" || seller == "") {
        alert("Please fill all the details.");
        return;
    }

    var productList = document.getElementById("productList");
    var newItem = document.createElement("div");
    newItem.className = "item";
    newItem.innerHTML = "<h3>" + name + "</h3>" +
        "<p>Category: " + category + "</p>" +
        "<p>Starting Bid: Rs. " + price + "</p>" +
        "<p>Seller: " + seller + "</p>";
    productList.appendChild(newItem);

    alert("Your item has been added.");
    document.getElementById("sellForm").reset();
}

// Delete a product by its exact name
function deleteItem() {
    var name = document.getElementById("deleteName").value.toLowerCase();
    var items = document.getElementsByClassName("item");
    var deleted = false;

    for (var i = 0; i < items.length; i++) {
        var itemName = items[i].getElementsByTagName("h3")[0].innerHTML.toLowerCase();
        if (itemName == name) {
            items[i].remove();
            deleted = true;
            break;
        }
    }

    if (deleted == true) {
        alert("Item deleted successfully.");
    } else {
        alert("Item not found. Check the item name.");
    }
    document.getElementById("deleteName").value = "";
}