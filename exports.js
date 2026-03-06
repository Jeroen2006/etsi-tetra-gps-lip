const PduShortLocationReport = require("./pdu/ShortLocationReport");
const PduLongLocationReport = require("./pdu/LongLocationReport");
const PduLocationReportAcknowledgement = require("./pdu/LocationReportAcknowledgement");
const PduBasicLocationParametersRequest = require("./pdu/BasicLocationParametersRequest");
const PduBasicLocationParametersResponse = require("./pdu/BasicLocationParametersResponse");
const PduImmediateLocationReportRequest = require("./pdu/ImmediateLocationReportRequest");
const PduAddModifyTriggerRequest = require("./pdu/AddModifyTriggerRequest");
const PduAddModifyTriggerResponse = require("./pdu/AddModifyTriggerResponse");
const PduRemoveTriggerRequest = require("./pdu/RemoveTriggerRequest");
const PduRemoveTriggerResponse = require("./pdu/RemoveTriggerResponse");
const PduReportTriggersRequest = require("./pdu/ReportTriggersRequest");
const PduReportTriggersResponse = require("./pdu/ReportTriggersResponse");
const PduReportTriggerRequest = require("./pdu/ReportTriggerRequest");
const PduReportTriggerResponse = require("./pdu/ReportTriggerResponse");
const PduReportBasicLocationParametersRequest = require("./pdu/ReportBasicLocationParametersRequest");
const PduReportBasicLocationParametersResponse = require("./pdu/ReportBasicLocationParametersResponse");
const PduLocationReportingEnableDisableRequest = require("./pdu/LocationReportingEnableDisableRequest");
const PduLocationReportingEnableDisableResponse = require("./pdu/LocationReportingEnableDisableResponse");
const PduReportingTempControlRequest = require("./pdu/ReportingTempControlRequest");
const PduReportingTempControlResponse = require("./pdu/ReportingTempControlResponse");
const PduLocationReportingTemporaryControlRequest = require("./pdu/LocationReportingTemporaryControlRequest");
const PduLocationReportingTemporaryControlResponse = require("./pdu/LocationReportingTemporaryControlResponse");
const PduBacklogRequest = require("./pdu/BacklogRequest");
const PduBacklogResponse = require("./pdu/BacklogResponse");

const ElementScaffold = require("./elements/scaffold");
const ElementLatitude = require("./elements/Latitude");
const ElementLongitude = require("./elements/Longitude");
const ElementDirectionOfTravel = require("./elements/DirectionOfTravel");
const ElementHorizontalVelocity = require("./elements/HorizontalVelocity");
const ElementLocationReportingEnableFlags = require("./elements/LocationReportingEnableFlags");
const ElementMinimumReportingInterval = require("./elements/MinimumReportingInterval");
const ElementPduType = require("./elements/PduType");
const ElementPduTypeExtension = require("./elements/PduTypeExtension");
const ElementPositionError = require("./elements/PositionError");
const ElementReasonForSending = require("./elements/ReasonForSending");
const ElementReportType = require("./elements/ReportType");
const ElementResultCode = require("./elements/ResultCode");
const ElementTemporaryControlValidity = require("./elements/TemporaryControlValidity");
const ElementLocationReportingTemporaryControl = require("./elements/LocationReportingTemporaryControl");
const ElementTimeElapsed = require("./elements/TimeElapsed");
const ElementTypeOfAdditionalData = require("./elements/TypeOfAdditionalData");

