const ElementScaffold = require('../scaffold');
const ElementType5ElementIdentifier = require('./Type5ElementIdentifier');
const ElementType5ElementLength = require('./Type5ElementLength');
const { binaryToBigInt } = require('../../utils');

class ElementType5ExtendedType5Element extends ElementScaffold {
    constructor(extendedType5PayloadBits) {
        super(5, 0);

        if (typeof extendedType5PayloadBits !== 'string' || !/^[01]*$/.test(extendedType5PayloadBits)) {
            throw new Error('Invalid extended Type 5 payload bits.');
        }

        this.elementIdentifier = new ElementType5ElementIdentifier('EXTENDED-TYPE-5-ELEMENT');
        this.elementLength = new ElementType5ElementLength(extendedType5PayloadBits.length);
        this.extendedType5PayloadBits = extendedType5PayloadBits;

        const bitString = this.elementIdentifier.toBinary() + this.elementLength.toBinary() + extendedType5PayloadBits;
        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || !/^[01]*$/.test(value)) {
            throw new Error('Invalid value for extended Type 5 element.');
        }
        return new ElementType5ExtendedType5Element(value);
    }
}

module.exports = ElementType5ExtendedType5Element;
