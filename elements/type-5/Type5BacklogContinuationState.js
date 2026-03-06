const ElementScaffold = require('../scaffold');
const ElementType5ElementIdentifier = require('./Type5ElementIdentifier');
const ElementType5ElementLength = require('./Type5ElementLength');
const { binaryToBigInt } = require('../../utils');

const def = {
    'BACKLOG-CONTINUATION-NOT-EXPECTED': 0,
    'BACKLOG-CONTINUATION-EXPECTED': 1,
};

class ElementType5BacklogContinuationState extends ElementScaffold {
    constructor(backlogContinuationState) {
        super(5, 0);

        this.elementIdentifier = new ElementType5ElementIdentifier('BACKLOG-CONTINUATION-STATE');

        let payloadBits = '';
        if (typeof backlogContinuationState === 'boolean') {
            payloadBits = backlogContinuationState ? '1' : '0';
            this.backlogContinuationState = backlogContinuationState ? 'BACKLOG-CONTINUATION-EXPECTED' : 'BACKLOG-CONTINUATION-NOT-EXPECTED';
        } else if (typeof backlogContinuationState === 'string' && /^[01]+$/.test(backlogContinuationState)) {
            payloadBits = backlogContinuationState;
            if (payloadBits.length === 1) {
                this.backlogContinuationState = payloadBits === '1' ? 'BACKLOG-CONTINUATION-EXPECTED' : 'BACKLOG-CONTINUATION-NOT-EXPECTED';
            } else {
                this.backlogContinuationState = null;
            }
        } else if (typeof backlogContinuationState === 'string' && backlogContinuationState in def) {
            payloadBits = def[backlogContinuationState].toString(2);
            this.backlogContinuationState = backlogContinuationState;
        } else {
            throw new Error('Invalid backlog continuation state value');
        }

        this.elementLength = new ElementType5ElementLength(payloadBits.length);
        this.payloadBits = payloadBits;

        const bitString = this.elementIdentifier.toBinary() + this.elementLength.toBinary() + payloadBits;
        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || !/^[01]+$/.test(value)) {
            throw new Error('Invalid value for backlog continuation state');
        }
        return new ElementType5BacklogContinuationState(value);
    }

    static getDefinition() {
        return def;
    }
}

module.exports = ElementType5BacklogContinuationState;
