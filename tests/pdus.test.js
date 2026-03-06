const api = require("../exports");
const { getUniqueClassEntries, normalizeHex } = require("./helpers");

const pduConstructorFixtures = {
    PduShortLocationReport: { horizontalVelocity: 0 },
    PduImmediateLocationReportRequest: {},
};

module.exports = ({ test }) => {
    const pduEntries = Object.entries(api).filter(([name, value]) => /^Pdu/.test(name) && typeof value === "function");
    const uniquePduEntries = getUniqueClassEntries(Object.fromEntries(pduEntries));

    test("PDU exports expose constructors and static parsers", ({ assert, log }) => {
        for (const [name, PduClass] of pduEntries) {
            assert.type(PduClass, "function", `${name} must be a class/function`);
            assert.type(PduClass.fromData, "function", `${name} must expose fromData`);
        }
        log(`Checked ${pduEntries.length} exported PDU names.`);
    });

    for (const [name, PduClass] of uniquePduEntries) {
        test(`PDU roundtrip: ${name}`, ({ assert, log }) => {
            const fixture = Object.prototype.hasOwnProperty.call(pduConstructorFixtures, name)
                ? pduConstructorFixtures[name]
                : undefined;
            const instance = fixture === undefined ? new PduClass() : new PduClass(fixture);

            assert.type(instance.toData, "function", `${name} instances must expose toData`);

            const encodedData = normalizeHex(instance.toData());
            assert.match(encodedData, /^[0-9A-F]+$/, `${name} should encode to uppercase hex`);

            const parsedByClass = PduClass.fromData(encodedData);
            const classRoundtrip = normalizeHex(parsedByClass.toData());
            assert.equal(classRoundtrip, encodedData, `${name} class roundtrip mismatch`);

            const parsedByRootParser = api.parsePduFromData(encodedData.toLowerCase());
            const rootRoundtrip = normalizeHex(parsedByRootParser.toData());
            assert.equal(rootRoundtrip, encodedData, `${name} parsePduFromData roundtrip mismatch`);

            log(`Encoded=${encodedData}`);
        });
    }

    test("parsePduFromData rejects invalid hex payloads", ({ assert }) => {
        let didThrow = false;
        try {
            api.parsePduFromData("ZZ");
        } catch (error) {
            didThrow = true;
            assert.ok(error.message.includes("hexadecimal"), "Error should mention invalid hexadecimal input");
        }
        assert.ok(didThrow, "parsePduFromData should throw for invalid input");
    });
};
