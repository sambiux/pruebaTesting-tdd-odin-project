import { describe, it, expect } from "vitest";
import { describe } from "vitest";
import { fizzBuzz } from "../src/fizzbuzz";



// Ejemplo de uso, para imprimir hasta el número 20:


describe("FizzBuzz", () => {
    it("retorna 'Fizz' cuando n es divisible por 3", () => {
        expect(fizzBuzz(3)).toBe("Fizz");
    });
    
    it("fizzvuzz es una funcion", () => {
        expect(typeof fizzBuzz).toBe("function");
    });
    
});
