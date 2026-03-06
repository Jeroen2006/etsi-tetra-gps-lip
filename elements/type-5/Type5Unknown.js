const ElementScaffold = require('../scaffold');
const ElementType5ElementIdentifier = require('./Type5ElementIdentifier');
const ElementType5ElementLength = require('./Type5ElementLength');
const { binaryToBigInt } = require('../../utils');

class ElementType5Unknown extends ElementScaffold {
    constructor(elementIdentifier, payloadBits) {
        super(5, 0);
        this.elementIdentifier = new ElementType5ElementIdentifier(elementIdentifier);
        this.elementLength = new ElementType5ElementLength(payloadBits.length);
        this.payloadBits = payloadBits;

        const bitString = this.elementIdentifier.toBinary() + this.elementLength.toBinary() + payloadBits;
        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromIdentifierAndValue(elementIdentifier, payloadBits) {
        return new ElementType5Unknown(elementIdentifier, payloadBits);
    }
}

module.exports = ElementType5Unknown;
