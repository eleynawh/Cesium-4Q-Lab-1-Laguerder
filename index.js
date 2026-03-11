function validateForm() {
    let buyer = document.forms["checkout-form"]["buyer"].value;
    document.forms["checkout-form"]["buyer"].value = buyer.trim();
    if (buyer.trim() === ""){
        alert("For the ultimate user experience, please enter your name!");
        return false;
    }

    return true;
}