const ElementScaffold = require('../scaffold');
const { binaryToBigInt } = require('../../utils');
const ElementBacklogLocationReportsRequested = require('./BacklogLocationReportsRequested');
const ElementBacklogDenominatorRule = require('./BacklogDenominatorRule');

class ElementBacklogRetrievalRules extends ElementScaffold {
    constructor({ backlogLocationReportsRequested = null, backlogDenominatorRule = null } = {}) {
        super(1, 0);

        if (typeof backlogLocationReportsRequested === 'number') {
            backlogLocationReportsRequested = new ElementBacklogLocationReportsRequested(backlogLocationReportsRequested);
        }
        if (typeof backlogDenominatorRule === 'number') {
            backlogDenominatorRule = new ElementBacklogDenominatorRule(backlogDenominatorRule);
        }

        if (backlogLocationReportsRequested && !(backlogLocationReportsRequested instanceof ElementBacklogLocationReportsRequested)) {
            throw new Error('Invalid Backlog Location Reports Requested element.');
        }
        if (backlogDenominatorRule && !(backlogDenominatorRule instanceof ElementBacklogDenominatorRule)) {
            throw new Error('Invalid Backlog Denominator Rule element.');
        }

        this.backlogLocationReportsRequested = backlogLocationReportsRequested || null;
        this.backlogDenominatorRule = backlogDenominatorRule || null;
        this.backlogLocationReportsRequestedPresent = this.backlogLocationReportsRequested ? '1' : '0';
        this.backlogDenominatorRulePresent = this.backlogDenominatorRule ? '1' : '0';

        let bitString = this.backlogLocationReportsRequestedPresent + this.backlogDenominatorRulePresent;
        if (this.backlogLocationReportsRequested) bitString += this.backlogLocationReportsRequested.toBinary();
        if (this.backlogDenominatorRule) bitString += this.backlogDenominatorRule.toBinary();

        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || value.length < 2 || !/^[01]+$/.test(value)) {
            throw new Error('Invalid Backlog Retrieval Rules value.');
        }

        let index = 0;
        const backlogLocationReportsRequestedPresent = value[index] === '1'; index += 1;
        const backlogDenominatorRulePresent = value[index] === '1'; index += 1;

        let backlogLocationReportsRequested = null;
        let backlogDenominatorRule = null;

        if (backlogLocationReportsRequestedPresent) {
            const bits = value.slice(index, index + 10);
            if (bits.length < 10) throw new Error('Invalid Backlog Retrieval Rules length for Backlog Location Reports Requested.');
            backlogLocationReportsRequested = ElementBacklogLocationReportsRequested.fromValue(bits);
            index += 10;
        }

        if (backlogDenominatorRulePresent) {
            const bits = value.slice(index, index + 7);
            if (bits.length < 7) throw new Error('Invalid Backlog Retrieval Rules length for Backlog Denominator Rule.');
            backlogDenominatorRule = ElementBacklogDenominatorRule.fromValue(bits);
            index += 7;
        }

        if (value.slice(index).length > 0 && !value.slice(index).split('').every(bit => bit === '0')) {
            throw new Error('Invalid trailing bits in Backlog Retrieval Rules.');
        }

        return new ElementBacklogRetrievalRules({ backlogLocationReportsRequested, backlogDenominatorRule });
    }

    static parseFromBits(value) {
        if (typeof value !== 'string' || value.length < 2 || !/^[01]+$/.test(value)) {
            throw new Error('Invalid Backlog Retrieval Rules value.');
        }

        const backlogLocationReportsRequestedPresent = value[0] === '1';
        const backlogDenominatorRulePresent = value[1] === '1';
        const expectedLength = 2 + (backlogLocationReportsRequestedPresent ? 10 : 0) + (backlogDenominatorRulePresent ? 7 : 0);
        if (value.length < expectedLength) {
            throw new Error('Backlog Retrieval Rules value is shorter than expected.');
        }

        const rulesBits = value.slice(0, expectedLength);
        return {
            element: ElementBacklogRetrievalRules.fromValue(rulesBits),
            bitsConsumed: expectedLength,
        };
    }
}

module.exports = ElementBacklogRetrievalRules;
