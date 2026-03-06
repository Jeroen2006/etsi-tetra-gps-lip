const ElementType5ElementIdentifier = require('./elements/type-5/Type5ElementIdentifier');
const ElementType5ElementLength = require('./elements/type-5/Type5ElementLength');

const ElementType5MaximumInformationAge = require('./elements/type-5/Type5MaximumInformationAge');
const ElementType5MaximumResponseTime = require('./elements/type-5/Type5MaximumResponseTime');
const ElementType5ResultCode = require('./elements/type-5/Type5ResultCode');
const ElementType5DefaultEnableDisableLifetime = require('./elements/type-5/Type5DefaultEnableDisableLifetime');
const ElementType5RequestPriority = require('./elements/type-5/Type5RequestPriority');
const ElementType5StartTime = require('./elements/type-5/Type5StartTime');
const ElementType5StopTime = require('./elements/type-5/Type5StopTime');
const ElementType5StatusValue = require('./elements/type-5/Type5StatusValue');
const ElementType5TerminalOrLocationIdentification = require('./elements/type-5/Type5TerminalOrLocationIdentification');
const ElementType5LocationInformationDestination = require('./elements/type-5/Type5LocationInformationDestination');
const ElementType5LocationMessageReference = require('./elements/type-5/Type5LocationMessageReference');
const ElementType5SDSType1Value = require('./elements/type-5/Type5SDSType1Value');
const ElementType5TriggerDefinition = require('./elements/type-5/Type5TriggerDefinition');
const ElementType5TriggerRemoval = require('./elements/type-5/Type5TriggerRemoval');
const ElementType5DirectionOfTravelAndDirectionOfTravelAccuracy = require('./elements/type-5/Type5DirectionOfTravelAndDirectionOfTravelAccuracy');
const ElementType5LocationAltitudeAndLocationAltitudeAccuracy = require('./elements/type-5/Type5LocationAltitudeAndLocationAltitudeAccuracy');
const ElementType5HorizontalVelocityAndHorizontalVelocityAccuracy = require('./elements/type-5/Type5HorizontalVelocityAndHorizontalVelocityAccuracy');
const ElementType5HorizontalPositionAndHorizontalPositionAccuracy = require('./elements/type-5/Type5HorizontalPositionAndHorizontalPositionAccuracy');
const ElementType5TemporaryControlParameterDefinition = require('./elements/type-5/Type5TemporaryControlParameterDefinition');
const ElementType5ExtendedUserDefinedData = require('./elements/type-5/Type5ExtendedUserDefinedData');
const ElementType5VerticalVelocityAndVerticalVelocityAccuracy = require('./elements/type-5/Type5VerticalVelocityAndVerticalVelocityAccuracy');
const ElementType5BacklogInformationAvailable = require('./elements/type-5/Type5BacklogInformationAvailable');
const ElementType5BacklogContinuationState = require('./elements/type-5/Type5BacklogContinuationState');
const ElementType5ExtendedType5Element = require('./elements/type-5/Type5ExtendedType5Element');
const ElementType5Unknown = require('./elements/type-5/Type5Unknown');

