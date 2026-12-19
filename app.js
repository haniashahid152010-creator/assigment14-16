// Q1 declare an empty array using js literal nation to store student names in future 
var studentNames = [];

// Q2 declare sn empty array using js object nation to store student name in future
var studentNames2 = new Array();

// Q3 declare and intitialize a string array
var stringsArray = ["Ali", "Ahmed", "Sara"];

// Q4 declare and initialze a number array
var numbersArray = [10, 20, 30, 40];

// Q5 declare and initialize a boolean array
var booleanArray = [true, false, true];

// Q6 declare and initialize a mixed array
var mixedArray = ["Ali", 20, true];

// Q7 declare and intialize an array and store available etc
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h2>Qualifications</h2>");
document.write("1) SSC <br>");
document.write("2) HSC <br>");
document.write("3) BCS <br>");
document.write("4) BS <br>");
document.write("5) BCOM <br>");
document.write("6) MS <br>");
document.write("7) M. Phil. <br>");
document.write("8) PhD <br>");

// Q8 write aprogram to store 3 student names in array.etc....
var students = ["Ali", "Ahmed", "Sara"];
var scores = [320, 230, 480];
var totalMarks = 500;

document.write("<h2>Student Scores</h2>");
document.write("Score of Ali is 320. Percentage: 64% <br>");
document.write("Score of Ahmed is 230. Percentage: 46% <br>");
document.write("Score of Sara is 480. Percentage: 96% <br>");

// Q9 initialize an array with color etc....
var colorNames = ["Red", "Green", "Blue"];
document.write("<h2>Colors</h2>");
document.write(colorNames + "<br>");

// Q10
var studentScores = [320, 230, 480, 120];
document.write("<h2>Scores</h2>");
document.write(studentScores + "<br>");
studentScores.sort();
document.write("Ordered Scores: " + studentScores + "<br>");

// Q11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(0, 3);
document.write("<h2>Cities</h2>");
document.write("Cities list: " + cities + "<br>");
document.write("Selected cities list: " + selectedCities + "<br>");

// Q12
var arr = ["This ", " is ", " my ", " cat"];
document.write("<h2>Join</h2>");
document.write(arr.join("") + "<br>");

// Q13 FIFO
var devices = ["Keyboard", "Mouse", "Printer", "Monitor"];
document.write("<h2>Devices FIFO</h2>");
document.write("Devices: " + devices + "<br>");
document.write("Out: Keyboard <br>");
document.write("Out: Mouse <br>");
document.write("Out: Printer <br>");
document.write("Out: Monitor <br>");

// Q14 LIFO
var devices2 = ["Keyboard", "Mouse", "Printer", "Monitor"];
document.write("<h2>Devices LIFO</h2>");
document.write("Devices: " + devices2 + "<br>");
document.write("Out: Monitor <br>");
document.write("Out: Printer <br>");
document.write("Out: Mouse <br>");
document.write("Out: Keyboard <br>");

// Q15
document.write("<h2>Phone Manufacturers</h2>");
document.write("<select>");
document.write("<option>Apple</option>");
document.write("<option>Samsung</option>");
document.write("<option>Motorola</option>");
document.write("<option>Nokia</option>");
document.write("<option>Sony</option>");
document.write("<option>Haier</option>");
document.write("</select>");