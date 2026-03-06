const ElementScaffold = require('../scaffold');
const ElementType5ElementIdentifier = require('./Type5ElementIdentifier');
const ElementType5ElementLength = require('./Type5ElementLength');
const { binaryToBigInt } = require('../../utils');

const defReturnValue = {
    'VERTICAL-VELOCITY-REQUIRED': 0,
    'VERTICAL-VELOCITY-AND-UNCERTAINTY-REQUIRED': 1,
};

const defRequestedRequired = {
    'NONE': 0,
    'REQUESTED': 1,
    'REQUIRED': 2,
    'REQUESTED-AND-REQUIRED': 3,
};

const defVerticalVelocityAccuracy = {
    '<1,5KM/U': 0,
    '<3KM/U': 1,
    '<6KM/U': 2,
    '<12KM/U': 3,
    '<24KM/U': 4,
    '<48KM/U': 5,
    '<96KM/U': 6,
    'BEST-EFFORT': 7,
};

class ElementType5VerticalVelocityAndVerticalVelocityAccuracy extends ElementScaffold {
    constructor({ returnValue, requestedRequired, verticalVelocityAccuracyRequested, verticalVelocityAccuracyRequired }) {
        super(5, 0);

        if (!Object.keys(defReturnValue).includes(returnValue)) throw new Error('Invalid returnValue');
        if (!Object.keys(defRequestedRequired).includes(requestedRequired)) throw new Error('Invalid requestedRequired');

        this.elementIdentifier = new ElementType5ElementIdentifier('VERTICAL-VELOCITY-AND-ACCURACY');
        this.returnValue = returnValue;
        this.requestedRequired = requestedRequired;
        this.returnValueValue = defReturnValue[returnValue];
        this.requestedRequiredValue = defRequestedRequired[requestedRequired];

        if (requestedRequired === 'REQUESTED' || requestedRequired === 'REQUESTED-AND-REQUIRED') {
            if (!Object.keys(defVerticalVelocityAccuracy).includes(verticalVelocityAccuracyRequested)) {
                throw new Error('Invalid verticalVelocityAccuracyRequested');
            }
            this.verticalVelocityAccuracyRequested = verticalVelocityAccuracyRequested;
            this.verticalVelocityAccuracyRequestedValue = defVerticalVelocityAccuracy[verticalVelocityAccuracyRequested];
        }

        if (requestedRequired === 'REQUIRED' || requestedRequired === 'REQUESTED-AND-REQUIRED') {
            if (!Object.keys(defVerticalVelocityAccuracy).includes(verticalVelocityAccuracyRequired)) {
                throw new Error('Invalid verticalVelocityAccuracyRequired');
            }
            this.verticalVelocityAccuracyRequired = verticalVelocityAccuracyRequired;
            this.verticalVelocityAccuracyRequiredValue = defVerticalVelocityAccuracy[verticalVelocityAccuracyRequired];
        }

        let contentBitstring = this.returnValueValue.toString(2).padStart(1, '0');
        contentBitstring += this.requestedRequiredValue.toString(2).padStart(2, '0');

        if (requestedRequired === 'REQUESTED' || requestedRequired === 'REQUESTED-AND-REQUIRED') {
            contentBitstring += this.verticalVelocityAccuracyRequestedValue.toString(2).padStart(3, '0');
        }
        if (requestedRequired === 'REQUIRED' || requestedRequired === 'REQUESTED-AND-REQUIRED') {
            contentBitstring += this.verticalVelocityAccuracyRequiredValue.toString(2).padStart(3, '0');
        }

        this.elementLength = new ElementType5ElementLength(contentBitstring.length);

        const bitString = this.elementIdentifier.toBinary() + this.elementLength.toBinary() + contentBitstring;
        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || !/^[01]+$/.test(value)) {
            throw new Error('Invalid value for vertical velocity element');
        }
        if (![3, 6, 9].includes(value.length)) {
            throw new Error(`Invalid length for vertical velocity element: ${value.length}`);
        }

        const returnValueValue = parseInt(value.slice(0, 1), 2);
        const requestedRequiredValue = parseInt(value.slice(1, 3), 2);
        const returnValue = Object.keys(defReturnValue).find(key => defReturnValue[key] === returnValueValue);
        const requestedRequired = Object.keys(defRequestedRequired).find(key => defRequestedRequired[key] === requestedRequiredValue);

        let verticalVelocityAccuracyRequested = null;
        let verticalVelocityAccuracyRequired = null;

        if (requestedRequired === 'REQUESTED') {
            const requestedValue = parseInt(value.slice(3, 6), 2);
            verticalVelocityAccuracyRequested = Object.keys(defVerticalVelocityAccuracy).find(key => defVerticalVelocityAccuracy[key] === requestedValue);
        } else if (requestedRequired === 'REQUIRED') {
            const requiredValue = parseInt(value.slice(3, 6), 2);
            verticalVelocityAccuracyRequired = Object.keys(defVerticalVelocityAccuracy).find(key => defVerticalVelocityAccuracy[key] === requiredValue);
        } else if (requestedRequired === 'REQUESTED-AND-REQUIRED') {
            const requestedValue = parseInt(value.slice(3, 6), 2);
            const requiredValue = parseInt(value.slice(6, 9), 2);
            verticalVelocityAccuracyRequested = Object.keys(defVerticalVelocityAccuracy).find(key => defVerticalVelocityAccuracy[key] === requestedValue);
            verticalVelocityAccuracyRequired = Object.keys(defVerticalVelocityAccuracy).find(key => defVerticalVelocityAccuracy[key] === requiredValue);
        }

        return new ElementType5VerticalVelocityAndVerticalVelocityAccuracy({
            returnValue,
            requestedRequired,
            verticalVelocityAccuracyRequested,
            verticalVelocityAccuracyRequired,
        });
    }

    static getDefinition() {
        return defVerticalVelocityAccuracy;
    }
}

module.exports = ElementType5VerticalVelocityAndVerticalVelocityAccuracy;
