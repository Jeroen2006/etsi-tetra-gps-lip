const ElementScaffold = require('../scaffold');

class ElementBacklogDenominatorRule extends ElementScaffold {
    constructor(backlogDenominatorRule) {
        super(1, 7);

        if (!Number.isInteger(backlogDenominatorRule) || backlogDenominatorRule < 0 || backlogDenominatorRule > 127) {
            throw new Error('Backlog denominator rule must be between 0 and 127.');
        }

        this.backlogDenominatorRule = backlogDenominatorRule;
        this.value = backlogDenominatorRule;
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        return new ElementBacklogDenominatorRule(value);
    }
}

module.exports = ElementBacklogDenominatorRule;
