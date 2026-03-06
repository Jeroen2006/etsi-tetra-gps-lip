const ElementScaffold = require('../scaffold');

const def = {
    'NO-LOCATION-REPORTS-PRESENT': 0,
    'LOCATION-REPORTS-PRESENT': 1,
};

class ElementBacklogLocationReportsPresent extends ElementScaffold {
    constructor(backlogLocationReportsPresent) {
        super(1, 1);

        if (typeof backlogLocationReportsPresent === 'boolean') {
            this.backlogLocationReportsPresent = backlogLocationReportsPresent ? 'LOCATION-REPORTS-PRESENT' : 'NO-LOCATION-REPORTS-PRESENT';
            this.value = backlogLocationReportsPresent ? 1 : 0;
            return;
        }

        if (!(backlogLocationReportsPresent in def)) {
            throw new Error(`Invalid Backlog Location Reports Present value: ${backlogLocationReportsPresent}`);
        }

        this.backlogLocationReportsPresent = backlogLocationReportsPresent;
        this.value = def[backlogLocationReportsPresent];
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        const key = Object.keys(def).find(k => def[k] === value);
        if (!key) throw new Error(`Invalid Backlog Location Reports Present value: ${value}`);
        return new ElementBacklogLocationReportsPresent(key);
    }

    static get def() {
        return def;
    }
}

module.exports = ElementBacklogLocationReportsPresent;
