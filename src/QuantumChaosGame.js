const readline = require('readline');

const DataPacket = require('./lib/DataPacket');
const DarkMatter = require('./lib/DarkMatter');
const AntiMatter = require('./lib/AntiMatter');
const QuantumCollapseError = require('./lib/QuantumCollapseError');

// --- Input Helper ---
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const askQuestion = (query) => {
    return new Promise(resolve => rl.question(query, resolve));
};

// --- Main Game Logic ---
async function main() {
    console.log("=== OMEGA SECTOR QUANTUM DATA WAREHOUSE ===");

    const inventory = [];
    let gameRunning = true;

    while (gameRunning) {
        try {
            console.log("\n--- CONTROL PANEL ---");
            console.log("1. Add New Object");
            console.log("2. List Inventory");
            console.log("3. Analyze Object");
            console.log("4. Emergency Cooling");
            console.log("5. Exit");

            const rawInput = await askQuestion("Select Action: ");
            const choice = rawInput.trim();

            switch (choice) {
                case "1":
                    const type = Math.floor(Math.random() * 3);
                    const id = `OBJ-${inventory.length + 100}`;
                    const stab = 50 + Math.floor(Math.random() * 51);

                    try {
                        if (type === 0) {
                            inventory.push(new DataPacket(id, stab));
                            console.log(">> New [Data Packet] added.");
                        } else if (type === 1) {
                            inventory.push(new DarkMatter(id, stab));
                            console.log(">> WARNING: [Dark Matter] accepted.");
                        } else {
                            inventory.push(new AntiMatter(id, stab));
                            console.log(">> DANGER: [Anti Matter] detected!");
                        }
                    } catch (e) { }
                    break;

                case "2":
                    if (inventory.length === 0) {
                        console.log(">> Storage is empty.");
                    } else {
                        console.log("\n--- Inventory ---");
                        inventory.forEach(obj => console.log(obj.getStatus()));
                    }
                    break;

                case "3":
                    const analyzeId = await askQuestion("Enter ID: ");
                    const objA = inventory.find(o => o.id.toLowerCase() === analyzeId.trim().toLowerCase());
                    if (objA) {
                        objA.analyze();
                        console.log(`>> Analysis complete. Stability: %${objA.stability.toFixed(2)}`);
                    } else console.log(">> Not found!");
                    break;

                case "4":
                    const coolId = await askQuestion("Enter ID: ");
                    const objC = inventory.find(o => o.id.toLowerCase() === coolId.trim().toLowerCase());
                    if (objC) {
                        if (typeof objC.emergencyCooling === 'function') {
                            objC.emergencyCooling();
                        } else console.log(">> ERROR: Cannot cool this object!");
                    } else console.log(">> Not found!");
                    break;

                case "5":
                    gameRunning = false;
                    console.log("Goodbye.");
                    break;

                default:
                    console.log("Invalid Input.");
            }

        } catch (error) {
            if (error.name === "QuantumCollapseError") {
                console.log("\n##################################################");
                console.log("SYSTEM FAILURE! EVACUATION PROTOCOL INITIATED...");
                console.log("Error Detail: " + error.message);
                console.log("##################################################");
                gameRunning = false;
            } else {
                console.log("Error: ", error);
            }
        }
    }
    rl.close();
}

main();
