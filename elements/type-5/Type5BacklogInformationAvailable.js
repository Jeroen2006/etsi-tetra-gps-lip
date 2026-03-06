const ElementScaffold = require('../scaffold');
const ElementType5ElementIdentifier = require('./Type5ElementIdentifier');
const ElementType5ElementLength = require('./Type5ElementLength');
const { binaryToBigInt } = require('../../utils');

const def = {
    'NO-BACKLOG-INFORMATION-AVAILABLE': 0,
    'BACKLOG-INFORMATION-AVAILABLE': 1,
};

class ElementType5BacklogInformationAvailable extends ElementScaffold {
    constructor(backlogInformationAvailable) {
        super(5, 0);

        this.elementIdentifier = new ElementType5ElementIdentifier('BACKLOG-INFORMATION-AVAILABLE');

        let payloadBits = '';
        if (typeof backlogInformationAvailable === 'boolean') {
            payloadBits = backlogInformationAvailable ? '1' : '0';
            this.backlogInformationAvailable = backlogInformationAvailable ? 'BACKLOG-INFORMATION-AVAILABLE' : 'NO-BACKLOG-INFORMATION-AVAILABLE';
        } else if (typeof backlogInformationAvailable === 'string' && /^[01]+$/.test(backlogInformationAvailable)) {
            payloadBits = backlogInformationAvailable;
            if (payloadBits.length === 1) {
                this.backlogInformationAvailable = payloadBits === '1' ? 'BACKLOG-INFORMATION-AVAILABLE' : 'NO-BACKLOG-INFORMATION-AVAILABLE';
            } else {
                this.backlogInformationAvailable = null;
            }
        } else if (typeof backlogInformationAvailable === 'string' && backlogInformationAvailable in def) {
            payloadBits = def[backlogInformationAvailable].toString(2);
            this.backlogInformationAvailable = backlogInformationAvailable;
        } else {
            throw new Error('Invalid backlog information available value');
        }

        this.elementLength = new ElementType5ElementLength(payloadBits.length);
        this.payloadBits = payloadBits;

        const bitString = this.elementIdentifier.toBinary() + this.elementLength.toBinary() + payloadBits;
        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || !/^[01]+$/.test(value)) {
            throw new Error('Invalid value for backlog information available');
        }
        return new ElementType5BacklogInformationAvailable(value);
    }

    static getDefinition() {
        return def;
    }
}

module.exports = ElementType5BacklogInformationAvailable;
