const fs = require("fs");
const path = require("path");
const { createHarness } = require("./tests/lib/testHarness");

async function main() {
    const harness = createHarness();
    const testsDirectory = path.join(__dirname, "tests");
    const testFiles = fs
        .readdirSync(testsDirectory)
        .filter(fileName => fileName.endsWith(".test.js"))
        .sort();

    if (testFiles.length === 0) {
        console.log("No test files found in tests/.");
        process.exitCode = 1;
        return;
    }

    console.log(`Loading ${testFiles.length} test files`);

    for (const fileName of testFiles) {
        const absolutePath = path.join(testsDirectory, fileName);
        const registerTests = require(absolutePath);

        if (typeof registerTests !== "function") {
            throw new Error(`Test file must export a function: ${absolutePath}`);
        }

        registerTests(harness);
    }

    const result = await harness.run();
    process.exitCode = result.failed > 0 ? 1 : 0;
}

main().catch(error => {
    console.error(`Fatal test runner error: ${error.message}`);
    process.exitCode = 1;
});
