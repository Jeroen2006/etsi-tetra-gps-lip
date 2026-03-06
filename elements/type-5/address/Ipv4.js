const ElementScaffold = require('../../scaffold');
const { binaryToBigInt } = require('../../../utils');

class ElementIpv4 extends ElementScaffold {
    constructor(ipv4Address) {
        super(1, 32);

        if (typeof ipv4Address !== 'string') {
            throw new Error('IPv4 address must be a string');
        }

        const octets = ipv4Address.split('.');
        if (octets.length !== 4) {
            throw new Error('Invalid IPv4 address');
        }

        const bytes = octets.map(octet => {
            if (!/^\d+$/.test(octet)) throw new Error('Invalid IPv4 address');
            const value = parseInt(octet, 10);
            if (value < 0 || value > 255) throw new Error('Invalid IPv4 address');
            return value;
        });

        const bitString = bytes.map(byte => byte.toString(2).padStart(8, '0')).join('');
        this.addressOrIdentificationType = 'IPV4';
        this.ipv4Address = bytes.join('.');
        this.value = binaryToBigInt(bitString);
    }

    static fromValue(value) {
        if (typeof value !== 'string' || value.length !== 32 || !/^[01]+$/.test(value)) {
            throw new Error('Invalid length for IPv4 address value');
        }

        const bytes = value.match(/.{1,8}/g).map(bits => parseInt(bits, 2));
        return new ElementIpv4(bytes.join('.'));
    }
}

module.exports = ElementIpv4;
