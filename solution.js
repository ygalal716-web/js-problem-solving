// ==========================================
// 1. Personalized Greeting
// ==========================================

// var personName = window.prompt("What is your name?");
// var personAge = Number(window.prompt("How old are you?"));
// var estimatedBirthYear = 2026 - personAge;

// console.log("Welcome " + personName + "! Age: " + personAge + ", approx. birth year: " + estimatedBirthYear);


// ==========================================
// 2. Currency Converter
// ==========================================

// var amountEgp = Number(prompt("Enter value in EGP:"));
// var rateUsd = (amountEgp / 47.22).toFixed(2);
// var rateEur = (amountEgp / 54.35).toFixed(2);
// var rateGbp = (amountEgp / 61.95).toFixed(2);

// console.log(amountEgp + " EGP equals $" + rateUsd + " USD | €" + rateEur + " EUR | £" + rateGbp + " GBP");


// ==========================================
// 3. Even or Odd Checker
// ==========================================

// var targetNum = Number(prompt("Type a number:"));

// if (targetNum % 2 !== 0) {
//     console.log(targetNum + " is an odd number");
// } else {
//     console.log(targetNum + " is an even number");
// }


// ==========================================
// 4. Time Greeting
// ==========================================

// var currentHour = 14;

// if (currentHour >= 0 && currentHour <= 11) {
//   console.log("Good morning!");
// } else if (currentHour >= 12 && currentHour <= 17) {
//   console.log("Good afternoon!");
// } else if (currentHour >= 18 && currentHour <= 23) {
//   console.log("Good evening!");
// }


// ==========================================
// 5. Average Score Calculator
// ==========================================

// var mark1 = Number(prompt("Enter score 1:"));
// var mark2 = Number(prompt("Enter score 2:"));
// var mark3 = Number(prompt("Enter score 3:"));

// var averageScore = (mark1 + mark2 + mark3) / 3;
// var statusText = averageScore >= 50 ? "Pass" : "Fail";

// console.log("Average: " + averageScore.toFixed(2) + ", Status: " + statusText);


// ==========================================
// 6. Simple Calculator
// ==========================================

// var firstVal = Number(window.prompt("Enter first number:"));
// var secondVal = Number(window.prompt("Enter second number:"));
// var sign = window.prompt("Choose operator (+, -, *, /):");
// var calcResult;

// switch (sign) {
//   case "+":
//     calcResult = firstVal + secondVal;
//     break;
//   case "-":
//     calcResult = firstVal - secondVal;
//     break;
//   case "*":
//     calcResult = firstVal * secondVal;
//     break;
//   case "/":
//     calcResult = firstVal / secondVal;
//     break;
//   default:
//     calcResult = "Invalid operator";
// }

// console.log(firstVal + " " + sign + " " + secondVal + " = " + calcResult);


// ==========================================
// 7. Multiplication Table
// ==========================================

// var baseNumber = Number(window.prompt("Enter a number:"));
// var tableText = "";

// for (var counter = 1; counter <= 10; counter++) {
//   tableText += baseNumber + " x " + counter + " = " + (baseNumber * counter);
//   if (counter < 10) {
//     tableText += "\n";
//   }
// }

// console.log(tableText);


// ==========================================
// 8. Even Numbers Printer
// ==========================================

// var evenList = "";

// for (var x = 2; x <= 10; x += 2) {
//   evenList += x;
// }

// console.log(evenList);


// ==========================================
// 9. Factorial Calculator
// ==========================================

// var factResult = 1;

// for (var k = 1; k <= 5; k++) {
//   factResult *= k;
// }

// console.log(factResult);


// ==========================================
// 10. Smallest Integer Finder
// ==========================================

// var candidate = 1;

// while (candidate * candidate <= 50) {
//   candidate++;
// }

// console.log(candidate);


// ==========================================
// 11. Value Swapper
// ==========================================

// var valA = Number(prompt("Enter first value:"));
// var valB = Number(prompt("Enter second value:"));

// var tempHolder = valA;
// valA = valB;
// valB = tempHolder;

// console.log("After Swapping: valA=" + valA + ", valB=" + valB);


// ==========================================
// 12. Movie Access Checker
// ==========================================

