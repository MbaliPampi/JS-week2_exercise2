// create a function called sum
function sum(m) {
  if (typeof m !== "number" || m % 1 !== 0){
    return "the value passed is not a number";
  }

let total = 0;

for (let i = 0; i < m; i++) {
  total += i;
}

return total;
}

console.log(sum(10))
console.log(sum(20))
console.log(sum("hello"));
console.log(sum(2.5))

// 2. create a function called factorial
function factorial(m) {
  let result = 1;

  for (let i = m; i >= 1; i--) {
    result *= i;
  }

  console.log(result);
}

factorial(10);
factorial(20);

// 3. create a function called funkymath

function funkymath(a, b, c, d) {
  if(arguments.length ===2) {
    return b - a;
  }
}
else if (arguments.length === 3) {
  return a + b + c;

  else if (argumens.length ===4) {
    return (a+b) / (c+d);
  }
}
console.log(funkymath(5, 10));
console.log(funkymath(2, 3, 4));
console.log(funkymath(8, 2, 3, 5))

// 4. remove odd numbers and put them in a new array
let numbers = [1,2, 33, 45, 6, 44];
let oddNumbers = [];

for(let i = 0; i < numbers.length; i++) {
  if (numbers[i] %  2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}
oddNumbers.sort(function(a, b) {
  return a - b;
});

console.log(oddNumbers);

// 5. create an object called me
let me = {
  firstname: "Mbali
  lastname: "Pampi"
  age: 22
  favoritecolour: "black"
  dreamcar: "mercedes-benz"

}

// 6. Add a new property called favouritefood
me.favouritefood = "pizza";

// 7. delete the age property
delete me.age;

console.log(me);