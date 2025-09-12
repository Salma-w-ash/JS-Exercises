function rechargeMobile(){
    
    let serviceRate = (2 / 100);
    let vatValue = (14 / 100);
    let amount = +prompt("Please enter the amount");
    let serviceFee = amount * serviceRate;
    newAmount = amount + serviceFee;
    console.log("The cost will be : " + newAmount);
    let vat = newAmount * vatValue;
    let amountAfterVat = newAmount + vat;
    console.log("you will be charged : " + amountAfterVat + "EGP");

}

function feulCost(){
    let liters = +prompt("enter liters you want :");
    let pricePerLiter = 12;
    let cost = liters * pricePerLiter ;
    
    console.log("cost is: " + cost);
    let payment = confirm("Do you want to pay cash?");
    if(payment == true){
        let discount = (5 / 100);
        discount = discount * cost ;
        cost = cost - discount;
        console.log("your cost after discount will be : " + cost);

    }
    let vat = (14 / 100);
    vat = cost * vat;
    let costAfterVat = cost + vat;
    console.log("your final cost will be : " + costAfterVat + "EGP");

}