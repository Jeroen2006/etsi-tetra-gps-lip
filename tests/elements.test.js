const path = require("path");
const api = require("../exports");
const {
    walkJavaScriptFiles,
    getUniqueClassEntries,
    firstDefinitionSample,
    extractType5PayloadBits,
} = require("./helpers");

function createElementFixtures(elements) {
    const firstSample = className => firstDefinitionSample(elements[className]);

    return {
        ElementScaffold: {
            args: [1, 1],
            after(instance) {
                instance.value = 0;
            },
            noFromValue: true,
        },
        ElementLatitude: { args: [0] },
        ElementLongitude: { args: [0] },
        ElementHorizontalVelocity: { args: [0] },
        ElementLocationReportingEnableFlags: { args: [{ globalEnable: false, backlogRecording: false }] },
        ElementMinimumReportingInterval: { args: ["10s"] },
        ElementResultCode: { args: ["Success"] },
        ElementAngle: { args: [0] },
        ElementHalfOfMajorAxis: { args: [0] },
        ElementHalfOfMinorAxis: { args: [0] },
        ElementInnerRadius: { args: [0] },
        ElementLocationAltitude: { args: [0] },
        ElementLocationArc: {
            args: [{ longitude: 0, latitude: 0, innerRadius: 0, outerRadius: 0, startAngle: 0, stopAngle: 0, confidenceLevel: "50-PERCENT" }],
        },
        ElementLocationCircle: {
            args: [{ longitude: 0, latitude: 0, horizontalPositionUncertainty: firstSample("ElementHorizontalPositionUncertainty") }],
        },
        ElementLocationCircleWithAltitude: {
            args: [{ longitude: 0, latitude: 0, horizontalPositionUncertainty: firstSample("ElementHorizontalPositionUncertainty"), altitude: 0 }],
        },
        ElementLocationCircleWithAltitudeAndAltitudeUncertainty: {
            args: [{
                longitude: 0,
                latitude: 0,
                horizontalPositionUncertainty: firstSample("ElementHorizontalPositionUncertainty"),
                altitude: 0,
                altitudeUncertainty: firstSample("ElementLocationAltitudeUncertainty"),
            }],
        },
        ElementLocationEllipse: {
            args: [{ longitude: 0, latitude: 0, halfOfMajorAxis: 0, halfOfMinorAxis: 0, angle: 0, confidenceLevel: "50-PERCENT" }],
        },
        ElementLocationEllipseWithAltitude: {
            args: [{ longitude: 0, latitude: 0, halfOfMajorAxis: 0, halfOfMinorAxis: 0, angle: 0, altitude: 0, confidenceLevel: "50-PERCENT" }],
        },
        ElementLocationEllipseWithAltitudeAndAltitudeUncertainty: {
            args: [{
                longitude: 0,
                latitude: 0,
                halfOfMajorAxis: 0,
                halfOfMinorAxis: 0,
                angle: 0,
                altitude: 0,
                altitudeUncertainty: firstSample("ElementLocationAltitudeUncertainty"),
                confidenceLevel: "50-PERCENT",
            }],
        },
        ElementLocationPoint: { args: [{ longitude: 0, latitude: 0 }] },
        ElementLocationPointAndPositionError: {
            args: [{ longitude: 0, latitude: 0, positionError: firstSample("ElementPositionError") }],
        },
        ElementLocationPointWithAltitude: { args: [{ longitude: 0, latitude: 0, altitude: 0 }] },
        ElementOuterRadius: { args: [0] },
        ElementStartAngle: { args: [0] },
        ElementStopAngle: { args: [0] },
        ElementTimeElapsedData: { args: [0], fromValueInput: "0" },
        ElementTimeOfPosition: { args: [{ day: 1, hour: 0, minute: 0, second: 0 }] },
        ElementHorizontalAndVerticalVelocity: { args: [0, 0, "UP"] },
        ElementHorizontalAndVerticalVelocityWithDirectionOfTravelExtendedAndUncertainty: { args: [0, 0, 0, "UP", 0, 0, 0] },
        ElementHorizontalAndVerticalVelocityWithUncertainty: { args: [0, 0, 0, "UP", 0] },
        ElementVelocityDataHorizontalVelocity: { args: [0] },
        ElementHorizontalVelocityWithDirectionOfTravelExtended: { args: [0, 0] },
        ElementHorizontalVelocityWithDirectionOfTravelExtendedAndUncertainty: { args: [0, 0, 0, 0] },
        ElementHorizontalVelocityWithUncertainty: { args: [0, 0] },
        ElementType5ExtendedUserDefinedData: { args: ["1"] },
        ElementType5DirectionOfTravelAndDirectionOfTravelAccuracy: {
            args: [{ returnValue: "DIRECTION-OF-TRAVEL-REQUIRED", requestedRequired: "NONE" }],
        },
        ElementType5ElementLength: { args: [1] },
        ElementType5HorizontalPositionAndHorizontalPositionAccuracy: {
            args: [{ returnValue: "HORIZONTAL-POSITION-REQUIRED", preferredShape: "CIRCLE-SHAPE-PREFERRED", requestedRequired: "NONE" }],
        },
        ElementType5HorizontalVelocityAndHorizontalVelocityAccuracy: {
            args: [{ returnValue: "HORIZONTAL-VELOCITY-REQUIRED", requestedRequired: "NONE" }],
        },
        ElementType5LocationAltitudeAndLocationAltitudeAccuracy: {
            args: [{ returnValue: "LOCATION-ALTITUDE-REQUIRED", requestedRequired: "NONE" }],
        },
        ElementType5LocationInformationDestination: { args: [new elements.ElementSSI(12345)] },
        ElementType5LocationMessageReference: { args: [1] },
        ElementType5SDSType1Value: { args: [1] },
        ElementType5StartTime: { args: [{ seconds: 0, minutes: 0, hours: 0, day: 1 }] },
        ElementType5StatusValue: { args: [1] },
        ElementType5StopTime: { args: [{ seconds: 0, minutes: 0, hours: 0, day: 1 }] },
        ElementType5TemporaryControlParameterDefinition: {
            args: [new elements.ElementTemporaryMinimumReportingDistance(firstSample("ElementTemporaryMinimumReportingDistance"))],
        },
        ElementType5TerminalOrLocationIdentification: { args: [new elements.ElementSSI(12345)] },
        ElementType5TriggerDefinition: {
            args: ["MAXIMUM-REPORTING-INTERVAL", true, { maximumReportingInterval: new elements.ElementMaximumReportingInterval(firstSample("ElementMaximumReportingInterval")) }],
        },
        ElementType5TriggerRemoval: { args: [] },
        ElementType5VerticalVelocityAndVerticalVelocityAccuracy: {
            args: [{ returnValue: "VERTICAL-VELOCITY-REQUIRED", requestedRequired: "NONE" }],
        },
        ElementType5ExtendedType5Element: { args: ["1"] },
        ElementType5Unknown: { args: ["RESERVED-10", "0"], noFromValue: true },
        ElementNoTerminalOrLocationIdentificationAvailable: { args: [] },
        NoAddress: { args: [] },
        ElementSSI: { args: [1] },
        ElementEsn: { args: ["1234"] },
        ElementIpv4: { args: ["127.0.0.1"] },
        ElementIpv6: { args: ["2001:db8::1"] },
        ElementMniSsi: { args: [{ ssi: 1, countryCode: 1, networkCode: 1 }] },
        ElementMniSsiEsn: { args: [{ ssi: 1, countryCode: 1, networkCode: 1, esn: "1234" }] },
        ElementNameOfLocation: { args: ["HQ"] },
        ElementNameServerType: { args: ["DNS"] },
        ElementSsiEsn: { args: [{ ssi: 1, esn: "1234" }] },
        ElementTriggerLocationCircle: {
            args: [{ longitude: 0, latitude: 0, horizontalPositionUncertainty: firstSample("ElementHorizontalPositionUncertainty") }],
        },
        ElementTriggerLocationPoint: { args: [{ longitude: 0, latitude: 0 }] },
        ElementTriggerSDSType1Value: { args: [1] },
        ElementTriggerStatusValue: { args: [1] },
        ElementBacklogDenominatorRule: { args: [0] },
        ElementBacklogInformationAvailable: { args: [0] },
        ElementBacklogLocationReportsRequested: { args: [0] },
        ElementBacklogRetrievalRules: { args: [{ backlogLocationReportsRequested: 1, backlogDenominatorRule: 1 }] },
    };
}