// var visitorAge = Number(prompt("Enter your age:"));
// var ticketAnswer = prompt("Do you have a ticket? (yes/no):");
// var hasValidTicket = ticketAnswer === "yes";

// var accessAllowed = visitorAge >= 18 || hasValidTicket;

// console.log("Access granted: " + accessAllowed);


// ==========================================
// 13. Largest Number Finder
// ==========================================

// var x1 = Number(prompt("Enter first number:"));
// var x2 = Number(prompt("Enter second number:"));
// var x3 = Number(prompt("Enter third number:"));
// var maxNum = x1;

// if (x2 > maxNum) {
//   maxNum = x2;
// }
// if (x3 > maxNum) {
//   maxNum = x3;
// }

// console.log("Largest number is: " + maxNum);


// ==========================================
// 14. Salary Calculator
// ==========================================

// var workedHours = Number(prompt("Enter hours worked:"));
// var hourlyWage = Number(prompt("Enter hourly rate:"));
// var basePay = 0;
// var extraPay = 0;

// if (workedHours > 40) {
//   basePay = 40 * hourlyWage;
//   extraPay = (workedHours - 40) * hourlyWage * 1.5;
// } else {
//   basePay = workedHours * hourlyWage;
// }

// var totalSalary = basePay + extraPay;
// console.log("Regular: $" + basePay + ", Overtime: $" + extraPay + ", Total: $" + totalSalary);


// ==========================================
// 15. BMI Calculator
// ==========================================

// var bodyWeight = Number(prompt("Enter weight (kg):"));
// var bodyHeight = Number(prompt("Enter height (m):"));
// var bmiValue = bodyWeight / (bodyHeight * bodyHeight);
// var bmiStatus = "";

// if (bmiValue < 18.5) {
//   bmiStatus = "Underweight";
// } else if (bmiValue <= 24.9) {
//   bmiStatus = "Normal weight";
// } else if (bmiValue <= 29.9) {
//   bmiStatus = "Overweight";
// } else {
//   bmiStatus = "Obese";
// }

// console.log("BMI: " + bmiValue.toFixed(2) + " - " + bmiStatus);


// ==========================================
// 16. Shopping Cart Total
// ==========================================

// var purchaseAmount = Number(prompt("Enter purchase amount:"));
// var taxAmount = purchaseAmount * 0.10;
// var discountAmount = purchaseAmount > 100 ? purchaseAmount * 0.05 : 0;

// var finalTotal = purchaseAmount + taxAmount - discountAmount;
// console.log("Subtotal: $" + purchaseAmount + ", Tax: $" + taxAmount + ", Discount: $" + discountAmount + ", Final: $" + finalTotal);


// ==========================================
// 17. ATM Simulator
// ==========================================

// var choice = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
// var balance = 500;
// var txAmount = 0;

// switch (choice) {
//   case "1":
//     console.log("Your balance is: $" + balance);
//     break;
//   case "2":
//     txAmount = Number(prompt("Enter amount to withdraw:"));
//     balance -= txAmount;
//     console.log("Withdrew $" + txAmount + ". New balance: $" + balance);
//     break;
//   case "3":
//     txAmount = Number(prompt("Enter amount to deposit:"));
//     balance += txAmount;
//     console.log("Deposited $" + txAmount + ". New balance: $" + balance);
//     break;
//   default:
//     console.log("Invalid operation");
// }


// ==========================================
// 18. FizzBuzz
// ==========================================

// for (var n = 1; n <= 100; n++) {
//   if (n % 15 === 0) {
//     console.log("FizzBuzz");
//   } else if (n % 3 === 0) {
//     console.log("Fizz");
//   } else if (n % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(n);
//   }
// }


// ==========================================
// 19. Star Pattern Printer
// ==========================================

// var totalRows = Number(prompt("Enter number of rows:"));

// for (var row = 1; row <= totalRows; row++) {
//   var starsLine = "";
//   for (var col = 1; col <= row; col++) {
//     starsLine += "*";
//   }
//   console.log(starsLine);
// }


// ==========================================
// 20. Sum of Digits
// ==========================================

// var inputDigits = prompt("Enter a number:");
// var digitSum = 0;

// for (var idx = 0; idx < inputDigits.length; idx++) {
//   digitSum += Number(inputDigits[idx]);
// }

// console.log("Sum of digits: " + digitSum);