function parseType5Elements(data){
    const elements = [];

    //if data is all zeros (length can variate), return empty array

    while(data.length > 0){
        const bits = data.split("");
        const allZeros = bits.every(bit => bit === "0");
        if (allZeros) return elements;

        const elementIdentifierBits = data.slice(0, 5);
        const { elementIdentifier } = ElementType5ElementIdentifier.fromValue(elementIdentifierBits);

        const elementLengthBits = data.slice(5, 18);
        const { elementLength } = ElementType5ElementLength.fromValue(elementLengthBits);

        var elementBits;
        if (elementLength > 63) elementBits = data.slice(18, 18 + elementLength);
        if (elementLength <= 63) elementBits = data.slice(11, 11 + elementLength);

        if(elementBits.length < elementLength) {
            throw new Error(`Element length mismatch: expected ${elementLength}, got ${elementBits.length}`);
        }

        var element;
        switch(elementIdentifier) {
            case "MAXIMUM-INFORMATION-AGE":
                element = ElementType5MaximumInformationAge.fromValue(elementBits);
                break;
            case "MAXIMUM-RESPONSE-TIME":
                element = ElementType5MaximumResponseTime.fromValue(elementBits);
                break;
            case "RESULT-CODE":
                element = ElementType5ResultCode.fromValue(elementBits);
                break;
            case "DEFAULT-ENABLE-DISABLE-LIFETIME":
                element = ElementType5DefaultEnableDisableLifetime.fromValue(elementBits);
                break;
            case "REQUEST-PRIORITY":
                element = ElementType5RequestPriority.fromValue(elementBits);
                break;
            case "START-TIME":
                element = ElementType5StartTime.fromValue(elementBits);
                break;
            case "STOP-TIME":
                element = ElementType5StopTime.fromValue(elementBits);
                break;
            case "STATUS-VALUE":
                element = ElementType5StatusValue.fromValue(elementBits);
                break;
            case "TERMINAL-OR-LOCATION-IDENTIFICATION":
                element = ElementType5TerminalOrLocationIdentification.fromValue(elementBits);
                break;
            case "LOCATION-INFORMATION-DESTINATION":
                element = ElementType5LocationInformationDestination.fromValue(elementBits);
                break;
            case "LOCATION-MESSAGE-REFERENCE":
                element = ElementType5LocationMessageReference.fromValue(elementBits);
                break;
            case "SDS-TYPE-1-VALUE":
                element = ElementType5SDSType1Value.fromValue(elementBits);
                break;
            case "TRIGGER-DEFINITION":
                element = ElementType5TriggerDefinition.fromValue(elementBits);
                break;  
            case "TRIGGER-REMOVAL":
                element = ElementType5TriggerRemoval.fromValue(elementBits);
                break;
            case "DIRECTION-OF-TRAVEL-AND-DIRECTION-OF-TRAVEL-ACCURACY":
            case "DIRECTION-OF-TRAVEL-AND-ACCURACY":
                element = ElementType5DirectionOfTravelAndDirectionOfTravelAccuracy.fromValue(elementBits);
                break;
            case "EXTENDED-USER-DEFINED-DATA":
                element = ElementType5ExtendedUserDefinedData.fromValue(elementBits);
                break;
            case "LOCATION-ALTITUDE-AND-ACCURACY":
                element = ElementType5LocationAltitudeAndLocationAltitudeAccuracy.fromValue(elementBits);
                break;
            case "HORIZONTAL-VELOCITY-AND-ACCURACY":
                element = ElementType5HorizontalVelocityAndHorizontalVelocityAccuracy.fromValue(elementBits);
                break;
            case "HORIZONTAL-POSITION-AND-ACCURACY":
                element = ElementType5HorizontalPositionAndHorizontalPositionAccuracy.fromValue(elementBits);
                break;
            case "VERTICAL-VELOCITY-AND-ACCURACY":
                element = ElementType5VerticalVelocityAndVerticalVelocityAccuracy.fromValue(elementBits);
                break;
            case "TEMPORARY-CONTROL-PARAMETER-DEFINITION":
                element = ElementType5TemporaryControlParameterDefinition.fromValue(elementBits);
                break;
            case "BACKLOG-INFORMATION-AVAILABLE":
                element = ElementType5BacklogInformationAvailable.fromValue(elementBits);
                break;
            case "BACKLOG-CONTINUATION-STATE":
                element = ElementType5BacklogContinuationState.fromValue(elementBits);
                break;
            case "EXTENDED-TYPE-5-ELEMENT":
                element = ElementType5ExtendedType5Element.fromValue(elementBits);
                break;
            default:
                element = ElementType5Unknown.fromIdentifierAndValue(elementIdentifier, elementBits);
                break;
        }

        var elementLengthBitsLength = 6
        if (elementLength > 63) elementLengthBitsLength = 13;

        data = data.slice(5 + elementLengthBitsLength + elementLength);
        if(element) {
            elements.push(element);
        }
    }

    return elements;
}

module.exports = {
    parseType5Elements
}
