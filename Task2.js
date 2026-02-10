// create an object

let person = {
  name: "Deveshwar",
  age: 25,
  sayHello: function () {
    console.log("Hello, my name is " + this.name);
  }
};

// Access property
console.log(person.age);

// Modify property
person.age = 24;
console.log(person.age);

// Call method
person.sayHello();
