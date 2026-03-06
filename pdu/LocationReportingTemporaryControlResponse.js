const ElementPduType = require("../elements/PduType");
const ElementPduTypeExtension = require("../elements/PduTypeExtension");
const ElementLocationReportingTemporaryControl = require("../elements/LocationReportingTemporaryControl");

const { hexToBinaryString, binaryToHex } = require("../utils");

class PduLocationReportingTemporaryControlResponse {
    constructor({
        locationReportingTemporaryControl = "RESUME-DEFAULT-LOCATION-REPORTING-CONTROL",
    } = {}) {
        this.pduType = new ElementPduType("LOCATION-PROTOCOL-PDU-WITH-EXTENSION");
        this.pduTypeExtension = new ElementPduTypeExtension("LOCATION-REPORTING-TEMPORARY-CONTROL-REQUEST-RESPONSE");
        this.requestResponse = "1";
        this.locationReportingTemporaryControl = new ElementLocationReportingTemporaryControl(locationReportingTemporaryControl);
    }

    static fromData(data) {
        const binaryString = hexToBinaryString(data);

        const pduTypeValue = binaryString.slice(0, 2);
        const { pduType } = ElementPduType.fromValue(pduTypeValue);
        if (pduType !== "LOCATION-PROTOCOL-PDU-WITH-EXTENSION") {
            throw new Error(`Invalid PDU Type: ${pduType}`);
        }

        const pduTypeExtensionValue = binaryString.slice(2, 6);
        const { pduTypeExtension } = ElementPduTypeExtension.fromValue(pduTypeExtensionValue);
        if (pduTypeExtension !== "LOCATION-REPORTING-TEMPORARY-CONTROL-REQUEST-RESPONSE") {
            throw new Error(`Invalid PDU Type Extension: ${pduTypeExtension}`);
        }

        const requestResponseValue = binaryString.slice(6, 7);
        if (requestResponseValue !== "1") {
            throw new Error(`Invalid request/response flag for response PDU: ${requestResponseValue}`);
        }

        const locationReportingTemporaryControlBits = binaryString.slice(7, 8);
        const { locationReportingTemporaryControl } = ElementLocationReportingTemporaryControl.fromValue(locationReportingTemporaryControlBits);

        return new PduLocationReportingTemporaryControlResponse({
            locationReportingTemporaryControl,
        });
    }

    toData() {
        const binaryString = this.pduType.toBinary()
            + this.pduTypeExtension.toBinary()
            + this.requestResponse
            + this.locationReportingTemporaryControl.toBinary();

        return binaryToHex(binaryString);
    }
}

module.exports = PduLocationReportingTemporaryControlResponse;
