const ElementPduType = require("../elements/PduType");
const ElementPduTypeExtension = require("../elements/PduTypeExtension");
const ElementResultCode = require("../elements/ResultCode");
const ElementLocationReportingEnableFlags = require("../elements/LocationReportingEnableFlags");

const ElementBacklogPduType = require("../elements/backlog-data/BacklogPduType");
const ElementBacklogLocationReportsPresent = require("../elements/backlog-data/BacklogLocationReportsPresent");
const ElementBacklogInformationAvailable = require("../elements/backlog-data/BacklogInformationAvailable");
const ElementBacklogRetrievalRules = require("../elements/backlog-data/BacklogRetrievalRules");

const { hexToBinaryString, binaryToHex } = require("../utils");
const { parseType5Elements } = require("../type5parser");

function parseRetrievalRulesAndType5(bits) {
    if (!bits || bits.length === 0 || bits.split('').every(bit => bit === '0')) {
        return { backlogRetrievalRules: null, type5Elements: [] };
    }

    try {
        const type5Elements = parseType5Elements(bits);
        const encodedType5Bits = type5Elements.map(element => element.toBinary()).join("");
        const trailing = bits.slice(encodedType5Bits.length);
        if (bits.startsWith(encodedType5Bits) && (trailing.length === 0 || trailing.split('').every(bit => bit === '0'))) {
            return { backlogRetrievalRules: null, type5Elements };
        }
    } catch (error) {
    }

    const { element, bitsConsumed } = ElementBacklogRetrievalRules.parseFromBits(bits);
    const type5Elements = parseType5Elements(bits.slice(bitsConsumed));
    return { backlogRetrievalRules: element, type5Elements };
}

