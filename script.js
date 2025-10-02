'use strict';

// _______________ Блок объявления переменных __________________________

let title;
let screens;
let screenPrice;
let rollback = 99;
let fullPrice;
let adaptive;

let additionalServices;
let additionalServicesPrice = 0;

let allServicesPrice = 0;
let servicePercentPrice;

// _____________________ Блок описания функций ______________________________
const isNumber = function(num) {
    return !isNaN(num) && isFinite(num)
}

const asking = function () {
    title = prompt('Как называется проект?', 'Project Title');
    screens = prompt('Какие типы экранов нужно разработать?', 'Mobile');
    do {
        screenPrice = +prompt('Сколько будет стоить данная работа?', 20000);
    } while (!isNumber(screenPrice));
    adaptive = !!prompt('Нужен ли адаптив на сайте?', 'true');
}

const getAllServicePrices = function () {
    for (let i = 1; i < 3; i++) {
        additionalServices = !!prompt('Нужна ли дополнительная услуга?', 'true');
        if (additionalServices) {
            do {
                additionalServicesPrice = +prompt('Стоимость услуги?');
            } while(!isNumber(additionalServicesPrice));
            allServicesPrice += additionalServicesPrice
        }
    }
    return allServicesPrice
}

function getFullPrice(screenPrice, allServicesPrice) {
    return screenPrice + allServicesPrice
}

function getTitle(str) {
    str = str.trimStart();
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

function getServicePercentPrices(fullPrice, rollback) {
    return Math.ceil(fullPrice - (fullPrice * (rollback/100)));
}

function getSales(fullPrice) {
    if (fullPrice >= 30000) {
        return 'Скидка 10%'
    } else if (fullPrice >= 15000 && fullPrice < 30000) {
        return "Скидка 5%"
    } else if (fullPrice < 15000 && fullPrice > 0) {
        return 'Скидка не предусмотрена'
    } else {
        return 'Что то пошло не так'
    }
}

function showTypeOf(variable) {
    return `${variable} ${typeof(variable)}`
}

// __________________________ Функциональный блок __________________________

asking();
allServicesPrice = getAllServicePrices()
fullPrice = getFullPrice(screenPrice, allServicesPrice);
title = getTitle(title);
servicePercentPrice = getServicePercentPrices(fullPrice, rollback);

// ______________________ Мусорный блок _________________________

console.log(showTypeOf(title));
console.log(showTypeOf(screens));
console.log(showTypeOf(screenPrice));
console.log(showTypeOf(adaptive));

console.log(screens)

console.log(allServicesPrice);
console.log(fullPrice);
console.log(servicePercentPrice);
console.log(getSales(fullPrice));