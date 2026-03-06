const ElementPduType = require("../elements/PduType");
const ElementPduTypeExtension = require("../elements/PduTypeExtension");
const ElementBacklogPduType = require("../elements/backlog-data/BacklogPduType");
const ElementBacklogOrderOfProcessing = require("../elements/backlog-data/BacklogOrderOfProcessing");
const ElementBacklogRetrievalAction = require("../elements/backlog-data/BacklogRetrievalAction");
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

class PduBacklogRequest {
    constructor({
        backlogPduType = "BACKLOG-RETRIEVAL-REQUEST-RESPONSE",
        acknowledgementRequest = false,
        backlogOrderOfProcessing = "OLDEST-LOCATION-REPORT-FIRST",
        backlogRetrievalAction = "RETRIEVE-BACKLOG-LOCATION-REPORTS",
        backlogRetrievalRules = null,
        type5Elements = [],
    } = {}) {
        this.pduType = new ElementPduType("LOCATION-PROTOCOL-PDU-WITH-EXTENSION");
        this.pduTypeExtension = new ElementPduTypeExtension("BACKLOG-REQUEST-RESPONSE");
        this.requestResponse = "0";
        this.backlogPduType = new ElementBacklogPduType(backlogPduType);

        this.type5Elements = type5Elements;
        this.acknowledgementRequestValue = acknowledgementRequest ? "1" : "0";
        this.backlogOrderOfProcessing = null;
        this.backlogRetrievalAction = null;
        this.backlogRetrievalRules = null;

        if (backlogPduType === "BACKLOG-ADD-MODIFY-TRIGGERS-REQUEST-RESPONSE") {
            return;
        }

        if (backlogPduType === "BACKLOG-RETRIEVAL-REQUEST-RESPONSE") {
            this.backlogOrderOfProcessing = new ElementBacklogOrderOfProcessing(backlogOrderOfProcessing);
            this.backlogRetrievalAction = new ElementBacklogRetrievalAction(backlogRetrievalAction);
            if (backlogRetrievalRules) {
                this.backlogRetrievalRules = backlogRetrievalRules instanceof ElementBacklogRetrievalRules
                    ? backlogRetrievalRules
                    : new ElementBacklogRetrievalRules(backlogRetrievalRules);
            }
            return;
        }

        if (backlogPduType === "BACKLOG-CONFIGURATION-REQUEST-RESPONSE") {
            this.backlogRetrievalAction = new ElementBacklogRetrievalAction(backlogRetrievalAction);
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
        if (requestResponseValue !== "0") {
            throw new Error(`Invalid request/response flag for request PDU: ${requestResponseValue}`);
        }

        const backlogPduTypeBits = binaryString.slice(7, 10);
        const { backlogPduType } = ElementBacklogPduType.fromValue(backlogPduTypeBits);

        let bitCounter = 10;
        let acknowledgementRequest = false;
        let backlogOrderOfProcessing = "OLDEST-LOCATION-REPORT-FIRST";
        let backlogRetrievalAction = "RETRIEVE-BACKLOG-LOCATION-REPORTS";
        let backlogRetrievalRules = null;
        let type5Elements = [];

        if (backlogPduType === "BACKLOG-ADD-MODIFY-TRIGGERS-REQUEST-RESPONSE") {
            acknowledgementRequest = binaryString.slice(bitCounter, bitCounter + 1) === "1";
            bitCounter += 1;
            type5Elements = parseType5Elements(binaryString.slice(bitCounter));
        } else if (backlogPduType === "BACKLOG-RETRIEVAL-REQUEST-RESPONSE") {
            const backlogOrderOfProcessingBits = binaryString.slice(bitCounter, bitCounter + 1);
            const parsedOrder = ElementBacklogOrderOfProcessing.fromValue(backlogOrderOfProcessingBits);
            backlogOrderOfProcessing = parsedOrder.backlogOrderOfProcessing;
            bitCounter += 1;

            const backlogRetrievalActionBits = binaryString.slice(bitCounter, bitCounter + 3);
            const parsedAction = ElementBacklogRetrievalAction.fromValue(backlogRetrievalActionBits);
            backlogRetrievalAction = parsedAction.backlogRetrievalAction;
            bitCounter += 3;

            const parsed = parseRetrievalRulesAndType5(binaryString.slice(bitCounter));
            backlogRetrievalRules = parsed.backlogRetrievalRules;
            type5Elements = parsed.type5Elements;
        } else if (backlogPduType === "BACKLOG-CONFIGURATION-REQUEST-RESPONSE") {
            const backlogRetrievalActionBits = binaryString.slice(bitCounter, bitCounter + 3);
            const parsedAction = ElementBacklogRetrievalAction.fromValue(backlogRetrievalActionBits);
            backlogRetrievalAction = parsedAction.backlogRetrievalAction;
            bitCounter += 3;

            const parsed = parseRetrievalRulesAndType5(binaryString.slice(bitCounter));
            backlogRetrievalRules = parsed.backlogRetrievalRules;
            type5Elements = parsed.type5Elements;
        } else {
            type5Elements = parseType5Elements(binaryString.slice(bitCounter));
        }

        return new PduBacklogRequest({
            backlogPduType,
            acknowledgementRequest,
            backlogOrderOfProcessing,
            backlogRetrievalAction,
            backlogRetrievalRules,
            type5Elements,
        });
    }

    toData() {
        let binaryString = this.pduType.toBinary()
            + this.pduTypeExtension.toBinary()
            + this.requestResponse
            + this.backlogPduType.toBinary();

        if (this.backlogPduType.backlogPduType === "BACKLOG-ADD-MODIFY-TRIGGERS-REQUEST-RESPONSE") {
            binaryString += this.acknowledgementRequestValue;
        } else if (this.backlogPduType.backlogPduType === "BACKLOG-RETRIEVAL-REQUEST-RESPONSE") {
            binaryString += this.backlogOrderOfProcessing.toBinary();
            binaryString += this.backlogRetrievalAction.toBinary();
            if (this.backlogRetrievalRules) binaryString += this.backlogRetrievalRules.toBinary();
        } else if (this.backlogPduType.backlogPduType === "BACKLOG-CONFIGURATION-REQUEST-RESPONSE") {
            binaryString += this.backlogRetrievalAction.toBinary();
            if (this.backlogRetrievalRules) binaryString += this.backlogRetrievalRules.toBinary();
        }

        binaryString += this.type5Elements.map(element => element.toBinary()).join("");
        return binaryToHex(binaryString);
    }
}

module.exports = PduBacklogRequest;
