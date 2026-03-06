const ElementScaffold = require('../scaffold');
const ElementType5ElementIdentifier = require('./Type5ElementIdentifier');
const ElementType5ElementLength = require('./Type5ElementLength');
const { binaryToBigInt } = require('../../utils');

class ElementType5ExtendedUserDefinedData extends ElementScaffold {
    constructor(userDefinedDataBits) {
        super(5, 0);

        if (typeof userDefinedDataBits !== 'string' || !/^[01]*$/.test(userDefinedDataBits)) {
            throw new Error('Invalid extended user defined data bits.');
        }

        this.elementIdentifier = new ElementType5ElementIdentifier('EXTENDED-USER-DEFINED-DATA');
        this.elementLength = new ElementType5ElementLength(userDefinedDataBits.length);
        this.userDefinedDataBits = userDefinedDataBits;

        const bitString = this.elementIdentifier.toBinary() + this.elementLength.toBinary() + userDefinedDataBits;
        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || !/^[01]*$/.test(value)) {
            throw new Error('Invalid value for extended user defined data.');
        }
        return new ElementType5ExtendedUserDefinedData(value);
    }
}

module.exports = ElementType5ExtendedUserDefinedData;
