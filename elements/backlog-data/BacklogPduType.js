const ElementScaffold = require('../scaffold');

const def = {
    'BACKLOG-RETRIEVAL-REQUEST-RESPONSE': 0,
    'BACKLOG-ADD-MODIFY-TRIGGERS-REQUEST-RESPONSE': 1,
    'BACKLOG-REPORT-TRIGGERS-REQUEST-RESPONSE': 2,
    'BACKLOG-REMOVE-TRIGGERS-REQUEST-RESPONSE': 3,
    'BACKLOG-CONFIGURATION-REQUEST-RESPONSE': 4,
    'RESERVED-5': 5,
    'RESERVED-6': 6,
    'RESERVED-7': 7,
};

class ElementBacklogPduType extends ElementScaffold {
    constructor(backlogPduType) {
        super(1, 3);

        if (!(backlogPduType in def)) {
            throw new Error(`Invalid Backlog PDU Type: ${backlogPduType}`);
        }

        this.backlogPduType = backlogPduType;
        this.value = def[backlogPduType];
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        const key = Object.keys(def).find(k => def[k] === value);
        if (!key) throw new Error(`Invalid Backlog PDU Type value: ${value}`);
        return new ElementBacklogPduType(key);
    }

    static get def() {
        return def;
    }
}

module.exports = ElementBacklogPduType;
