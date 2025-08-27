import Magician from "../Magician";

describe("testing attack for Magician", () => {
    let magician;

    beforeEach(() => {
        magician = new Magician();
    });

    test("should create a correct object", () => {
        const obj = {
            _attack: 100,
        };
        expect(magician).toEqual(obj);
    });

    test("should be 100 if the first cell was attacked", () => {
        magician.attack = 1;
        expect(magician.attack).toBe(100);
    });

    test("should be 90 if the second cell was attacked", () => {
        magician.attack = 2;
        expect(magician.attack).toBe(90);
    });

    test("should be 80 if the third cell was attacked", () => {
        magician.attack = 3;
        expect(magician.attack).toBe(80);
    });

    test("should be 70 if the forth cell was attacked", () => {
        magician.attack = 4;
        expect(magician.attack).toBe(70);
    });

    test("should be 60 if the fifth cell was attacked", () => {
        magician.attack = 5;
        expect(magician.attack).toBe(60);
    });
});

describe("testing stoned for Magician", () => {
    const magician = new Magician();

    test("stoned should be false", () => {
        magician.stoned = false;
        expect(magician.stoned).toBeFalsy();
    });
    
    test("stoned should be true", () => {
        magician.stoned = true;
        expect(magician.stoned).toBeTruthy();
    });

    test("should calculate attack correctly if stoned is true", () => {
        magician.attack = 5;
        expect(magician.attack).toBe(48);
    });
});