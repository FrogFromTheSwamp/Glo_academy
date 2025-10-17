'use strict';

class First {
    hello() {
        console.log('Привет, я метод родителя!');
    }
}

class Second extends First {
    hello() {
        super.hello(); // Вызываем метод hello из родительского класса
        console.log('А я наследуемый метод!');
    }
}

const firstUser = new First();
firstUser.hello(); // Выведет: Привет, я метод родителя!

const secondUser = new Second();
secondUser.hello(); 
// Выведет:
// Привет, я метод родителя!
// А я наследуемый метод!