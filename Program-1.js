// calculator using class
class Calculator {
    constructor(a,b) {
        this.a = a;
        this.b = b;
    }
    Calculate (operation) {
        if (operation === "add") return this.a + this.b;
        if (operation === "subtract") return this.a - this.b;
        if (operation === "multiply") return this.a * this.b;
        if (operation === "divide") return this.b !== 0 ? this.a / this.b : "Division by zero (error)"
        return "Invalid Operation"
    }
}

// solution
let calc = new Calculator(20,10)
console.log(calc.Calculate("add"));
console.log(calc.Calculate("subtract"));
console.log(calc.Calculate("multiply"));
console.log(calc.Calculate("divide"));
console.log(calc.Calculate("then"));