function isType5WrapperElement(name) {
    if (!name.startsWith("ElementType5")) {
        return false;
    }
    return !["ElementType5ElementIdentifier", "ElementType5ElementLength", "ElementType5Unknown"].includes(name);
}

module.exports = ({ test }) => {
    const elementRootPath = path.join(__dirname, "..", "elements");
    const elementFiles = walkJavaScriptFiles(elementRootPath);
    const uniqueElementEntries = getUniqueClassEntries(api.elements);
    const fixtures = createElementFixtures(api.elements);

    test("All element module files can be loaded", ({ assert, log }) => {
        for (const fullPath of elementFiles) {
            const loadedModule = require(fullPath);
            assert.type(loadedModule, "function", `Expected class export from ${fullPath}`);
        }
        log(`Loaded ${elementFiles.length} files from elements/.`);
    });

    test("elements export object contains class/function values", ({ assert, log }) => {
        const keys = Object.keys(api.elements);
        assert.ok(keys.length > 0, "exports.elements should not be empty");

        for (const [name, value] of Object.entries(api.elements)) {
            assert.type(value, "function", `${name} must be a function/class`);
        }

        log(`Validated ${keys.length} exported element names (${uniqueElementEntries.length} unique classes).`);
    });

    for (const [name, ElementClass] of uniqueElementEntries) {
        test(`Element smoke + roundtrip: ${name}`, ({ assert, log }) => {
            const fixture = fixtures[name];
            let args = null;
            let fromValueInput;
            let skipFromValue = false;

            if (fixture) {
                args = fixture.args || [];
                fromValueInput = fixture.fromValueInput;
                skipFromValue = Boolean(fixture.noFromValue);
            } else {
                const definitionSample = firstDefinitionSample(ElementClass);
                if (definitionSample !== null && definitionSample !== undefined) {
                    args = [definitionSample];
                }
            }

            if (!args) {
                log("No roundtrip fixture/definition available; load check only.");
                assert.type(ElementClass, "function", "Element export should be constructable");
                return;
            }

            const instance = new ElementClass(...args);
            if (fixture && typeof fixture.after === "function") {
                fixture.after(instance);
            }

            assert.type(instance.toBinary, "function", `${name} must expose toBinary`);
            const encodedBits = instance.toBinary();
            assert.match(encodedBits, /^[01]*$/, `${name} toBinary output must contain only bits`);

            if (!skipFromValue && typeof ElementClass.fromValue === "function") {
                let parserInput = fromValueInput;
                if (parserInput === undefined) {
                    parserInput = isType5WrapperElement(name)
                        ? extractType5PayloadBits(encodedBits)
                        : encodedBits;
                }

                const parsedElement = ElementClass.fromValue(parserInput);
                assert.type(parsedElement.toBinary, "function", `${name}.fromValue should return an element instance`);
                assert.equal(parsedElement.toBinary(), encodedBits, `${name} roundtrip mismatch`);
            }

            if (isType5WrapperElement(name)) {
                const parsedType5 = api.parseType5Elements(encodedBits);
                assert.ok(parsedType5.length > 0, `${name} should be parseable through parseType5Elements`);
            }
        });
    }
};
