const ElementScaffold = require('../scaffold');

const def = {
    'OLDEST-LOCATION-REPORT-FIRST': 0,
    'MOST-RECENT-LOCATION-REPORT-FIRST': 1,
};

class ElementBacklogOrderOfProcessing extends ElementScaffold {
    constructor(backlogOrderOfProcessing) {
        super(1, 1);

        if (typeof backlogOrderOfProcessing === 'boolean') {
            this.backlogOrderOfProcessing = backlogOrderOfProcessing ? 'MOST-RECENT-LOCATION-REPORT-FIRST' : 'OLDEST-LOCATION-REPORT-FIRST';
            this.value = backlogOrderOfProcessing ? 1 : 0;
            return;
        }

        if (!(backlogOrderOfProcessing in def)) {
            throw new Error(`Invalid Backlog Order of Processing: ${backlogOrderOfProcessing}`);
        }

        this.backlogOrderOfProcessing = backlogOrderOfProcessing;
        this.value = def[backlogOrderOfProcessing];
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        const key = Object.keys(def).find(k => def[k] === value);
        if (!key) throw new Error(`Invalid Backlog Order of Processing value: ${value}`);
        return new ElementBacklogOrderOfProcessing(key);
    }

    static get def() {
        return def;
    }
}

module.exports = ElementBacklogOrderOfProcessing;
