export default class Character {
    constructor() {
        this._attack = 100;
    }

    set attack(distance) { 
        const damagePercent = {
            1: 1,
            2: 0.9,
            3: 0.8,
            4: 0.7,
            5: 0.6,
        };

        if (damagePercent.hasOwnProperty(distance)) {
            this._attack = this._attack * damagePercent[distance];
            if (this.stoned) {
                this._attack = this._attack - Math.round(Math.log2(distance) * 5);
            }
        }
    }
    
    get attack() {
        return this._attack;
    }

    set stoned(flag) {
        this._stoned = flag;
    }

    get stoned() {
        return this._stoned;
    }
}