const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);


function processData(){

    let applePrice = 7;
    let bananaPrice = 5;
    let grapesPrice = 8;
    let changeMoney;

    let buyer = PARAMS.get("buyer");
    document.getElementById("buyerGreetings").innerText=`Hello, ${buyer}!`;

    let purchaseApples = PARAMS.get("purchaseApples")
    document.getElementById("purchaseApples").innerText=`You would like to buy ${purchaseApples} apples`;

    let purchaseBananas = PARAMS.get("purchaseBananas")
    document.getElementById("purchaseBananas").innerText=`You would like to buy ${purchaseBananas} bananas`;

    let purchaseGrapes = PARAMS.get("purchaseGrapes")
    document.getElementById("purchaseGrapes").innerText=`You would like to buy ${purchaseGrapes} grapes`;

    let totalCost = ((applePrice)*purchaseApples) + ((bananaPrice)*purchaseBananas) + ((grapesPrice)*purchaseGrapes);
    document.getElementById("totalCost").innerText=`The total cost of your purchase is ${totalCost}`;

    let paymentMoney = PARAMS.get("paymentMoney")
    document.getElementById("paymentMoney").innerText=`You paid Php ${paymentMoney}`;

    if (paymentMoney < totalCost){
        changMoney = "Your money is insufficient :("
    } else if (paymentMoney > totalCost){
       changeMoney = paymentMoney - totalCost
    }

    document.getElementById("changeMoney").innerText=`Your change is ${changeMoney}`;
}