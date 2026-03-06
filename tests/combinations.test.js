const api = require("../exports");

module.exports = ({ test }) => {
    test("Combination: Immediate request with multiple Type-5 elements", ({ assert, log }) => {
        const pdu = new api.PduImmediateLocationReportRequest({
            reportType: "LONG-WITH-TIME-OF-POSITION",
            type5Elements: [
                new api.ElementType5MaximumResponseTime("4s"),
                new api.ElementType5LocationInformationDestination(new api.ElementSSI(9999)),
            ],
        });

        const encodedData = pdu.toData();
        const decoded = api.PduImmediateLocationReportRequest.fromData(encodedData);
        const parsed = api.parsePduFromData(encodedData);

        assert.equal(decoded.toData(), encodedData, "Class parser should preserve encoded data");
        assert.equal(parsed.toData(), encodedData, "Root parser should preserve encoded data");
        assert.equal(decoded.type5Elements.length, 2, "Decoded PDU should contain both Type-5 elements");
        log(`Encoded=${encodedData}`);
    });

    test("Combination: Add/modify trigger request with trigger definition payload", ({ assert, log }) => {
        const triggerDefinition = new api.ElementType5TriggerDefinition("MAXIMUM-REPORTING-INTERVAL", true, {
            maximumReportingInterval: new api.ElementMaximumReportingInterval("30s"),
        });

        const pdu = new api.PduAddModifyTriggerRequest({
            acknowledgementRequest: true,
            reportType: "LONG-WITH-TIME-OF-POSITION",
            type5Elements: [triggerDefinition],
        });

        const encodedData = pdu.toData();
        const decoded = api.PduAddModifyTriggerRequest.fromData(encodedData);
        const parsed = api.parsePduFromData(encodedData);

        assert.equal(decoded.toData(), encodedData, "Class parser should preserve encoded data");
        assert.equal(parsed.toData(), encodedData, "Root parser should preserve encoded data");
        assert.equal(decoded.type5Elements.length, 1, "Decoded PDU should keep one trigger definition");
        log(`Encoded=${encodedData}`);
    });

    test("Combination: Long location report with time, location and velocity blocks", ({ assert, log }) => {
        const pdu = new api.PduLongLocationReport({
            timeData: new api.ElementTimeElapsedData(0),
            locationData: new api.ElementLocationPoint({ longitude: 5.123456, latitude: 52.123456 }),
            velocityData: new api.ElementVelocityDataHorizontalVelocity(30),
            acknowledgementRequest: true,
            reasonForSending: "RESPONSE-TO-IMMEDIATE-REQUEST",
        });

        const encodedData = pdu.toData();
        const decoded = api.PduLongLocationReport.fromData(encodedData);
        const parsed = api.parsePduFromData(encodedData);

        assert.equal(decoded.toData(), encodedData, "Class parser should preserve encoded data");
        assert.equal(parsed.toData(), encodedData, "Root parser should preserve encoded data");
        assert.ok(decoded.locationData, "Decoded long report should include location data");
        assert.ok(decoded.velocityData, "Decoded long report should include velocity data");
        log(`Encoded=${encodedData}`);
    });
};
