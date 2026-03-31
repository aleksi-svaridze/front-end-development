// 1. დაწერეთ პროგრამა რომელიც კონსოლში გამოიტანს "Hello World" -ს.
let greeting = "Hello World";
// console.log(greeting);

// 2. შექმენით ცვლადი და მიანიჭეთ მას რიცხვი. დაბეჭდეთ ცვლადის მნიშვნელობა.
let age = 44;
// console.log(age);

// 3. დაწერეთ პროგრამა ორი რიცხვის შესაკრებად და შედეგის გამოსატანად.
let number_1, number_2, result;
number_1 = 44;
number_2 = 15;
result = number_1 + number_2;
// console.log(result);

// 4. დაწერეთ პროგრამა რომელიც გამოაკლებს ორ რიცხვს ერთმანეთს და აჩვენებს შედეგს.
result = number_1 - number_2;
// console.log(result);

// 5. დაწერეთ პროგრამა ორი რიცხვის გასამრავლებლად და შედეგის გამოსატანად.
result = number_1 * number_2;
// console.log(result);

// 6. დაწერეთ პროგრამა ორი რიცხვის გასაყოფად და შედეგის გამოსატანად.
result = number_1 / number_2;
// console.log(result);

// 7. დაწერეთ პროგრამა ორი რიცხვის გაყოფის ნაშთის გამოსათვლელად.
result = number_1 % number_2;
// console.log(result);

// 8. შექმენით ცვლადი და მიანიჭეთ მას სტრიქონი. ამობეჭდეთ სტრიქონის სიგრძე.
let string_1, string_2, strLength;
string_1 = "წინადადება";
strLength = string_1.length;
// console.log(strLength);

// 9. დაწერეთ პროგრამა ორი სტრიქონის შესაერთებლად და შედეგის ჩვენების მიზნით.
string_1 = "Aleksi";
string_2 = "Svaridze";

result = string_1.concat(string_2); // Method 1
// console.log(result);

// 10. დაწერეთ პროგრამა სტრიქონის დიდ ასოებზე გადასაყვანად.
let fullName;

fullName = string_1 + " " + string_2;
result = fullName.toUpperCase();
// console.log(result);

// 11. დაწერეთ პროგრამა სტრიქონის მცირე ასოზე გადასაყვანად.
fullName = (string_1 + " " + string_2).toLowerCase();
// console.log(fullName);

// 12. დაწერეთ პროგრამა, რომელიც მომხმარებელს შეეკითხება, რომელ წელს დაიბადა და გამოთვლის მის ასაკს
// let userAnswer = Number(prompt("Enter your birth date: "));
let currentYear = new Date().getFullYear();
// result = currentYear - userAnswer;
// console.log(result);

// 13. დაწერეთ პროგრამა, რომელიც მომხმარებელს შეეკითხება ორ რიცხვს და დაითვლის მათ ჯამს, სხვაობას, ნამრავლს და გაყოფას.
// number_1 = Number(prompt("Enter first number: "));
// number_2 = Number(prompt("Enter second number: "));

let divide = number_1 / number_2;
let multiply = number_1 * number_2;
let sum = number_1 + number_2;
let diff = number_1 - number_2;

let answer = `You have entered numbers ${number_1} and ${number_2}.
    ${number_1} + ${number_2} = ${sum};
    ${number_1} / ${number_2} = ${divide.toFixed(2)};
    ${number_1} * ${number_2} = ${multiply};
    ${number_1} - ${number_2} = ${diff};
`;
// console.log(answer);

// 3. დაწეწრეთ პროგრეამა, რომელიც მომხმარებელს შეაყვანინებს წრის რადიუსს და დაითვლის წრის ფართობს
// let r = Number(prompt("Enter Radius"));

result = Math.PI * (r * r);
// console.log(result.toFixed(2));
