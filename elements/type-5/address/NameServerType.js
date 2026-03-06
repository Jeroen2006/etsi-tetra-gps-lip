const ElementScaffold = require('../../scaffold');
const { binaryToBigInt } = require('../../../utils');

class ElementNameServerType extends ElementScaffold {
    constructor(nameServerType) {
        super(1, 0);

        if (typeof nameServerType !== 'string') {
            throw new Error('Name server type must be a string');
        }

        const bytes = Buffer.from(nameServerType, 'utf8');
        const bitString = Array.from(bytes).map(byte => byte.toString(2).padStart(8, '0')).join('');

        this.addressOrIdentificationType = 'NAME-SERVER-TYPE-NAME';
        this.nameServerType = nameServerType;
        this.value = bitString.length > 0 ? binaryToBigInt(bitString) : 0n;
        this.length = bitString.length;
    }

    static fromValue(value) {
        if (typeof value !== 'string' || value.length % 8 !== 0 || !/^[01]*$/.test(value)) {
            throw new Error('Invalid Name server type bits');
        }
        if (value.length === 0) {
            return new ElementNameServerType('');
        }

        const bytes = value.match(/.{1,8}/g).map(bits => parseInt(bits, 2));
        return new ElementNameServerType(Buffer.from(bytes).toString('utf8'));
    }
}

module.exports = ElementNameServerType;
