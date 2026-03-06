class SkipTestError extends Error {
    constructor(reason = "Skipped") {
        super(reason);
        this.name = "SkipTestError";
    }
}

function formatDurationMs(durationMs) {
    return `${durationMs.toFixed(1)}ms`;
}

function formatError(error) {
    if (!error) {
        return "Unknown error";
    }
    if (error && typeof error.message === "string" && error.message.length > 0) {
        return error.message;
    }
    return String(error);
}

function createAssert() {
    return {
        ok(condition, message = "Assertion failed") {
            if (!condition) {
                throw new Error(message);
            }
        },

        equal(actual, expected, message) {
            if (actual !== expected) {
                const detail = `Expected '${expected}' but got '${actual}'`;
                throw new Error(message ? `${message} (${detail})` : detail);
            }
        },

        match(value, regex, message) {
            if (!regex.test(value)) {
                const detail = `Value '${value}' does not match ${regex}`;
                throw new Error(message ? `${message} (${detail})` : detail);
            }
        },

        type(value, expectedType, message) {
            if (typeof value !== expectedType) {
                const detail = `Expected type '${expectedType}' but got '${typeof value}'`;
                throw new Error(message ? `${message} (${detail})` : detail);
            }
        },
    };
}

function createHarness() {
    const tests = [];
    const assert = createAssert();

    function test(name, fn) {
        if (typeof name !== "string" || name.trim().length === 0) {
            throw new Error("Test name must be a non-empty string.");
        }
        if (typeof fn !== "function") {
            throw new Error(`Test '${name}' must provide a function.`);
        }
        tests.push({ name, fn });
    }

    function skip(reason) {
        throw new SkipTestError(reason);
    }

    async function run() {
        const startedAt = Date.now();
        let passed = 0;
        let failed = 0;
        let skipped = 0;

        console.log(`\nRunning ${tests.length} tests`);

        for (const [index, currentTest] of tests.entries()) {
            const logLines = [];
            const started = Date.now();
            const context = {
                assert,
                skip,
                log(message) {
                    logLines.push(String(message));
                },
            };

            try {
                await currentTest.fn(context);
                const duration = Date.now() - started;
                passed += 1;
                console.log(`${index + 1}. PASS ${currentTest.name} (${formatDurationMs(duration)})`);
            } catch (error) {
                const duration = Date.now() - started;
                if (error instanceof SkipTestError) {
                    skipped += 1;
                    console.log(`${index + 1}. SKIP ${currentTest.name} (${formatDurationMs(duration)}) - ${error.message}`);
                } else {
                    failed += 1;
                    console.log(`${index + 1}. FAIL ${currentTest.name} (${formatDurationMs(duration)}) - ${formatError(error)}`);
                }
            }

            if (logLines.length > 0) {
                for (const line of logLines) {
                    console.log(`   log: ${line}`);
                }
            }
        }

        const endedAt = Date.now();
        const duration = endedAt - startedAt;

        console.log("\nResult");
        console.log(`- Passed: ${passed}`);
        console.log(`- Failed: ${failed}`);
        console.log(`- Skipped: ${skipped}`);
        console.log(`- Total: ${tests.length}`);
        console.log(`- Duration: ${formatDurationMs(duration)}`);

        return {
            passed,
            failed,
            skipped,
            total: tests.length,
            durationMs: duration,
        };
    }

    return {
        test,
        assert,
        skip,
        run,
    };
}

module.exports = {
    createHarness,
    SkipTestError,
};
