///.....if statement nested.....///
//.....chapter-14.....//

let age = 18;
let giveVote = true;

if (age >= 18) {
  console.log("You are able to togive vote.");

  if (giveVote) {
    console.log("You are not reached at vote age.");
  } else {
    console.log("When you are 18 years old, After come togive vote.");
  }
} else {
  console.log("You are not able togive vote.");
}

///.....Arrays......///
//.....chapter-15.....//

const fruit = ["Apple", "Banana", "Orange"];
console.log("Fruits:", fruit);

const numbers = new Array(1, 2, 3, 4, 5);
console.log("Numbers:", numbers);

const emptyArray = [];
console.log("Empty Array:", emptyArray);


///.....Arrays: Adding and removing elements......///
//.....chapter-16.....//

//push mathod--1//
let cars = ["Saab", "Volvo", "BMW", "Ford", "Vigo", "Fortuner"];
console.log(cars);
cars.push("Corolla");


//unshift method--2//
let fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits);
fruits.unshift("grape");

//pop method--3//
let bike = ["kawasaki", "yamaha", "honda", "unique"];
bike.pop();
console.log(bike);

//shift method--4//
let names = ["subhash", "rahul", "ajay", "vijay"];
names.shift();
console.log(names);


//slice mathod--5//
let animals = ["cat", "dog", "elephant", "tiger", "lion", "giraffe"];
console.log(animals);
console.log(animals.slice(2, 5));
console.log(animals);



//splice method--6//
let books = ["math", "science", "history", "geography", "english"];
books.splice(2, 0, "computer");
console.log(books);

//delete method--7//
let cities = ["Karachi", "Hyderabad", "Islambad", "Queeta", "Pishewar"];
delete cities["2"];
console.log(cities);


//to string=--8//
let family = ["father", "mother", "brother", "sister"];
console.log(family);
console.log(family.toString());


//join method--9//
let universities = ["Harvard", "Stanford", "MIT", "Oxford", "Cambridge"];
console.log(universities);
console.log(universities.join("-"));


//sort method--10//
let countries = ["4", "5", "1", "2", "3"];
console.log(countries);
countries.sort();
console.log(countries);