const ElementAngle = require("./elements/location-data/Angle");
const ElementConfidenceLevel = require("./elements/location-data/ConfidenceLevel");
const ElementHalfOfMajorAxis = require("./elements/location-data/HalfOfMajorAxis");
const ElementHalfOfMinorAxis = require("./elements/location-data/HalfOfMinorAxis");
const ElementHorizontalPositionUncertainty = require("./elements/location-data/HorizontalPositionUncertainty");
const ElementInnerRadius = require("./elements/location-data/InnerRadius");
const ElementLocationAltitude = require("./elements/location-data/LocationAltitude");
const ElementLocationAltitudeUncertainty = require("./elements/location-data/LocationAltitudeUncertainty");
const ElementLocationArc = require("./elements/location-data/LocationArc");
const ElementLocationCircle = require("./elements/location-data/LocationCircle");
const ElementLocationCircleWithAltitude = require("./elements/location-data/LocationCircleWithAltitude");
const ElementLocationCircleWithAltitudeAndUncertainty = require("./elements/location-data/LocationCircleWithAltitudeAndUncertainty");
const ElementLocationCircleWithAltitudeAndAltitudeUncertainty = require("./elements/location-data/LocationCircleWithAltitudeAndAltitudeUncertainty");
const ElementLocationEllipse = require("./elements/location-data/LocationEllipse");
const ElementLocationEllipseWithAltitude = require("./elements/location-data/LocationEllipseWithAltitude");
const ElementLocationEllipseWithAltitudeAndUncertainty = require("./elements/location-data/LocationEllipseWithAltitudeAndUncertainty");
const ElementLocationEllipseWithAltitudeAndAltitudeUncertainty = require("./elements/location-data/LocationEllipseWithAltitudeAndAltitudeUncertainty");
const ElementLocationPoint = require("./elements/location-data/LocationPoint");
const ElementLocationPointAndPositionError = require("./elements/location-data/LocationPointAndPositionError");
const ElementLocationPointWithAltitude = require("./elements/location-data/LocationPointWithAltitude");
const ElementLocationShape = require("./elements/location-data/LocationShape");
const ElementOuterRadius = require("./elements/location-data/OuterRadius");
const ElementStartAngle = require("./elements/location-data/StartAngle");
const ElementStopAngle = require("./elements/location-data/StopAngle");

const ElementTimeElapsedData = require("./elements/time-data/TimeElapsed");
const ElementTimeOfPosition = require("./elements/time-data/TimeOfPosition");
const ElementTimeType = require("./elements/time-data/TimeType");

const ElementHorizontalAndVerticalVelocity = require("./elements/velocity-data/HorizontalAndVerticalVelocity");
const ElementHorizontalAndVerticalVelocityWithDirectionOfTravelExtendedAndUncertainty = require("./elements/velocity-data/HorizontalAndVerticalVelocityWithDirectionOfTravelExtendedAndUncertainty");
const ElementHorizontalAndVerticalVelocityWithUncertainty = require("./elements/velocity-data/HorizontalAndVerticalVelocityWithUncertainty");
const ElementVelocityDataHorizontalVelocity = require("./elements/velocity-data/HorizontalVelocity");
const ElementHorizontalVelocityWithDirectionOfTravelExtended = require("./elements/velocity-data/HorizontalVelocityWithDirectionOfTravelExtended");
const ElementHorizontalVelocityWithDirectionOfTravelExtendedAndUncertainty = require("./elements/velocity-data/HorizontalVelocityWithDirectionOfTravelExtendedAndUncertainty");
const ElementHorizontalVelocityWithUncertainty = require("./elements/velocity-data/HorizontalVelocityWithUncertainty");
const ElementVelocityType = require("./elements/velocity-data/VelocityType");

