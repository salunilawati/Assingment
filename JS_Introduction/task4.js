// Task 4:
// Write a program to find the area of a square and a rectangle using 
// JavaScript objects with a common area function. (Use this keyword). (Area of a Rectangle/Square = length * breadth)


const shape = {
    area: function() {
        return this.length * this.breadth;
    }
};

const rectangle = {
    length: 10,
    breadth: 5,
    area: shape.area
};

const square = {
    length: 5,
    breadth: 5,
    area: shape.area
};

console.log("Area of Rectangle:", rectangle.area());
console.log("Area of Square:", square.area());
  