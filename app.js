// Assignment #21–25: STRING METHODS
// Q1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
console.log("Welcome " + fullName);

// Q2
var mobile = prompt("Enter your favorite mobile phone model:");
console.log("My favorite phone is: " + mobile);
console.log("Length of string: " + mobile.length);

// Q3
var word = "Pakistani";
console.log("String: " + word);
console.log("Index of n: " + word.indexOf("n"));

// Q4
var str = "Hello World";
console.log("String: " + str);
console.log("Last index of l: " + str.lastIndexOf("l"));

// Q5
var word = "Pakistani";
console.log("String: " + word);
console.log("Character at index 3: " + word.charAt(3));

// Q6
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName.concat(" ", lastName);
console.log("Welcome " + fullName);

// Q7
var city = "Hyderabad";
var result = city.replace("Hyder", "Islam");
console.log("City: " + city);
console.log("After replacement: " + result);

// Q8
var message = "Ali and Sami are best friends. They play cricket and football together.";
var result = message.replace(/and/g, "&");
console.log(result);

// Q9
var value = "472";
var number = Number(value);
console.log("Value: " + value);
console.log("Type: " + typeof value);
console.log("Value: " + number);
console.log("Type: " + typeof number);

// Q10
var userInput = prompt("Enter any word:");
console.log("User input: " + userInput);
console.log("Upper case: " + userInput.toUpperCase());

// Q11
var userInput = prompt("Enter any word:");
var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
console.log("User input: " + userInput);
console.log("Title case: " + titleCase);

// Q12
var num = 35.36;
var result = num.toString().replace(".", "");
console.log("Number: " + num);
console.log("Result: " + result);

// Q13
var username = prompt("Enter your username:");
while (/[ @.,!]/.test(username)) {
    alert("Please enter a valid username");
    username = prompt("Enter your username again:");
}
console.log("Username: " + username);

// Q14
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("Welcome to ABC Bakery. What do you want to order?");
var index = A.findIndex(item => item.toLowerCase() === search.toLowerCase());

if (index !== -1) {
    console.log(search + " is available at index " + index + " in our bakery");
} else {
    console.log("We are sorry. " + search + " is not available in our bakery");
}

// Q15
var password = prompt("Enter your password:");

while (
    password.length < 6 ||
    !/[a-zA-Z]/.test(password) ||
    !/[0-9]/.test(password) ||
    /^[0-9]/.test(password)
) {
    console.log("Please enter a valid password");
    password = prompt("Enter a valid password:");
}

console.log("Entered password: " + password);
console.log("Valid password");

// Q16
var university = "University of Karachi";
var arr = university.split(" ");
console.log(arr);

// Q17
var userInput = prompt("Enter any word:");
var lastCharacter = userInput.charAt(userInput.length - 1);
console.log("User input: " + userInput);
console.log("Last character: " + lastCharacter);

// Q18
var text = "The quick brown fox jumps over the lazy dog";
var count = (text.match(/\bthe\b/gi) || []).length;
console.log("Text: " + text);
console.log("Occurrences of the: " + count);



// Assignment #26–30: MATH METHODS


// Q1
var num = Number(prompt("Enter a positive number:"));

console.log("Number: " + num);
console.log("Round off value: " + Math.round(num));
console.log("Floor value: " + Math.floor(num));
console.log("Ceil value: " + Math.ceil(num));

// Q2
var num = Number(prompt("Enter a negative floating point number:"));

console.log("Number: " + num);
console.log("Round off value: " + Math.round(num));
console.log("Floor value: " + Math.floor(num));
console.log("Ceil value: " + Math.ceil(num));

// Q3
var num = Number(prompt("Enter a number:"));
console.log("The absolute value of " + num + " is " + Math.abs(num));

// Q4
var dice = Math.floor(Math.random() * 6) + 1;
console.log("Random dice value: " + dice);

// Q5
var coin = Math.floor(Math.random() * 2) + 1;

console.log(coin);

