export function sumaNumeros(num1, num2){
    if( typeof num1 || num2 != 'number')throw new Error('el parametro pasado a la funcion no es un caracter de tipo entero');

    return num1 + num2;
}

