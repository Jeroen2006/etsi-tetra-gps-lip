const ElementScaffold = require('./scaffold');

const def = {
    "LESS-THAN-5-SECONDS": 0,
    "LESS-THAN-5-MINUTES": 1,
    "LESS-THAN-30-MINUTES": 2,
    "TIME-ELAPSED-UNKNOWN-OR-NOT-APPLICABLE": 3,
}

const aliases = {
    "<5s": "LESS-THAN-5-SECONDS",
    "<5m": "LESS-THAN-5-MINUTES",
    "<30m": "LESS-THAN-30-MINUTES",
    "UNKNOWN-OR-NOT-APPLICABLE": "TIME-ELAPSED-UNKNOWN-OR-NOT-APPLICABLE",
};

class ElementTimeElapsed extends ElementScaffold {
    constructor(timeElapsed){
        super(1, 2);

        const canonicalTimeElapsed = aliases[timeElapsed] || timeElapsed;

        if (canonicalTimeElapsed in def){
            this.timeElapsed = canonicalTimeElapsed;
            this.value = def[canonicalTimeElapsed];
        } else {
            throw new Error(`Invalid Time Elapsed: ${timeElapsed}`);
        }
    }

    static fromValue(value){
        if (typeof value === 'string')  value = parseInt(value, 2);
        
        for (const [key, val] of Object.entries(def)) {
            if (val === value) {
                return new ElementTimeElapsed(key);
            }
        }
        throw new Error(`Invalid Time Elapsed Value: ${value}`);
    }

    static isValid(value) {
        return Object.values(def).includes(value);
    }

    static get def() {
        return def;
    }
}

module.exports = ElementTimeElapsed
