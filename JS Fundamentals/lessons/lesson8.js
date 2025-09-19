// M9

// Declarative function
helloOne() // The function can be called before being declared
function helloOne() {
    console.log('Hello One!')
}
helloOne()

// Anonymous function
var helloTwo = function() {
    console.log('Hello Two!')
}
helloTwo() // The function cannot be called before being declared

// ES6 function syntax or Arrow function
var helloThree = () => {
    console.log('Hello Three!')
}
helloThree()

// Function with arguments
function printName(name, lastName) { // If the name is not used, then it will be greyed out
    console.log(name + ' ' + lastName)
}
printName('Mike', 'Smith')

// Function with return
function multiplyByTwo(number) {
    var result = number * 2
    return result
}
var myResult = multiplyByTwo(5)
console.log(myResult)

// Import function
import {printAge} from '../helpers/printHelper.js'
printAge(5)

// Import everything
import * as helper from '../helpers/printHelper.js'
helper.printAge(10)