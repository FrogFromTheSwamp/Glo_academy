'use strict';
let title = prompt('Как называется проект?');
let screens = prompt('Какие типы экранов нужно разработать?');
let screenPrice = +prompt('Сколько будет стоить данная работа?');
let rollback = 99;
let fullPrice = 60000;
let adaptive = prompt('Нужен ли адаптив на сайте?');

let additionalServices01 = !!prompt('Нужна ли дополнительная услуга?');
let additionalServices01Price = +prompt('Стоимость первой услуги?');
let additionalServices02 = !!prompt('Нужна ли дополнительная услуга?');
let additionalServices02Price = +prompt('Стоимость второй услуги?');

if (additionalServices01 && additionalServices02) {
    fullPrice = screenPrice + additionalServices01Price + additionalServices02Price;
} else if (additionalServices01) {
    fullPrice = screenPrice + additionalServices01Price;
} else if (additionalServices02) {
    fullPrice = screenPrice + additionalServices02Price;
} else {
    fullPrice = screenPrice;
}

let servicePercentPrice = Math.ceil(fullPrice - (fullPrice * (rollback/100)));
console.log(servicePercentPrice);

switch (true) {
    case (fullPrice >= 30000):
        console.log("Скидка 10%");
        break
    case (fullPrice >= 15000 && fullPrice < 30000):
        console.log("Скидка 5%");
        break
    case (fullPrice < 15000 && fullPrice > 0):
        console.log("Скидка не предусмотрена");
        break
    case fullPrice <= 0:
        console.log('Что то пошло не так');
        break
}