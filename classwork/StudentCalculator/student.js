var studentName = "Sunisha";

let mathematics = 85;
let science = 92;
let english = 78;
const maxMark = 100;

let className = "Computer Science";
let age = 25;
let hasPassed = true;
let remarks;          
let optionalRemarks = null;  

mathematics += 5; 
let totalMarks = mathematics + science + english;
let average = totalMarks / 3;
let percentage = (totalMarks / (maxMark * 3)) * 100;

let mathsPass = mathematics >= 40;
let sciencePass = science >= 40;
let englishPass = english >= 40;
let averagePass = average >= 50;
let allSubjectsPassed = mathsPass && sciencePass && englishPass;
let outstandingScore = mathematics > 90 || science > 90 || english > 90;
let failedStatus = !allSubjectsPassed;
hasPassed = allSubjectsPassed;

console.log("Student Name:", studentName);
console.log("Class Name:", className);
console.log("Age:", age);

console.log("Mathematics:", mathematics);
console.log("Science:", science);
console.log("English:", english);

console.log("Total Marks:", totalMarks);
console.log("Average Marks:", average.toFixed(2));
console.log("Percentage:", percentage.toFixed(2) + "%");

console.log("Mathematics Passed:", mathsPass);
console.log("Science Passed:", sciencePass);
console.log("English Passed:", englishPass);
console.log("Average Above 50:", averagePass);
console.log("All Subjects Passed:", allSubjectsPassed);
console.log("Final Result:", hasPassed ? "PASS" : "FAIL");
console.log("Outstanding Score:", outstandingScore);
console.log("Failed Status:", failedStatus);

