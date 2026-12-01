
export function addTwoNumbers(numberOne, numberTwo){
  console.log(numberOne + numberTwo);
}

export function subTwoNumbers(numberOne, numberTwo){
  console.log(numberOne - numberTwo);
}

export function addMoreNumbers(numberOne,numberTwo,numberThree){
  console.log(numberOne + numberTwo + numberThree);
}

export function operations(numberOne, operatorOne, numberTwo, operatorTwo, numberThree) {

    let accumulator = 0;

    if (operatorOne !== "+" && operatorOne !== "-" &&
        operatorOne !== "*" && operatorOne !== "/") {
        return "Primer operador no válido";
    }


    if (operatorTwo !== "+" && operatorTwo !== "-" &&
        operatorTwo !== "*" && operatorTwo !== "/") {
        return "Segundo operador no válido";
    }

    if (operatorOne === "+") accumulator = numberOne + numberTwo;
    if (operatorOne === "-") accumulator = numberOne - numberTwo;
    if (operatorOne === "*") accumulator = numberOne * numberTwo;
    if (operatorOne === "/") {
        if (numberTwo === 0) return "No se puede dividir entre cero";
        accumulator = numberOne / numberTwo;
    }

    if (operatorTwo === "+") accumulator += numberThree;
    if (operatorTwo === "-") accumulator -= numberThree;
    if (operatorTwo === "*") accumulator *= numberThree;
    if (operatorTwo === "/") {
        if (numberThree === 0) return "No se puede dividir entre cero";
        accumulator /= numberThree;
    }

    console.log(accumulator);
}

function main(){
   addTwoNumbers(10,50);
   subTwoNumbers(50,60);
   addMoreNumbers(50,20,-9);
   operations(10,"-",5,"*",9);
}


main();