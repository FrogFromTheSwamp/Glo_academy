'use strict';

// _______________ Блок объявления переменных __________________________

const title = document.getElementsByTagName('h1')[0];
const arrButtons = document.getElementsByClassName('handler_btn');
const addButton = document.querySelector('.screen-btn');
const startButton = document.querySelector('#start');
const resetButton = document.querySelector('#reset');
const allItems = document.querySelectorAll('.other-items');
const inputRangeRollback = document.querySelector('.rollback input');
const rangeValueRollback = document.querySelector('.rollback .range-value');
const allTotalInput = document.getElementsByClassName('total-input');
const otherItemsPercent = document.querySelectorAll('.other-items.percent');
const otherItemsNumber = document.querySelectorAll('.other-items.number');

const total = document.querySelectorAll('.total-input')[0];
const totalCount = document.querySelectorAll('.total-input')[1];
const totalCountOther = document.querySelectorAll('.total-input')[2];
const fuulTotalCount = document.querySelectorAll('.total-input')[3];
const totalCountRollback = document.querySelectorAll('.total-input')[4];


let blockScreen = document.querySelectorAll('.screen');
const totalInput = [];
for (let i = 0; i < allTotalInput.length; i++) {
    totalInput.push(allTotalInput[i]);
}

// _____________________ Блок описания функций ______________________________

