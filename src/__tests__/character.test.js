import Character from "../Character.js";

describe("testing attack", () => {
    let character;
        
    beforeEach(() => {
        character = new Character();
    });
    
    test("should create a correct object", () => {
        const obj = {
            _attack: 100,
        };
        expect(character).toEqual(obj);
    });

    test("should be 100 if the first cell was attacked", () => {
        character.attack = 1;
        expect(character.attack).toBe(100);
    });

    test("should be 90 if the second cell was attacked", () => {
        character.attack = 2;
        expect(character.attack).toBe(90);
    });

    test("should be 80 if the third cell was attacked", () => {
        character.attack = 3;
        expect(character.attack).toBe(80);
    });

    test("should be 70 if the forth cell was attacked", () => {
        character.attack = 4;
        expect(character.attack).toBe(70);
    });

    test("should be 60 if the fifth cell was attacked", () => {
        character.attack = 5;
        expect(character.attack).toBe(60);
    });

    test("shouldn't change this.attack if a cell doesn't exist", () => {
        character.attack = 10; 
        expect(character.attack).toBe(100); 
    });
});

describe("testing stoned", () => {
    const character = new Character();
    character.stoned = true;

    test("stoned should be true", () => {
        expect(character.stoned).toBeTruthy();
    });

    test("should calculate attack correctly if stoned is true", () => {
        character.attack = 2;
        expect(character.attack).toBe(85);
    });
});