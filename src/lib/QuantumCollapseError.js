class QuantumCollapseError extends Error {
    constructor(objectId) {
        super(`CRITICAL WARNING: Object ${objectId} lost stability! QUANTUM COLLAPSE IMMINENT! (GAME OVER)`);
        this.name = "QuantumCollapseError";
    }
}

module.exports = QuantumCollapseError;
