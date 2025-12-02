const QuantumCollapseError = require('./QuantumCollapseError');

class QuantumObject {
    #id;
    #stability;
    #dangerLevel;

    constructor(id, stability, dangerLevel) {
        if (new.target === QuantumObject) {
            throw new Error("QuantumObject is an abstract class.");
        }

        this.#id = id;
        this.#dangerLevel = Math.max(1, Math.min(10, dangerLevel));
        this.setStability(stability);
    }

    get id() { return this.#id; }
    get stability() { return this.#stability; }
    get dangerLevel() { return this.#dangerLevel; }

    setStability(value) {
        if (value <= 0) {
            this.#stability = 0;
            throw new QuantumCollapseError(this.#id);
        } else if (value > 100) {
            this.#stability = 100;
        } else {
            this.#stability = value;
        }
    }

    analyze() {
        throw new Error("Method 'analyze()' must be implemented.");
    }

    getStatus() {
        const sId = this.#id.padEnd(10);
        const sStab = this.#stability.toFixed(2).padEnd(6);
        return `ID: ${sId} | Stability: %${sStab} | Danger: ${this.#dangerLevel}`;
    }
}

module.exports = QuantumObject;
