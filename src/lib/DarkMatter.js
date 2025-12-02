const QuantumObject = require('./QuantumObject');

class DarkMatter extends QuantumObject {
    constructor(id, stability) {
        super(id, stability, 5);
    }

    analyze() {
        this.setStability(this.stability - 15);
        console.log(`>> ${this.id}: Dark matter analyzed. Radiation spike detected.`);
    }

    emergencyCooling() {
        try {
            this.setStability(this.stability + 50);
            console.log(`>> ${this.id} cooling initiated! Stability restored.`);
        } catch (e) { }
    }
}

module.exports = DarkMatter;
