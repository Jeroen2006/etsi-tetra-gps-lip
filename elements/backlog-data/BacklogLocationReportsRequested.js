const ElementScaffold = require('../scaffold');

class ElementBacklogLocationReportsRequested extends ElementScaffold {
    constructor(backlogLocationReportsRequested) {
        super(1, 10);

        if (!Number.isInteger(backlogLocationReportsRequested) || backlogLocationReportsRequested < 0 || backlogLocationReportsRequested > 1023) {
            throw new Error('Backlog location reports requested must be between 0 and 1023.');
        }

        this.backlogLocationReportsRequested = backlogLocationReportsRequested;
        this.value = backlogLocationReportsRequested;
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        return new ElementBacklogLocationReportsRequested(value);
    }
}

module.exports = ElementBacklogLocationReportsRequested;
