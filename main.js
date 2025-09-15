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

function currencyExchange(){
    let usdAmount = +prompt("Enter your usd amount");
    console.log(usdAmount + "USD");
    usdAmount = usdAmount * 48;
    console.log("The usd amount is :" + usdAmount + "EGP");
    let commission = (3 / 100);
    commission = usdAmount * commission;
    let finalTotal = usdAmount - commission;
    console.log("your total is :" + finalTotal + "EGP");

}


function buyTicket(){
   let ticketPrice = 100;
    let glasses = confirm("Do you want a 3d glasses?");
    if (glasses == true) {
      let charged = 20;
      console.log("you'll be charged extra 20 EGP");
      ticketPrice = ticketPrice + 20;
      console.log("your total will be: " + ticketPrice + "EGP");
    }
   let isStudent = confirm("Are you a student?");
   if(isStudent == true){
    let discount = (15 / 100);
    discount = discount * ticketPrice;
    ticketPrice = ticketPrice - discount;
    console.log("your ticket price as a student will be :" + ticketPrice + "EGP");
   }
  
   let vat = (14 / 100);
   vat = ticketPrice * vat;
   ticketPrice = ticketPrice + vat;
   console.log("your final price is: " + ticketPrice)

}

function splitBill(){
    let totalBill = +prompt("please enter your total");
    console.log("your total bill is:" + totalBill);
   let serviceCharge = (12 / 100);
   serviceCharge = serviceCharge * totalBill;
   totalBill = totalBill + serviceCharge;
   console.log("total bill after service is :" + totalBill)
   let vat = (14 / 100);
   vat = totalBill * vat;
   totalBill = totalBill + vat;
   console.log("total bill after vat is:" + totalBill);
   let numOfPeople = +prompt("please enter number of people");
   console.log("number of people splitting the bill is: " + numOfPeople);
   totalBill = totalBill / numOfPeople;
   console.log("Each will pay:" + totalBill);


}

function parkingFee(){
    let total = 10;
    let hoursNum = +prompt("enter number of parking hours:");
    if(hoursNum > 2){
        let extraHour = 5;
        // hoursNum = +prompt("enter number of hours");
        console.log("you parked for :" + hoursNum + "hours")
        total = 10 + (hoursNum * extraHour);
        console.log(" your total is:" + total);
    }
    let vat = (14 / 100);
    vat = total * vat;
    total = total + vat;
    console.log("your total is: " + total)
}