const ElementType5DefaultEnableDisableLifetime = require("./elements/type-5/Type5DefaultEnableDisableLifetime");
const ElementType5ExtendedUserDefinedData = require("./elements/type-5/Type5ExtendedUserDefinedData");
const ElementType5DirectionOfTravelAndDirectionOfTravelAccuracy = require("./elements/type-5/Type5DirectionOfTravelAndDirectionOfTravelAccuracy");
const ElementType5ElementIdentifier = require("./elements/type-5/Type5ElementIdentifier");
const ElementType5ElementLength = require("./elements/type-5/Type5ElementLength");
const ElementType5HorizontalPositionAndHorizontalPositionAccuracy = require("./elements/type-5/Type5HorizontalPositionAndHorizontalPositionAccuracy");
const ElementType5HorizontalVelocityAndHorizontalVelocityAccuracy = require("./elements/type-5/Type5HorizontalVelocityAndHorizontalVelocityAccuracy");
const ElementType5LocationAltitudeAndLocationAltitudeAccuracy = require("./elements/type-5/Type5LocationAltitudeAndLocationAltitudeAccuracy");
const ElementType5LocationInformationDestination = require("./elements/type-5/Type5LocationInformationDestination");
const ElementType5LocationMessageReference = require("./elements/type-5/Type5LocationMessageReference");
const ElementType5MaximumInformationAge = require("./elements/type-5/Type5MaximumInformationAge");
const ElementType5MaximumResponseTime = require("./elements/type-5/Type5MaximumResponseTime");
const ElementType5RequestPriority = require("./elements/type-5/Type5RequestPriority");
const ElementType5ResultCode = require("./elements/type-5/Type5ResultCode");
const ElementType5SDSType1Value = require("./elements/type-5/Type5SDSType1Value");
const ElementType5StartTime = require("./elements/type-5/Type5StartTime");
const ElementType5StatusValue = require("./elements/type-5/Type5StatusValue");
const ElementType5StopTime = require("./elements/type-5/Type5StopTime");
const ElementType5TemporaryControlParameterDefinition = require("./elements/type-5/Type5TemporaryControlParameterDefinition");
const ElementType5TerminalOrLocationIdentification = require("./elements/type-5/Type5TerminalOrLocationIdentification");
const ElementType5TriggerDefinition = require("./elements/type-5/Type5TriggerDefinition");
const ElementType5TriggerRemoval = require("./elements/type-5/Type5TriggerRemoval");
const ElementType5VerticalVelocityAndVerticalVelocityAccuracy = require("./elements/type-5/Type5VerticalVelocityAndVerticalVelocityAccuracy");
const ElementType5BacklogInformationAvailable = require("./elements/type-5/Type5BacklogInformationAvailable");
const ElementType5BacklogContinuationState = require("./elements/type-5/Type5BacklogContinuationState");
const ElementType5ExtendedType5Element = require("./elements/type-5/Type5ExtendedType5Element");
const ElementType5Unknown = require("./elements/type-5/Type5Unknown");

const ElementAddressOrIdentificationType = require("./elements/type-5/address/AddressOrIdentificationType");
const ElementNoTerminalOrLocationIdentificationAvailable = require("./elements/type-5/address/NoTerminalOrLocationIdentificationAvailable");
const NoAddress = ElementNoTerminalOrLocationIdentificationAvailable;
const ElementSSI = require("./elements/type-5/address/Ssi");
const ElementEsn = require("./elements/type-5/address/Esn");
const ElementIpv4 = require("./elements/type-5/address/Ipv4");
const ElementIpv6 = require("./elements/type-5/address/Ipv6");
const ElementMniSsi = require("./elements/type-5/address/MniSsi");
const ElementMniSsiEsn = require("./elements/type-5/address/MniSsiEsn");
const ElementNameOfLocation = require("./elements/type-5/address/NameOfLocation");
const ElementNameServerType = require("./elements/type-5/address/NameServerType");
const ElementSsiEsn = require("./elements/type-5/address/SsiEsn");

const ElementTemporaryMinimumReportingDistance = require("./elements/type-5/TemporaryControl/TemporaryMinimumReportingDistance");

