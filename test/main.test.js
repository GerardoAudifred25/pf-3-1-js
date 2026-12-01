import { addTwoNumbers } from "../src/main";
import { subTwoNumbers } from "../src/main";
import { addMoreNumbers } from "../src/main";
import { operations } from "../src/main";
import {it,describe,expect, vi} from "vitest";


const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

describe("Debería sumar los números que se pasen como parametros y mostrarlos en consola", () => {
  it("Debería imprimir 5 en la suma de 2 + 3", () => {
    addTwoNumbers(2,3);
    expect(logSpy).toHaveBeenCalledWith(5);
  })
})


describe("Pruebas de resta", () => {

    it("Debería restar 5 - 3", () => {
        subTwoNumbers(5, 3);
        expect(logSpy).toHaveBeenCalledWith(2);
    });

});



describe("Pruebas de la suma de 3 valores", () => {

    it("Debería sumar 5 - 3 + 10", () => {
        addMoreNumbers(5, -3, 10);
        expect(logSpy).toHaveBeenCalledWith(12);
    });

});

describe("Prueba para resolver 3 campos con envio de operador", () => {

    it("Debería operar 5 - 3 / 10", () => {
        operations(5,"-", 3,"/", 10);
        expect(logSpy).toHaveBeenCalledWith(.2);
    });

});