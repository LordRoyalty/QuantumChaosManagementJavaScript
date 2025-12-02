const QuantumObject = require('./QuantumObject');

class AntiMatter extends QuantumObject {
    constructor(id, stability) {
        super(id, stability, 10);
    }

    analyze() {
        this.setStability(this.stability - 25);
        console.log(`>> ${this.id}: WARNING! Fabric of reality is trembling...`);
    }

    emergencyCooling() {
        try {
            this.setStability(this.stability + 50);
            console.log(`>> ${this.id} emergency intervention! Reaction slowed down.`);
        } catch (e) { }
    }
}

module.exports = AntiMatter;