const ElementTriggerLocationCircle = require("./elements/type-5/triggers/LocationCircle");
const ElementTriggerLocationPoint = require("./elements/type-5/triggers/LocationPoint");
const ElementMaximumReportingDistance = require("./elements/type-5/triggers/MaximumReportingDistance");
const ElementMaximumReportingInterval = require("./elements/type-5/triggers/MaximumReportingInterval");
const ElementMinimumDetectionInterval = require("./elements/type-5/triggers/MinimumDetectionInterval");
const ElementTriggerSDSType1Value = require("./elements/type-5/triggers/SDSType1Value");
const ElementTriggerStatusValue = require("./elements/type-5/triggers/StatusValue");
const ElementTriggerType = require("./elements/type-5/triggers/TriggerType");
const ElementBacklogDenominatorRule = require("./elements/backlog-data/BacklogDenominatorRule");
const ElementBacklogInformationAvailable = require("./elements/backlog-data/BacklogInformationAvailable");
const ElementBacklogLocationReportsPresent = require("./elements/backlog-data/BacklogLocationReportsPresent");
const ElementBacklogLocationReportsRequested = require("./elements/backlog-data/BacklogLocationReportsRequested");
const ElementBacklogOrderOfProcessing = require("./elements/backlog-data/BacklogOrderOfProcessing");
const ElementBacklogPduType = require("./elements/backlog-data/BacklogPduType");
const ElementBacklogRetrievalAction = require("./elements/backlog-data/BacklogRetrievalAction");
const ElementBacklogRetrievalRules = require("./elements/backlog-data/BacklogRetrievalRules");
const ElementBacklogTriggerSetSelection = require("./elements/backlog-data/BacklogTriggerSetSelection");

const { parseType5Elements } = require("./type5parser");
const { hexToBinaryString, binaryToHex, binaryToBigInt, secondsToString, convertToDataElements, metersToString } = require("./utils");

// ETSI-aligned aliases while keeping backward compatibility.
const ElementHalfMajorAxis = ElementHalfOfMajorAxis;
const ElementHalfMinorAxis = ElementHalfOfMinorAxis;
const ElementMinimumReportingminimumReportingInterval = ElementMinimumReportingInterval;
const ElementLocationAltitudealtitudeUncertainty = ElementLocationAltitudeUncertainty;
const ElementHorizontalVelocityData = ElementVelocityDataHorizontalVelocity;
const ElementSsi = ElementSSI;

