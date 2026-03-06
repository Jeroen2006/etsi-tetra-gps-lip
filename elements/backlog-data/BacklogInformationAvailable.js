const ElementScaffold = require('../scaffold');

class ElementBacklogInformationAvailable extends ElementScaffold {
    constructor(backlogInformationAvailable) {
        super(1, 10);

        if (!Number.isInteger(backlogInformationAvailable) || backlogInformationAvailable < 0 || backlogInformationAvailable > 1023) {
            throw new Error('Backlog information available must be between 0 and 1023.');
        }

        this.backlogInformationAvailable = backlogInformationAvailable;
        this.value = backlogInformationAvailable;
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        return new ElementBacklogInformationAvailable(value);
    }
}

module.exports = ElementBacklogInformationAvailable;