const appData = {
    title: " ",
    screens: [],
    screenPrice: 0,
    rollback: 0, 
    fullPrice: 0,
    fullPriceRollback: 0,
    adaptive: true,
    servicesPercent: {},
    servicesNumber: {},
    additionalServicesPrice: 0,
    servicesPricePercent: 0,
    servicesPriceNumber: 0,
    servicePercentPrice: 0,
    countScreens: 0,

    init: function() {
        this.addTitle();
        this.addRollback();
        startButton.disabled = true;
        this.addEventListenersToScreens(); 
        this.checkScreens();
        startButton.addEventListener('click', () => this.start());
        addButton.addEventListener('click', () => this.addScreenBlock());
    },

    addScreenBlock: function() {
        blockScreen = document.querySelectorAll('.screen');
        const cloneScreen = blockScreen[0].cloneNode(true);
        cloneScreen.querySelector('input').value = '';
        blockScreen[blockScreen.length-1].after(cloneScreen);

        this.addEventListenersToScreens();
        this.checkScreens();
    },

    addTitle: function() {
        document.title = title.textContent;
    },

    reset: function() {
        startButton.style.display = 'block';
        resetButton.style.display = 'none';
        addButton.disabled = false;
        this.addScreensReset();
        this.servicesReset();
        this.rollbackReset();
        this.showResultReset();
    },

    start: function() {
        startButton.style.display = 'none';
        resetButton.style.display = 'block';
        addButton.disabled = true;
        resetButton.addEventListener('click', () => this.reset());
        this.addScreens();
        this.addServices();
        this.addPrices();
        this.showResult();
    },

    showResultReset: function() {
        total.value = 0;
        this.screenPrice = 0;
        fuulTotalCount.value = 0;
        this.fullPrice = 0;
        totalCountOther.value = 0;
        this.servicesPriceNumber = 0;
        this.servicesPricePercent = 0;
        totalCountRollback.value = 0;
        this.fullPriceRollback = 0
        totalCount.value = 0;
        this.countScreens = 0;
    },

    rollbackReset: function() {
        inputRangeRollback.value = 0;
        inputRangeRollback.disabled = false;
        rangeValueRollback.textContent = 0;
        this.rollback = 0;
    },

    servicesReset: function() {
        otherItemsPercent.forEach(function(item) {
            const check = item.querySelector('input[type=checkbox]');
            const input = item.querySelector('input[type=text]');
            check.checked = false;
            check.disabled = false;
        }, this)

        otherItemsNumber.forEach(function(item) {
            const check = item.querySelector('input[type=checkbox]');
            const input = item.querySelector('input[type=text]');
            check.checked = false;
            check.disabled = false;
        }, this)
        document.querySelector('.cms').querySelector('input[type=checkbox]').disabled = false;
        document.querySelector('.cms').querySelector('input[type=checkbox]').checked = false;
        this.servicesNumber = {};
        this.servicesPercent = {};
    },

    addEventListenersToScreens: function() {
        const screens = document.querySelectorAll('.screen');
        screens.forEach(function(screen) {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');

            select.removeEventListener('change', () => this.checkScreens());
            input.removeEventListener('input', () => this.checkScreens());

            select.addEventListener('change', () => this.checkScreens());
            input.addEventListener('input', () => this.checkScreens());
        }, this);
    },

    checkScreens: function() {
        const screens = document.querySelectorAll('.screen');
        let allValid = screens.length > 0;

        screens.forEach(function(screen) {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            const quantity = Number(input.value.trim());

            if (select.value === '' || select.value === 'Тип экранов' || isNaN(quantity) || quantity <= 0) {
                allValid = false;
            }
        });

        startButton.disabled = !allValid; 
    },

    addScreens: function() {
        this.screens = [];
        blockScreen = document.querySelectorAll('.screen');
        blockScreen.forEach(function(screen, index){
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            const selectName = select.options[select.selectedIndex].textContent;
            this.screens.push({
                id: index,
                name: selectName,
                price: +select.value * +input.value,
                count: +input.value
            })
            select.disabled = true;
            input.disabled = true;
        }, this)
    },

    addScreensReset: function() {
        this.screens = [];
        blockScreen = document.querySelectorAll('.screen');
        blockScreen.forEach(function(screen, index){
            if (index == 0) {
                const select = screen.querySelector('select');
                const input = screen.querySelector('input');
                select[0].selected = true;
                input.value = '';
                input.placeholder = 'Количество экранов';
                select.disabled = false;
                input.disabled = false;
            } else {
                screen.remove();
            }
        }, this)
    },

    
    addServices: function() {
        otherItemsPercent.forEach(function(item) {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');
            if (check.checked) {
                this.servicesPercent[label.textContent] = +input.value;
            }
            check.disabled = true;
            input.disabled = true;
        }, this)

        otherItemsNumber.forEach(function(item) {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');
            if (check.checked) {
                this.servicesNumber[label.textContent] = +input.value;
            }
            check.disabled = true;
            input.disabled = true;
        }, this)
        document.querySelector('.cms').querySelector('input[type=checkbox]').disabled = true;
    },

    showResult: function() {
        total.value = this.screenPrice;
        fuulTotalCount.value = this.fullPrice;
        totalCountOther.value = this.servicesPricePercent + this.servicesPriceNumber;
        totalCountRollback.value = this.fullPriceRollback;
        totalCount.value = this.countScreens;
    },

    addRollback: function() {
        inputRangeRollback.addEventListener('input', () => {
            this.rollback = inputRangeRollback.value;
            rangeValueRollback.textContent = inputRangeRollback.value;
        })
    },
    
    addPrices: function() {
        this.servicesPriceNumber = 0;
        this.servicesPricePercent = 0;
        this.screenPrice = this.screens.reduce(function(sum, i) {
            return sum += i.price;
        }, 0)

        this.countScreens = this.screens.reduce(function(sum, i) {
            return sum += i.count;
        }, 0)
        
        for (let key in this.servicesNumber) {
            this.servicesPriceNumber += this.servicesNumber[key]
        }

        for (let key in this.servicesPercent) {
            this.servicesPricePercent += this.screenPrice * (this.servicesPercent[key] / 100)
        }

        this.fullPrice = this.screenPrice + this.servicesPricePercent + this.servicesPriceNumber;
        this.fullPriceRollback = this.fullPrice - (this.fullPrice * this.rollback/100)
        inputRangeRollback.disabled = true;
    },

    getServicePercentPrices: function () {
        this.servicePercentPrice = Math.ceil(this.fullPrice - (this.fullPrice * (this.rollback/100)));
        return Math.ceil(this.fullPrice - (this.fullPrice * (this.rollback/100)));
    },

    getSales: function () {
        if (this.fullPrice >= 30000) {
            return 'Скидка 10%'
        } else if (this.fullPrice >= 15000 && this.fullPrice < 30000) {
            return "Скидка 5%"
        } else if (this.fullPrice < 15000 && this.fullPrice > 0) {
            return 'Скидка не предусмотрена'
        } else {
            return 'Что то пошло не так'
        }
    },

    logger: function() {
        for (let key in this) {
            console.log(`${key}: ${this[key]}`)
        }
        console.log(this.screens)
    }
}

const isText = (str) => {
    str = str.trim();
    return str.length > 0 && str.toLowerCase() !== str.toUpperCase();
}

const getTitle = (str) => {
    str = str.trimStart();
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

// __________________________ Функциональный блок __________________________

appData.init();


// ______________________ Мусорный блок _________________________
