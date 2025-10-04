'use strict';

// _______________ Блок объявления переменных __________________________

// _____________________ Блок описания функций ______________________________

const appData = {
    title: " ",
    screens: [],
    screenPrice: 0,
    rollback: 10, 
    fullPrice: 0,
    adaptive: true,
    services: {},
    additionalServicesPrice: 0,
    allServicesPrice: 0,
    servicePercentPrice: 0,

    start: function() {
        this.asking();
        this.addPrices();
        this.getFullPrice();
        this.getServicePercentPrices();
        console.log(this.getSales());
        this.logger();
    },

    asking: function() {
        do {
            appData.title = prompt('Как называется проект?', 'Project Title');
        } while (!isText(this.title));

        appData.title = getTitle(appData.title);
        appData.adaptive = !!prompt('Нужен ли адаптив на сайте?', 'true');

        for (let i = 1; i < 3; i++) {
            let name;
            let price = 0;

            do {
                name = prompt('Какие типы экранов нужно разработать?', 'Mobile');
            } while (!isText(name));

            do {
                price = +prompt('Сколько будет стоить данная работа?', 20000);
            } while (!isNumber(price));

            appData.screens.push({id: i, name: name, price: price});
        }

        for (let i = 1; i < 3; i++) {
            let name;
            let price = 0;
            
            do {
                name = prompt('Нужна ли дополнительная услуга?', 'Кроссбраузерность');
            } while (!isText(name));

            do {
                price = +prompt('Сколько будет стоить данная услуга?', 800);
            } while (!isNumber(price));

            appData.services[`${name}${i}`] = price;        
        }
    },

    addPrices: function() {
        appData.screenPrice = appData.screens.reduce(function(sum, i) {
            return sum += i.price;
        }, 0)
        
        appData.allServicesPrice = 0;
        for (let key in appData.services) {
            appData.allServicesPrice += appData.services[key]
        }
    },

    getFullPrice: function() {
        appData.fullPrice = appData.screenPrice + appData.allServicesPrice
        return appData.fullPrice
    },

    getServicePercentPrices: function () {
        appData.servicePercentPrice = Math.ceil(appData.fullPrice - (appData.fullPrice * (appData.rollback/100)));
        return Math.ceil(appData.fullPrice - (appData.fullPrice * (appData.rollback/100)));
    },

    getSales: function () {
        if (appData.fullPrice >= 30000) {
            return 'Скидка 10%'
        } else if (appData.fullPrice >= 15000 && appData.fullPrice < 30000) {
            return "Скидка 5%"
        } else if (appData.fullPrice < 15000 && appData.fullPrice > 0) {
            return 'Скидка не предусмотрена'
        } else {
            return 'Что то пошло не так'
        }
    },

    logger: function() {
        for (let key in appData) {
            console.log(`${key}: ${appData[key]}`)
        }
        console.log(this.screens)
    }
}

const isNumber = function(num) {
    return !isNaN(num) && isFinite(num)
}

const isText = function(str) {
    str = str.trim();
    return str.length > 0 && str.toLowerCase() !== str.toUpperCase();
}

function getTitle(str) {
    str = str.trimStart();
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

// __________________________ Функциональный блок __________________________

appData.start();


// ______________________ Мусорный блок _________________________

console.log(appData.services)
