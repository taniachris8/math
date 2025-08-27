import Daemon from "../Daemon";

describe("testing attack for Daemon", () => {
    let daemon;
    
    beforeEach(() => {
        daemon = new Daemon();
    });

    test("should create a correct object", () => {
        const obj = {
            _attack: 100,
        };
        expect(daemon).toEqual(obj);
    });

    test("should be 100 if the first cell was attacked", () => {
        daemon.attack = 1;
        expect(daemon.attack).toBe(100);
    });

    test("should be 90 if the second cell was attacked", () => {
        daemon.attack = 2;
        expect(daemon.attack).toBe(90);
    });

    test("should be 80 if the third cell was attacked", () => {
        daemon.attack = 3;
        expect(daemon.attack).toBe(80);
    });

    test("should be 70 if the forth cell was attacked", () => {
        daemon.attack = 4;
        expect(daemon.attack).toBe(70);
    });

    test("should be 60 if the fifth cell was attacked", () => {
        daemon.attack = 5;
        expect(daemon.attack).toBe(60);
    });
});

describe("testing stoned for Daemon", () => {
    const daemon = new Daemon();

    test("stoned should be false", () => {
        expect(daemon.stoned).toBeFalsy();
    });

    test("stoned should be true", () => {
        daemon.stoned = true;
        expect(daemon.stoned).toBeTruthy();
    });

    test("should calculate attack correctly if stoned is true", () => {
        daemon.attack = 2;
        expect(daemon.attack).toBe(85);
    });
});