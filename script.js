let title = 'Project';
let screens = 'Простые, сложные, интеравктивные';
let screenPrice = 10;
let rollback = 99;
let fullPrice = 60000;
let adaptive = true;

console.log(typeof title);
console.log(typeof fullPrice);
console.log(typeof adaptive);

console.log(screens.length);

console.log(`Стоимость верстки экранов ${screenPrice} рублей`);
console.log(`Стоимость разработки сайта ${fullPrice} рублей`);

console.log(screens.toLowerCase().split(', '));

console.log(fullPrice * (rollback/100));