// Переменные
const allBookArray = document.querySelectorAll('.book');
const bookThree = allBookArray[4].querySelector('a');
const advElement = document.querySelector('.adv');
const chapterBook02 = allBookArray[0].querySelectorAll('li');
const chapterBook05 = allBookArray[5].querySelectorAll('li');
const chapterBook06 = allBookArray[2].querySelectorAll('li');

// Объявления
const permutationBook = function() {
    allBookArray[0].before(allBookArray[1]);
    allBookArray[0].after(allBookArray[4]);
    allBookArray[4].after(allBookArray[3]);
    allBookArray[3].after(allBookArray[5]);
}

const permutationChapterBook02 = function() {
    chapterBook02[3].after(chapterBook02[6]);
    chapterBook02[6].after(chapterBook02[8]);
    chapterBook02[9].after(chapterBook02[2]);
}

const permutationChapterBook05 = function() {
    chapterBook05[1].after(chapterBook05[9]);
    chapterBook05[9].after(chapterBook05[3]);
    chapterBook05[3].after(chapterBook05[4]);
    chapterBook05[2].after(chapterBook05[6]);
    chapterBook05[6].after(chapterBook05[7]);
}

const changeBackground = function(src) {
    document.body.style.backgroundImage = `url(${src})`
}

const addChapterBook06 = function(str) {
    const chapter = document.createElement('li');
    chapter.textContent = str;
    chapterBook06[8].after(chapter)
}


// Функциональный блок
permutationBook();
permutationChapterBook02();
permutationChapterBook05();
changeBackground('./image/you-dont-know-js.jpg');
addChapterBook06('Глава 8: За пределами ES6');

bookThree.innerHTML = 'Книга 3. this и <strong>Прототипы</strong> Объектов';
// advElement.style.display = 'none';
advElement.remove();

// Мусорный блок
console.log(allBookArray)
console.log(chapterBook02)
console.log(chapterBook05)
console.log(chapterBook06)