class PduBacklogResponse {
    constructor({
        backlogPduType = "BACKLOG-RETRIEVAL-REQUEST-RESPONSE",
        resultCode = "Success",
        globalEnable = false,
        backlogRecording = false,
        backlogLocationReportsPresent = "NO-LOCATION-REPORTS-PRESENT",
        backlogInformationAvailable = 0,
        backlogRetrievalRules = null,
        type5Elements = [],
    } = {}) {
        this.pduType = new ElementPduType("LOCATION-PROTOCOL-PDU-WITH-EXTENSION");
        this.pduTypeExtension = new ElementPduTypeExtension("BACKLOG-REQUEST-RESPONSE");
        this.requestResponse = "1";
        this.backlogPduType = new ElementBacklogPduType(backlogPduType);
        this.resultCode = new ElementResultCode(resultCode);
        this.type5Elements = type5Elements;

        this.locationReportingEnableFlags = null;
        this.backlogLocationReportsPresent = null;
        this.backlogInformationAvailable = null;
        this.backlogRetrievalRules = null;

        if (backlogPduType === "BACKLOG-ADD-MODIFY-TRIGGERS-REQUEST-RESPONSE" || backlogPduType === "BACKLOG-REPORT-TRIGGERS-REQUEST-RESPONSE") {
            this.locationReportingEnableFlags = new ElementLocationReportingEnableFlags({ globalEnable, backlogRecording });
            return;
        }

        if (backlogPduType === "BACKLOG-RETRIEVAL-REQUEST-RESPONSE" || backlogPduType === "BACKLOG-CONFIGURATION-REQUEST-RESPONSE") {
            this.backlogLocationReportsPresent = backlogLocationReportsPresent instanceof ElementBacklogLocationReportsPresent
                ? backlogLocationReportsPresent
                : new ElementBacklogLocationReportsPresent(backlogLocationReportsPresent);
            this.backlogInformationAvailable = backlogInformationAvailable instanceof ElementBacklogInformationAvailable
                ? backlogInformationAvailable
                : new ElementBacklogInformationAvailable(backlogInformationAvailable);
            if (backlogRetrievalRules) {
                this.backlogRetrievalRules = backlogRetrievalRules instanceof ElementBacklogRetrievalRules
                    ? backlogRetrievalRules
                    : new ElementBacklogRetrievalRules(backlogRetrievalRules);
            }
        }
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
        if (pduTypeExtension !== "BACKLOG-REQUEST-RESPONSE") {
            throw new Error(`Invalid PDU Type Extension: ${pduTypeExtension}`);
        }

        const requestResponseValue = binaryString.slice(6, 7);
        if (requestResponseValue !== "1") {
            throw new Error(`Invalid request/response flag for response PDU: ${requestResponseValue}`);
        }

        const backlogPduTypeBits = binaryString.slice(7, 10);
        const { backlogPduType } = ElementBacklogPduType.fromValue(backlogPduTypeBits);

        let bitCounter = 10;
        let resultCode = "Success";
        let globalEnable = false;
        let backlogRecording = false;
        let backlogLocationReportsPresent = "NO-LOCATION-REPORTS-PRESENT";
        let backlogInformationAvailable = 0;
        let backlogRetrievalRules = null;
        let type5Elements = [];

        const resultCodeBits = binaryString.slice(bitCounter, bitCounter + 8);
        const parsedResultCode = ElementResultCode.fromValue(resultCodeBits);
        resultCode = parsedResultCode.resultCode;
        bitCounter += 8;

        if (backlogPduType === "BACKLOG-ADD-MODIFY-TRIGGERS-REQUEST-RESPONSE" || backlogPduType === "BACKLOG-REPORT-TRIGGERS-REQUEST-RESPONSE") {
            const flagsBits = binaryString.slice(bitCounter, bitCounter + 8);
            const parsedFlags = ElementLocationReportingEnableFlags.fromValue(flagsBits);
            globalEnable = parsedFlags.globalEnable;
            backlogRecording = parsedFlags.backlogRecording;
            bitCounter += 8;
            type5Elements = parseType5Elements(binaryString.slice(bitCounter));
        } else if (backlogPduType === "BACKLOG-RETRIEVAL-REQUEST-RESPONSE" || backlogPduType === "BACKLOG-CONFIGURATION-REQUEST-RESPONSE") {
            const reportsPresentBits = binaryString.slice(bitCounter, bitCounter + 1);
            const parsedReportsPresent = ElementBacklogLocationReportsPresent.fromValue(reportsPresentBits);
            backlogLocationReportsPresent = parsedReportsPresent.backlogLocationReportsPresent;
            bitCounter += 1;

            const infoAvailableBits = binaryString.slice(bitCounter, bitCounter + 10);
            const parsedInfoAvailable = ElementBacklogInformationAvailable.fromValue(infoAvailableBits);
            backlogInformationAvailable = parsedInfoAvailable.backlogInformationAvailable;
            bitCounter += 10;

            const parsed = parseRetrievalRulesAndType5(binaryString.slice(bitCounter));
            backlogRetrievalRules = parsed.backlogRetrievalRules;
            type5Elements = parsed.type5Elements;
        } else {
            type5Elements = parseType5Elements(binaryString.slice(bitCounter));
        }

        return new PduBacklogResponse({
            backlogPduType,
            resultCode,
            globalEnable,
            backlogRecording,
            backlogLocationReportsPresent,
            backlogInformationAvailable,
            backlogRetrievalRules,
            type5Elements,
        });
    }

    toData() {
        let binaryString = this.pduType.toBinary()
            + this.pduTypeExtension.toBinary()
            + this.requestResponse
            + this.backlogPduType.toBinary()
            + this.resultCode.toBinary();

        if (this.backlogPduType.backlogPduType === "BACKLOG-ADD-MODIFY-TRIGGERS-REQUEST-RESPONSE"
            || this.backlogPduType.backlogPduType === "BACKLOG-REPORT-TRIGGERS-REQUEST-RESPONSE") {
            binaryString += this.locationReportingEnableFlags.toBinary();
        } else if (this.backlogPduType.backlogPduType === "BACKLOG-RETRIEVAL-REQUEST-RESPONSE"
            || this.backlogPduType.backlogPduType === "BACKLOG-CONFIGURATION-REQUEST-RESPONSE") {
            binaryString += this.backlogLocationReportsPresent.toBinary();
            binaryString += this.backlogInformationAvailable.toBinary();
            if (this.backlogRetrievalRules) binaryString += this.backlogRetrievalRules.toBinary();
        }

        binaryString += this.type5Elements.map(element => element.toBinary()).join("");
        return binaryToHex(binaryString);
    }
}

module.exports = PduBacklogResponse;