const elements = {
    ElementScaffold,
    ElementLatitude,
    ElementLongitude,
    ElementDirectionOfTravel,
    ElementHorizontalVelocity,
    ElementLocationReportingEnableFlags,
    ElementMinimumReportingInterval,
    ElementMinimumReportingminimumReportingInterval,
    ElementPduType,
    ElementPduTypeExtension,
    ElementPositionError,
    ElementReasonForSending,
    ElementReportType,
    ElementResultCode,
    ElementTemporaryControlValidity,
    ElementLocationReportingTemporaryControl,
    ElementTimeElapsed,
    ElementTypeOfAdditionalData,
    ElementAngle,
    ElementConfidenceLevel,
    ElementHalfOfMajorAxis,
    ElementHalfOfMinorAxis,
    ElementHalfMajorAxis,
    ElementHalfMinorAxis,
    ElementHorizontalPositionUncertainty,
    ElementInnerRadius,
    ElementLocationAltitude,
    ElementLocationAltitudeUncertainty,
    ElementLocationAltitudealtitudeUncertainty,
    ElementLocationArc,
    ElementLocationCircle,
    ElementLocationCircleWithAltitude,
    ElementLocationCircleWithAltitudeAndAltitudeUncertainty,
    ElementLocationCircleWithAltitudeAndUncertainty,
    ElementLocationEllipse,
    ElementLocationEllipseWithAltitude,
    ElementLocationEllipseWithAltitudeAndAltitudeUncertainty,
    ElementLocationEllipseWithAltitudeAndUncertainty,
    ElementLocationPoint,
    ElementLocationPointAndPositionError,
    ElementLocationPointWithAltitude,
    ElementLocationShape,
    ElementOuterRadius,
    ElementStartAngle,
    ElementStopAngle,
    ElementTimeElapsedData,
    ElementTimeOfPosition,
    ElementTimeType,
    ElementHorizontalAndVerticalVelocity,
    ElementHorizontalAndVerticalVelocityWithDirectionOfTravelExtendedAndUncertainty,
    ElementHorizontalAndVerticalVelocityWithUncertainty,
    ElementVelocityDataHorizontalVelocity,
    ElementHorizontalVelocityData,
    ElementHorizontalVelocityWithDirectionOfTravelExtended,
    ElementHorizontalVelocityWithDirectionOfTravelExtendedAndUncertainty,
    ElementHorizontalVelocityWithUncertainty,
    ElementVelocityType,
    ElementType5DefaultEnableDisableLifetime,
    ElementType5ExtendedUserDefinedData,
    ElementType5DirectionOfTravelAndDirectionOfTravelAccuracy,
    ElementType5ElementIdentifier,
    ElementType5ElementLength,
    ElementType5HorizontalPositionAndHorizontalPositionAccuracy,
    ElementType5HorizontalVelocityAndHorizontalVelocityAccuracy,
    ElementType5LocationAltitudeAndLocationAltitudeAccuracy,
    ElementType5LocationInformationDestination,
    ElementType5LocationMessageReference,
    ElementType5MaximumInformationAge,
    ElementType5MaximumResponseTime,
    ElementType5RequestPriority,
    ElementType5ResultCode,
    ElementType5SDSType1Value,
    ElementType5StartTime,
    ElementType5StatusValue,
    ElementType5StopTime,
    ElementType5TemporaryControlParameterDefinition,
    ElementType5TerminalOrLocationIdentification,
    ElementType5TriggerDefinition,
    ElementType5TriggerRemoval,
    ElementType5VerticalVelocityAndVerticalVelocityAccuracy,
    ElementType5BacklogInformationAvailable,
    ElementType5BacklogContinuationState,
    ElementType5ExtendedType5Element,
    ElementType5Unknown,
    ElementAddressOrIdentificationType,
    NoAddress,
    ElementNoTerminalOrLocationIdentificationAvailable,
    ElementSSI,
    ElementSsi,
    ElementEsn,
    ElementIpv4,
    ElementIpv6,
    ElementMniSsi,
    ElementMniSsiEsn,
    ElementNameOfLocation,
    ElementNameServerType,
    ElementSsiEsn,
    ElementTemporaryMinimumReportingDistance,
    ElementTriggerLocationCircle,
    ElementTriggerLocationPoint,
    ElementMaximumReportingDistance,
    ElementMaximumReportingInterval,
    ElementMinimumDetectionInterval,
    ElementTriggerSDSType1Value,
    ElementTriggerStatusValue,
    ElementTriggerType,
    ElementBacklogDenominatorRule,
    ElementBacklogInformationAvailable,
    ElementBacklogLocationReportsPresent,
    ElementBacklogLocationReportsRequested,
    ElementBacklogOrderOfProcessing,
    ElementBacklogPduType,
    ElementBacklogRetrievalAction,
    ElementBacklogRetrievalRules,
    ElementBacklogTriggerSetSelection,
};

const internalElementKeys = new Set(["length", "type", "value", "binary", "elementLength"]);

function simplifyValue(value, parentKey = null) {
    if (value === null || value === undefined) {
        return value;
    }

    if (Array.isArray(value)) {
        return value
            .map(item => simplifyValue(item))
            .filter(item => item !== undefined);
    }

    if (typeof value !== "object") {
        return value;
    }

    if (value instanceof Date) {
        return value.toISOString();
    }

    const output = {};
    const keys = Object.keys(value);
    const normalizedKeys = new Set(keys.map(key => key.toLowerCase()));

    for (const key of keys) {
        if (internalElementKeys.has(key)) {
            continue;
        }

        if (key.endsWith("Value")) {
            const baseKey = key.slice(0, -5);
            if (normalizedKeys.has(baseKey.toLowerCase())) {
                continue;
            }
        }

        const simplified = simplifyValue(value[key], key);
        if (simplified !== undefined) {
            output[key] = simplified;
        }
    }

    if (parentKey && Object.prototype.hasOwnProperty.call(output, parentKey) && Object.keys(output).length === 1) {
        return output[parentKey];
    }

    return output;
}

