const QuantumObject = require('./QuantumObject');

class DataPacket extends QuantumObject {
    constructor(id, stability) {
        super(id, stability, 1);
    }

    analyze() {
        this.setStability(this.stability - 5);
        console.log(`>> ${this.id}: Data content read. Systems nominal.`);
    }
}

module.exports = DataPacket;
