const ElementScaffold = require('../../scaffold');
const { binaryToBigInt } = require('../../../utils');

class ElementNameOfLocation extends ElementScaffold {
    constructor(nameOfLocation) {
        super(1, 0);

        if (typeof nameOfLocation !== 'string') {
            throw new Error('Name of location must be a string');
        }

        const bytes = Buffer.from(nameOfLocation, 'utf8');
        const bitString = Array.from(bytes).map(byte => byte.toString(2).padStart(8, '0')).join('');

        this.addressOrIdentificationType = 'NAME-FREE-FORMAT';
        this.nameOfLocation = nameOfLocation;
        this.value = bitString.length > 0 ? binaryToBigInt(bitString) : 0n;
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || value.length % 8 !== 0 || !/^[01]*$/.test(value)) {
            throw new Error('Invalid Name of location bits');
        }
        if (value.length === 0) {
            return new ElementNameOfLocation('');
        }

        const bytes = value.match(/.{1,8}/g).map(bits => parseInt(bits, 2));
        return new ElementNameOfLocation(Buffer.from(bytes).toString('utf8'));
    }
}

module.exports = ElementNameOfLocation;