function convertType5ElementsToObject(type5Elements) {
    const type5 = {};

    for (let i = 0; i < type5Elements.length; i++) {
        const element = type5Elements[i];
        if (!element || typeof element !== "object") {
            continue;
        }

        const elementIdentifier = typeof element.elementIdentifier === "string"
            ? element.elementIdentifier
            : `ELEMENT-${i + 1}`;

        const payload = { ...element };
        delete payload.elementIdentifier;

        const payloadKeys = Object.keys(payload);
        let value = true;
        if (payloadKeys.length === 1) {
            value = payload[payloadKeys[0]];
        } else if (payloadKeys.length > 1) {
            value = payload;
        }

        if (type5[elementIdentifier] === undefined) {
            type5[elementIdentifier] = value;
        } else if (Array.isArray(type5[elementIdentifier])) {
            type5[elementIdentifier].push(value);
        } else {
            type5[elementIdentifier] = [type5[elementIdentifier], value];
        }
    }

    return type5;
}

function shortenPduObject(pdu) {
    const simplified = simplifyValue(pdu);

    if (!simplified || typeof simplified !== "object" || Array.isArray(simplified)) {
        return simplified;
    }

    if (Array.isArray(simplified.type5Elements)) {
        const type5 = convertType5ElementsToObject(simplified.type5Elements);
        delete simplified.type5Elements;

        if (Object.keys(type5).length > 0) {
            simplified.type5 = type5;
        }
    }

    return simplified;
}

function normalizeHexData(data) {
    if (typeof data !== "string") {
        throw new Error("PDU data must be a hexadecimal string.");
    }

    const normalized = data.replace(/\s+/g, "").toUpperCase();
    if (normalized.length === 0 || !/^[0-9A-F]+$/.test(normalized)) {
        throw new Error("Invalid PDU data: expected hexadecimal input.");
    }

    return normalized;
}

function parsePduFromData(data) {
    const normalizedData = normalizeHexData(data);
    const binaryString = hexToBinaryString(normalizedData);

    if (binaryString.length < 2) {
        throw new Error("Invalid PDU data: not enough bits for PDU type.");
    }

    const { pduType } = ElementPduType.fromValue(binaryString.slice(0, 2));

    if (pduType === "SHORT-LOCATION-REPORT") {
        return PduShortLocationReport.fromData(normalizedData);
    }

    if (pduType !== "LOCATION-PROTOCOL-PDU-WITH-EXTENSION") {
        throw new Error(`Unsupported PDU type: ${pduType}`);
    }

    if (binaryString.length < 7) {
        throw new Error("Invalid PDU data: not enough bits for extended PDU header.");
    }

    const { pduTypeExtension } = ElementPduTypeExtension.fromValue(binaryString.slice(2, 6));

    const parseByRequestResponse = (RequestPdu, ResponsePdu) => {
        const requestResponse = binaryString.slice(6, 7);
        if (requestResponse === "0") return RequestPdu.fromData(normalizedData);
        if (requestResponse === "1") return ResponsePdu.fromData(normalizedData);
        throw new Error(`Invalid request/response flag: ${requestResponse}`);
    };

    switch (pduTypeExtension) {
    case "IMMEDIATE-LOCATION-REPORT-REQUEST":
        return PduImmediateLocationReportRequest.fromData(normalizedData);
    case "LONG-LOCATION-REPORT":
        return PduLongLocationReport.fromData(normalizedData);
    case "LOCATION-REPORT-ACKNOWLEDGEMENT":
        return PduLocationReportAcknowledgement.fromData(normalizedData);
    case "BASIC-LOCATION-PARAMETERS-REQUEST-RESPONSE":
        return parseByRequestResponse(PduBasicLocationParametersRequest, PduBasicLocationParametersResponse);
    case "ADD-MODIFY-TRIGGER-REQUEST-RESPONSE":
        return parseByRequestResponse(PduAddModifyTriggerRequest, PduAddModifyTriggerResponse);
    case "REMOVE-TRIGGER-REQUEST-RESPONSE":
        return parseByRequestResponse(PduRemoveTriggerRequest, PduRemoveTriggerResponse);
    case "REPORT-TRIGGER-REQUEST-RESPONSE":
        return parseByRequestResponse(PduReportTriggersRequest, PduReportTriggersResponse);
    case "REPORT-BASIC-LOCATION-PARAMETERS-REQUEST-RESPONSE":
        return parseByRequestResponse(PduReportBasicLocationParametersRequest, PduReportBasicLocationParametersResponse);
    case "LOCATION-REPORTING-ENABLE-DISABLE-REQUEST-RESPONSE":
        return parseByRequestResponse(PduLocationReportingEnableDisableRequest, PduLocationReportingEnableDisableResponse);
    case "LOCATION-REPORTING-TEMPORARY-CONTROL-REQUEST-RESPONSE":
        return parseByRequestResponse(PduLocationReportingTemporaryControlRequest, PduLocationReportingTemporaryControlResponse);
    case "BACKLOG-REQUEST-RESPONSE":
        return parseByRequestResponse(PduBacklogRequest, PduBacklogResponse);
    default:
        throw new Error(`Unsupported PDU type extension: ${pduTypeExtension}`);
    }
}

