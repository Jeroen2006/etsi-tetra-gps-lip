const ElementScaffold = require('../scaffold');

const def = {
    'RETRIEVE-BACKLOG-LOCATION-REPORTS': 0,
    'DELETE-BACKLOG-LOCATION-REPORTS': 1,
    'RETRIEVE-AND-DELETE-BACKLOG-LOCATION-REPORTS': 2,
    'RESERVED-3': 3,
    'RESERVED-4': 4,
    'RESERVED-5': 5,
    'RESERVED-6': 6,
    'RESERVED-7': 7,
};

class ElementBacklogRetrievalAction extends ElementScaffold {
    constructor(backlogRetrievalAction) {
        super(1, 3);

        if (!(backlogRetrievalAction in def)) {
            throw new Error(`Invalid Backlog Retrieval Action: ${backlogRetrievalAction}`);
        }

        this.backlogRetrievalAction = backlogRetrievalAction;
        this.value = def[backlogRetrievalAction];
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        const key = Object.keys(def).find(k => def[k] === value);
        if (!key) throw new Error(`Invalid Backlog Retrieval Action value: ${value}`);
        return new ElementBacklogRetrievalAction(key);
    }

    static get def() {
        return def;
    }
}

module.exports = ElementBacklogRetrievalAction;
