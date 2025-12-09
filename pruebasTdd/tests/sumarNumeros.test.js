
import {describe, it, expect} from 'vitest'

export function sumaNumeros(num1, num2){
    
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        throw new Error('El/los parámetros pasados a la función no son números');
    }

    let sumaParametros= num1 + num2;
    return sumaParametros;
}

describe('sumaNumeros', () =>{
    it('sumaNumeros es una funcion', () => {
        expect(sumaNumeros).toBeTypeOf('function');
    });

    it('sumaNumeros debe devolver error cuando los parametros pasados no son enteros', () => {
        expect(() => sumaNumeros('a', 2)).toThrow();
        expect(() => sumaNumeros(1, null)).toThrow();
        expect(() => sumaNumeros(undefined, 5)).toThrow();
    })

    it('sumaNumeros debe devolver 7 cuando recibe el parametro (4,3)', () => {
        expect(sumaNumeros(6, 1)).toEqual(7)
    })

})