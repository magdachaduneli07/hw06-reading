//reading.js - a week of reading
let sum = 0;
let bigDays = 0;
let readingDays = 0;

 for( let day = 1; day <= 7; day++){
    const pages = 10 + day;
    if(day === 4){
        continue;
    }
    sum += pages;
    readingDays++;
if(pages > 13){
    bigDays++
}}
let average = sum / readingDays
console.log("Toral pages:", sum)
console.log("days with more than 13 pages:", bigDays)
console.log("average pages:", average)

let totalPages = 0;
let days = 0;
while (totalPages < 200) {
    totalPages += 15;
    days++;
}
console.log("Total days to reach 200 pages:", days)
