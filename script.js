'use strict';

// _______________ Блок объявления переменных __________________________

// _____________________ Блок описания функций ______________________________

const appData = {
    title: " ",
    screens: "Mobile",
    screenPrice: 0,
    rollback: 10, 
    fullPrice: 0,
    adaptive: true,
    additionalServices: true,
    additionalServicesPrice: 0,
    allServicesPrice: 0,
    servicePercentPrice: 0,

    start: function() {
        this.asking();
        console.log(this.getAllServicePrices());
        console.log(this.getFullPrice());
        console.log(this.getServicePercentPrices());
        console.log(this.getSales());
        this.logger();
    },

    asking: function() {
        appData.title = prompt('Как называется проект?', 'Project Title');
        appData.title = getTitle(appData.title);
        appData.screens = prompt('Какие типы экранов нужно разработать?', 'Mobile');
        do {
            appData.screenPrice = +prompt('Сколько будет стоить данная работа?', 20000);
        } while (!isNumber(appData.screenPrice));
        appData.adaptive = !!prompt('Нужен ли адаптив на сайте?', 'true');
    },

    getAllServicePrices: function () {
        for (let i = 1; i < 3; i++) {
            appData.additionalServices = !!prompt('Нужна ли дополнительная услуга?', 'true');
            if (appData.additionalServices) {
                do {
                    appData.additionalServicesPrice = +prompt('Стоимость услуги?');
                } while(!isNumber(appData.additionalServicesPrice));
                appData.allServicesPrice += appData.additionalServicesPrice
            }
        }
        return appData.allServicesPrice
    },

    getFullPrice: function() {
        appData.fullPrice = appData.screenPrice + appData.allServicesPrice
        return appData.fullPrice
    },

    getServicePercentPrices: function () {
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
    }
}

const isNumber = function(num) {
    return !isNaN(num) && isFinite(num)
}

function getTitle(str) {
    str = str.trimStart();
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

// __________________________ Функциональный блок __________________________

appData.start();

// ______________________ Мусорный блок _________________________

