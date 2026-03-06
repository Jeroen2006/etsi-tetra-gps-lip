const ElementScaffold = require('../scaffold');

const def = {
    'SELECT-DEFAULT-TRIGGER-SET': 0,
    'SELECT-BACKLOG-TRIGGER-SET': 1,
};

class ElementBacklogTriggerSetSelection extends ElementScaffold {
    constructor(backlogTriggerSetSelection) {
        super(1, 1);

        if (typeof backlogTriggerSetSelection === 'boolean') {
            this.backlogTriggerSetSelection = backlogTriggerSetSelection ? 'SELECT-BACKLOG-TRIGGER-SET' : 'SELECT-DEFAULT-TRIGGER-SET';
            this.value = backlogTriggerSetSelection ? 1 : 0;
            return;
        }

        if (!(backlogTriggerSetSelection in def)) {
            throw new Error(`Invalid Backlog Trigger Set Selection value: ${backlogTriggerSetSelection}`);
        }

        this.backlogTriggerSetSelection = backlogTriggerSetSelection;
        this.value = def[backlogTriggerSetSelection];
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        const key = Object.keys(def).find(k => def[k] === value);
        if (!key) throw new Error(`Invalid Backlog Trigger Set Selection value: ${value}`);
        return new ElementBacklogTriggerSetSelection(key);
    }

    static get def() {
        return def;
    }
}

module.exports = ElementBacklogTriggerSetSelection;