if (coin === 1) {
    console.log("Random coin value: Tails");
} else {
    console.log("Random coin value: Heads");
}

// Q6
var randomNumber = Math.floor(Math.random() * 100) + 1;
console.log("Random number between 1 and 100: " + randomNumber);

// Q7
var weight = prompt("Enter your weight in kilograms:");
var parsedWeight = parseFloat(weight);

console.log("The weight of user is " + parsedWeight + " kilograms");

// Q8
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userNumber = Number(prompt("Enter a number between 1 and 10:"));

console.log("Secret number: " + secretNumber);
console.log("Your number: " + userNumber);

if (userNumber === secretNumber) {
    console.log("Congratulations! You guessed the correct number.");
} else {
    console.log("Try again!");
}




// Assignment #31–34: DATE METHODS

// Q1
var currentDate = new Date();
console.log("Current Date and Time: " + currentDate);

// Q2
var date = new Date();
var months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

console.log("Current month: " + months[date.getMonth()]);

// Q3
var date = new Date();
var days = [
    "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
];

console.log("Today is " + days[date.getDay()]);

// Q4
var date = new Date();
var day = date.getDay();

if (day === 0 || day === 6) {
    console.log("It's Fun day");
} else {
    console.log("Today is a working day");
}

// Q5
var date = new Date();
var today = date.getDate();

if (today < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}

// Q6
var currentDate = new Date();
var milliseconds = currentDate.getTime();
var minutes = milliseconds / (1000 * 60);

console.log("Current Date: " + currentDate);
console.log("Elapsed milliseconds since January 1, 1970: " + milliseconds);
console.log("Elapsed minutes since January 1, 1970: " + minutes);

// Q7
var date = new Date();
var hours = date.getHours();

if (hours < 12) {
    console.log("It's AM");
} else {
    console.log("It's PM");
}

// Q8
var laterDate = new Date(2020, 11, 31);
console.log("Later date: " + laterDate);

// Q9
var ramadanDate = new Date("June 18, 2015");
var currentDate = new Date();

var difference = currentDate - ramadanDate;
var daysPassed = Math.floor(difference / (1000 * 60 * 60 * 24));

console.log(daysPassed + " days have passed since 1st Ramadan, 2015");

// Q10
var referenceDate = new Date();
var beginningOf2015 = new Date("January 1, 2015");

var difference = referenceDate - beginningOf2015;
var seconds = Math.floor(difference / 1000);

console.log("On reference date " + referenceDate);
console.log(seconds + " seconds had passed since beginning of 2015");

// Q11
var currentDate = new Date();
var laterDate = new Date(currentDate);

laterDate.setHours(laterDate.getHours() + 1);

console.log("Current date: " + currentDate);
console.log("One hour ahead: " + laterDate);

// Q12
var currentDate = new Date();
var hundredYearsBack = new Date(currentDate);

hundredYearsBack.setFullYear(hundredYearsBack.getFullYear() - 100);

console.log("Current date: " + currentDate);
console.log("100 years back: " + hundredYearsBack);

// Q13
var age = Number(prompt("Enter your age:"));
var currentYear = new Date().getFullYear();
var birthYear = currentYear - age;

console.log("Your age is " + age);
console.log("Your birth year is " + birthYear);

// Q14
var customerName = "ABC Customer";
var currentMonth = "February";
var numberOfUnits = 410;
var chargesPerUnit = 16;
var latePaymentSurcharge = 350;

var netAmount = numberOfUnits * chargesPerUnit;
var grossAmount = netAmount + latePaymentSurcharge;

console.log("K-Electric Bill");
console.log("Customer Name: " + customerName);
console.log("Month: " + currentMonth);
console.log("Number of units: " + numberOfUnits);
console.log("Charges per unit: " + chargesPerUnit);
console.log("Net Amount Payable (within Due Date): " + netAmount.toFixed(2));
console.log("Late Payment Surcharge: " + latePaymentSurcharge.toFixed(2));
console.log("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));