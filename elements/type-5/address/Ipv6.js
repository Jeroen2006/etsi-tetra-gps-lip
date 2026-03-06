const ElementScaffold = require('../../scaffold');
const { binaryToBigInt } = require('../../../utils');

function parseIpv4ToBytes(ipv4Address) {
    const octets = ipv4Address.split('.');
    if (octets.length !== 4) throw new Error('Invalid embedded IPv4 address in IPv6');
    return octets.map(octet => {
        if (!/^\d+$/.test(octet)) throw new Error('Invalid embedded IPv4 address in IPv6');
        const value = parseInt(octet, 10);
        if (value < 0 || value > 255) throw new Error('Invalid embedded IPv4 address in IPv6');
        return value;
    });
}

function parseIpv6ToHextets(ipv6Address) {
    if (typeof ipv6Address !== 'string' || ipv6Address.length === 0) {
        throw new Error('IPv6 address must be a non-empty string');
    }

    const hasDoubleColon = ipv6Address.includes('::');
    const parts = ipv6Address.split('::');
    if (parts.length > 2) throw new Error('Invalid IPv6 address');

    const leftRaw = parts[0] ? parts[0].split(':').filter(Boolean) : [];
    const rightRaw = hasDoubleColon && parts[1] ? parts[1].split(':').filter(Boolean) : [];
    const left = [];
    const right = [];

    function pushToken(token, target) {
        if (token.includes('.')) {
            const bytes = parseIpv4ToBytes(token);
            target.push(((bytes[0] << 8) | bytes[1]).toString(16));
            target.push(((bytes[2] << 8) | bytes[3]).toString(16));
            return;
        }

        if (!/^[0-9a-fA-F]{1,4}$/.test(token)) throw new Error('Invalid IPv6 address');
        target.push(token.toLowerCase());
    }

    leftRaw.forEach(token => pushToken(token, left));
    rightRaw.forEach(token => pushToken(token, right));

    let hextets;
    if (hasDoubleColon) {
        const missing = 8 - (left.length + right.length);
        if (missing < 0) throw new Error('Invalid IPv6 address');
        hextets = [...left, ...Array(missing).fill('0'), ...right];
    } else {
        hextets = [...left];
        if (hextets.length !== 8) throw new Error('Invalid IPv6 address');
    }

    if (hextets.length !== 8) throw new Error('Invalid IPv6 address');
    return hextets.map(hextet => parseInt(hextet, 16));
}

class ElementIpv6 extends ElementScaffold {
    constructor(ipv6Address) {
        super(1, 128);

        const hextets = parseIpv6ToHextets(ipv6Address);
        const bitString = hextets.map(value => value.toString(2).padStart(16, '0')).join('');

        this.addressOrIdentificationType = 'IPV6';
        this.ipv6Address = hextets.map(value => value.toString(16).padStart(4, '0')).join(':');
        this.value = binaryToBigInt(bitString);
    }

    static fromValue(value) {
        if (typeof value !== 'string' || value.length !== 128 || !/^[01]+$/.test(value)) {
            throw new Error('Invalid length for IPv6 address value');
        }

        const hextets = value.match(/.{1,16}/g).map(bits => parseInt(bits, 2).toString(16).padStart(4, '0'));
        return new ElementIpv6(hextets.join(':'));
    }
}

module.exports = ElementIpv6;
