/*
    Отримати загальну суму покупок із таблиці (колонки - назва продукта "productName", кількість "count", ціна за одиницю "price")
    та відобразити результат у комірці з класом "output". 
    Використовуйте навігацію по DOM-дереву елементів.
*/ 

// Рішення


const productTable = document.querySelector(".table");
const productTableRows = [...productTable.children];
// console.log(productTableRows)

let productBodyRows = productTableRows.slice(1, -1);
// console.log(productBodyRows);


let outputElement = productTableRows.at(-1).lastElementChild;
// console.log(outputElement);




let sum = productBodyRows.reduce((acc, itemElement) => {
    const count = Number(itemElement.children[1].textContent);
    const price = Number(itemElement.children[2].textContent);
    acc += count * price;
    return acc;
}, 0);

// console.log(sum);

outputElement.textContent = sum;