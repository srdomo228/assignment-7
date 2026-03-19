console.log("Hello World!");

// ============================================
// Problem 1: Create your own favorite foods array (at least 5)
// ============================================
const myFavorites = [
  "Pizza",
  "Sushi",
  "Tacos",
  "Cheeseburger",
  "Fried Chicken",
  "Ramen",
  "Ice Cream",
  "Mac and Cheese",
  "Burrito",
  "Pancakes"
];
console.log("My favorite foods:", myFavorites);

// ============================================
// Problem 2: Popular foods array (50 items - provided for you)
// ============================================
const popularFoods = [
  "Hamburger", "Pizza", "French Fries", "Hot Dog", "Fried Chicken",
  "Mac and Cheese", "Tacos", "Sushi", "Ice Cream", "Cheeseburger",
  "Pancakes", "Waffles", "Donuts", "Bagel", "Avocado Toast",
  "Ramen", "Curry", "Steak", "Salad", "Burrito",
  "Quesadilla", "Nachos", "Falafel", "Shawarma", "Pho",
  "Pad Thai", "Bibimbap", "Dim Sum", "Poke Bowl", "Lasagna",
  "Spaghetti", "Grilled Cheese", "Corn Dog", "Pretzel", "Popcorn",
  "Chips and Salsa", "Guacamole", "Hummus", "Key Lime Pie", "Tater Tots",
  "Biscuits and Gravy", "Jambalaya", "Meatloaf", "Crab Cakes", "Potato Chips",
  "Cobb Salad", "Banana Split", "Fajitas", "Chicken Fried Steak", "Apple Pie"
];
console.log("Number of popular foods:", popularFoods.length);

// ============================================
// Problem 3: Loop through myFavorites and log each one
// ============================================
console.log("My favorites one by one:");
for (let i = 0; i < myFavorites.length; i++) {
  console.log(myFavorites[i]);
}

// ============================================
// Problem 4: Loop through popularFoods and log only foods that contain "Chicken"
// ============================================
console.log("Popular foods with 'Chicken':");
for (let food of popularFoods) {
  if (food.includes("Chicken")) {
    console.log(food);
  }
}

// ============================================
// Problem 5: Write a function that takes a food name and tells if it's one of my favorites
// ============================================
function isMyFavorite(food) {
  if (myFavorites.includes(food)) {
    return `${food} is one of my favorites!`;
  } else {
    return `${food} is popular, but not one of mine.`;
  }
}
console.log(isMyFavorite("Pizza"));
console.log(isMyFavorite("Apple Pie"));

// ============================================
// Problem 6: Find the longest food name in popularFoods
// ============================================
let longestFood = "";
for (let food of popularFoods) {
  if (food.length > longestFood.length) {
    longestFood = food;
  }
}
console.log("Longest food name:", longestFood);

// ============================================
// Problem 7: Use filter() to get all foods that start with "P"
// ============================================
const startsWithP = popularFoods.filter(food => food.startsWith("P"));
console.log("Foods starting with P:", startsWithP);

// ============================================
// Problem 8: Conditional - compare array lengths
// ============================================
if (myFavorites.length > popularFoods.length) {
  console.log("I have more favorites than popular foods? Wow!");
} else {
  console.log(`Popular foods (${popularFoods.length}) outnumber my favorites (${myFavorites.length})`);
}

// ============================================
// Problem 9: Count how many of my favorites are in the popular list
// ============================================
let commonCount = 0;
for (let fav of myFavorites) {
  if (popularFoods.includes(fav)) {
    commonCount++;
  }
}
console.log(`I share ${commonCount} favorites with the popular list!`);

// ============================================
// Problem 10: Personalized message function
// ============================================
function generateTasteProfile() {
  const score = (myFavorites.length / popularFoods.length) * 100;
  return `Your taste score: ${score.toFixed(1)}% — You're a true foodie!`;
}
console.log(generateTasteProfile());