module.exports = {
    PduShortLocationReport,
    PduLongLocationReport,
    PduLocationReportAcknowledgement,
    PduBasicLocationParametersRequest,
    PduBasicLocationParametersResponse,
    PduImmediateLocationReportRequest,
    PduAddModifyTriggerRequest,
    PduAddModifyTriggerResponse,
    PduRemoveTriggerRequest,
    PduRemoveTriggerResponse,
    PduReportTriggersRequest,
    PduReportTriggersResponse,
    PduReportTriggerRequest,
    PduReportTriggerResponse,
    PduReportBasicLocationParametersRequest,
    PduReportBasicLocationParametersResponse,
    PduLocationReportingEnableDisableRequest,
    PduLocationReportingEnableDisableResponse,
    PduReportingTempControlRequest,
    PduReportingTempControlResponse,
    PduLocationReportingTemporaryControlRequest,
    PduLocationReportingTemporaryControlResponse,
    PduBacklogRequest,
    PduBacklogResponse,
    PduAddModifyTriggersRequest: PduAddModifyTriggerRequest,
    PduAddModifyTriggersResponse: PduAddModifyTriggerResponse,

    ElementScaffold,
    ElementLatitude,
    ElementLongitude,
    ElementDirectionOfTravel,
    ElementHorizontalVelocity,
    ElementLocationReportingEnableFlags,
    ElementMinimumReportingInterval,
    ElementMinimumReportingminimumReportingInterval,
    ElementPduType,
    ElementPduTypeExtension,
    ElementPositionError,
    ElementReasonForSending,
    ElementReportType,
    ElementResultCode,
    ElementTemporaryControlValidity,
    ElementLocationReportingTemporaryControl,
    ElementTimeElapsed,
    ElementTypeOfAdditionalData,

    ElementAngle,
    ElementConfidenceLevel,
    ElementHalfOfMajorAxis,
    ElementHalfOfMinorAxis,
    ElementHalfMajorAxis,
    ElementHalfMinorAxis,
    ElementHorizontalPositionUncertainty,
    ElementInnerRadius,
    ElementLocationAltitude,
    ElementLocationAltitudeUncertainty,
    ElementLocationAltitudealtitudeUncertainty,
    ElementLocationArc,
    ElementLocationCircle,
    ElementLocationCircleWithAltitude,
    ElementLocationCircleWithAltitudeAndAltitudeUncertainty,
    ElementLocationCircleWithAltitudeAndUncertainty,
    ElementLocationEllipse,
    ElementLocationEllipseWithAltitude,
    ElementLocationEllipseWithAltitudeAndAltitudeUncertainty,
    ElementLocationEllipseWithAltitudeAndUncertainty,
    ElementLocationPoint,
    ElementLocationPointAndPositionError,
    ElementLocationPointWithAltitude,
    ElementLocationShape,
    ElementOuterRadius,
    ElementStartAngle,
    ElementStopAngle,

    ElementTimeElapsedData,
    ElementTimeOfPosition,
    ElementTimeType,

    ElementHorizontalAndVerticalVelocity,
    ElementHorizontalAndVerticalVelocityWithDirectionOfTravelExtendedAndUncertainty,
    ElementHorizontalAndVerticalVelocityWithUncertainty,
    ElementVelocityDataHorizontalVelocity,
    ElementHorizontalVelocityData,
    ElementHorizontalVelocityWithDirectionOfTravelExtended,
    ElementHorizontalVelocityWithDirectionOfTravelExtendedAndUncertainty,
    ElementHorizontalVelocityWithUncertainty,
    ElementVelocityType,

    ElementType5DefaultEnableDisableLifetime,
    ElementType5ExtendedUserDefinedData,
    ElementType5DirectionOfTravelAndDirectionOfTravelAccuracy,
    ElementType5ElementIdentifier,
    ElementType5ElementLength,
    ElementType5HorizontalPositionAndHorizontalPositionAccuracy,
    ElementType5HorizontalVelocityAndHorizontalVelocityAccuracy,
    ElementType5LocationAltitudeAndLocationAltitudeAccuracy,
    ElementType5LocationInformationDestination,
    ElementType5LocationMessageReference,
    ElementType5MaximumInformationAge,
    ElementType5MaximumResponseTime,
    ElementType5RequestPriority,
    ElementType5ResultCode,
    ElementType5SDSType1Value,
    ElementType5StartTime,
    ElementType5StatusValue,
    ElementType5StopTime,
    ElementType5TemporaryControlParameterDefinition,
    ElementType5TerminalOrLocationIdentification,
    ElementType5TriggerDefinition,
    ElementType5TriggerRemoval,
    ElementType5VerticalVelocityAndVerticalVelocityAccuracy,
    ElementType5BacklogInformationAvailable,
    ElementType5BacklogContinuationState,
    ElementType5ExtendedType5Element,
    ElementType5Unknown,

    ElementAddressOrIdentificationType,
    NoAddress,
    ElementNoTerminalOrLocationIdentificationAvailable,
    ElementSSI,
    ElementSsi,
    ElementEsn,
    ElementIpv4,
    ElementIpv6,
    ElementMniSsi,
    ElementMniSsiEsn,
    ElementNameOfLocation,
    ElementNameServerType,
    ElementSsiEsn,

    ElementTemporaryMinimumReportingDistance,

    ElementTriggerLocationCircle,
    ElementTriggerLocationPoint,
    ElementMaximumReportingDistance,
    ElementMaximumReportingInterval,
    ElementMinimumDetectionInterval,
    ElementTriggerSDSType1Value,
    ElementTriggerStatusValue,
    ElementTriggerType,
    ElementBacklogDenominatorRule,
    ElementBacklogInformationAvailable,
    ElementBacklogLocationReportsPresent,
    ElementBacklogLocationReportsRequested,
    ElementBacklogOrderOfProcessing,
    ElementBacklogPduType,
    ElementBacklogRetrievalAction,
    ElementBacklogRetrievalRules,
    ElementBacklogTriggerSetSelection,

    parseType5Elements,
    hexToBinaryString,
    binaryToHex,
    binaryToBigInt,
    secondsToString,
    convertToDataElements,
    shortenPduObject,
    parsePduFromData,
    metersToString,
    elements,
};
