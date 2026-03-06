const ElementScaffold = require('./scaffold');

const def = {
    'RESUME-DEFAULT-LOCATION-REPORTING-CONTROL': 0,
    'CONTINUE-TEMPORARY-LOCATION-REPORTING-CONTROL': 1,
};

class ElementLocationReportingTemporaryControl extends ElementScaffold {
    constructor(locationReportingTemporaryControl) {
        super(1, 1);

        if (typeof locationReportingTemporaryControl === 'boolean') {
            this.locationReportingTemporaryControl = locationReportingTemporaryControl
                ? 'CONTINUE-TEMPORARY-LOCATION-REPORTING-CONTROL'
                : 'RESUME-DEFAULT-LOCATION-REPORTING-CONTROL';
            this.value = locationReportingTemporaryControl ? 1 : 0;
            return;
        }

        if (!(locationReportingTemporaryControl in def)) {
            throw new Error(`Invalid Location Reporting Temporary Control: ${locationReportingTemporaryControl}`);
        }

        this.locationReportingTemporaryControl = locationReportingTemporaryControl;
        this.value = def[locationReportingTemporaryControl];
    }

    static fromValue(value) {
        if (typeof value === 'string') value = parseInt(value, 2);
        if (!Object.values(def).includes(value)) {
            throw new Error(`Invalid Location Reporting Temporary Control value: ${value}`);
        }
        const key = Object.keys(def).find(k => def[k] === value);
        return new ElementLocationReportingTemporaryControl(key);
    }

    static get def() {
        return def;
    }
}

module.exports = ElementLocationReportingTemporaryControl;
