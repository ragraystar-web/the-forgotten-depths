const { spawn } = require("child_process");
const path = require("path");

const cobolProgram = path.join(__dirname, "..", "price-calculator-batch");

function calculateSubtotal(unitPrice, quantity) {
    return new Promise((resolve, reject) => {
        const process = spawn(cobolProgram);

        let output = "";
        let errorOutput = "";

        process.stdout.on("data", (data) => {
            output += data.toString();
        });

        process.stderr.on("data", (data) => {
            errorOutput += data.toString();
        });

        process.on("error", (error) => {
            reject(error);
        });

        process.on("close", (code) => {
            if (code !== 0) {
                return reject(
                    new Error(errorOutput || `COBOL exited with code ${code}`)
                );
            }

            const subtotal = Number(output.trim());

            if (!Number.isFinite(subtotal)) {
                return reject(new Error("Invalid output from COBOL calculator."));
            }

            resolve(subtotal);
        });

        process.stdin.write(`${unitPrice}\n${quantity}\n`);
        process.stdin.end();
    });
}

module.exports = { calculateSubtotal };
