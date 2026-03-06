const ElementScaffold = require('../scaffold');
const ElementType5ElementIdentifier = require('./Type5ElementIdentifier');
const ElementType5ElementLength = require('./Type5ElementLength');

const ElementAddressOrIdentificationType = require('./address/AddressOrIdentificationType');
const NoTerminalOrLocationIdentificationAvailable = require('./address/NoTerminalOrLocationIdentificationAvailable');
const SSI = require('./address/Ssi');
const MniSsi = require('./address/MniSsi');
const Esn = require('./address/Esn');
const MniSsiEsn = require('./address/MniSsiEsn');
const SsiEsn = require('./address/SsiEsn');
const Ipv4 = require('./address/Ipv4');
const Ipv6 = require('./address/Ipv6');
const NameServerType = require('./address/NameServerType');
const NameOfLocation = require('./address/NameOfLocation');

const { binaryToBigInt } = require('../../utils');

class ElementType5TerminalOrLocationIdentification extends ElementScaffold {
    constructor(terminalOrLocationIdentification) {
        super(1, 4); 

        if (!(terminalOrLocationIdentification instanceof SSI ||
            terminalOrLocationIdentification instanceof MniSsi ||
            terminalOrLocationIdentification instanceof NoTerminalOrLocationIdentificationAvailable ||
            terminalOrLocationIdentification instanceof Esn ||
            terminalOrLocationIdentification instanceof MniSsiEsn ||
            terminalOrLocationIdentification instanceof SsiEsn ||
            terminalOrLocationIdentification instanceof Ipv4 ||
            terminalOrLocationIdentification instanceof Ipv6 ||
            terminalOrLocationIdentification instanceof NameServerType ||
            terminalOrLocationIdentification instanceof NameOfLocation)) {
            throw new Error('Invalid terminal or location identification value. Must be an instance of SSI, MniSsi, Esn, MniSsiEsn, SsiEsn, Ipv4, Ipv6, NameServerType, NameOfLocation or NoTerminalOrLocationIdentificationAvailable');
        }

        this.elementIdentifier = new ElementType5ElementIdentifier("TERMINAL-OR-LOCATION-IDENTIFICATION");
        this.terminalOrLocationIdentification = terminalOrLocationIdentification;
        this.addressOrIdentificationType = new ElementAddressOrIdentificationType(terminalOrLocationIdentification.addressOrIdentificationType);

        const elementIdentifierBits = this.elementIdentifier.toBinary();
        let terminalOrLocationIdentificationBits = this.addressOrIdentificationType.toBinary() + terminalOrLocationIdentification.toBinary();
        if (terminalOrLocationIdentificationBits.length > 63 && terminalOrLocationIdentificationBits.length % 8 !== 0) {
            const fillBits = 8 - (terminalOrLocationIdentificationBits.length % 8);
            terminalOrLocationIdentificationBits += "1".repeat(fillBits);
        }

        this.elementLength = new ElementType5ElementLength(terminalOrLocationIdentificationBits.length);
        const elementLengthBits = this.elementLength.toBinary();

        var bitString = elementIdentifierBits + elementLengthBits + terminalOrLocationIdentificationBits;
        this.value = binaryToBigInt(bitString);
        this.length = bitString.length;
    }

    static fromValue(value) {
        const addressOrIdentificationTypeBits = value.slice(0, 4);
        const { addressOrIdentificationType } = ElementAddressOrIdentificationType.fromValue(addressOrIdentificationTypeBits);

        const supportedAddressOrIdentificationTypes = [
            "SSI",
            "MNI-SSI",
            "SSI-MNI",
            "IPV4",
            "IPV6",
            "EXTERNAL-SUBSCRIBER-NUMBER",
            "SSI-EXTERNAL-SUBSCRIBER-NUMBER",
            "MNI-SSI-EXTERNAL-SUBSCRIBER-NUMBER",
            "SSI-MNI-EXTERNAL-SUBSCRIBER-NUMBER",
            "NAME-SERVER-TYPE-NAME",
            "NAME-FREE-FORMAT",
            "NO-TERMINAL-OR-LOCATION-IDENTIFICATION-AVAILABLE",
        ];
        if(!supportedAddressOrIdentificationTypes.includes(addressOrIdentificationType)) {
            throw new Error('Invalid/unsupported address or identification type value.');
        }

        var terminalOrLocationIdentification;
        let bits = value.slice(4);

        const parseFixedLength = (fixedLength, parser) => {
            const semanticBits = bits.slice(0, fixedLength);
            const fillBits = bits.slice(fixedLength);
            if (semanticBits.length < fixedLength) throw new Error('Insufficient bits for fixed-length address value.');
            if (fillBits.length > 0 && !fillBits.split('').every(bit => bit === '1')) {
                throw new Error('Invalid fill bits in terminal or location identification.');
            }
            return parser(semanticBits);
        };

        const parseWithOptionalFillNibble = (parser) => {
            try {
                return parser(bits);
            } catch (error) {
                if (bits.length >= 4 && bits.endsWith("1111")) {
                    return parser(bits.slice(0, -4));
                }
                throw error;
            }
        };

        const parseNameWithFillNibble = (parser) => {
            if (bits.length % 8 === 4 && bits.endsWith("1111")) {
                bits = bits.slice(0, -4);
            }
            return parser(bits);
        };

        if(addressOrIdentificationType === "SSI") terminalOrLocationIdentification = parseFixedLength(24, SSI.fromValue);
        else if(addressOrIdentificationType === "MNI-SSI" || addressOrIdentificationType === "SSI-MNI") terminalOrLocationIdentification = parseFixedLength(48, MniSsi.fromValue);
        else if(addressOrIdentificationType === "IPV4") terminalOrLocationIdentification = parseFixedLength(32, Ipv4.fromValue);
        else if(addressOrIdentificationType === "IPV6") terminalOrLocationIdentification = parseFixedLength(128, Ipv6.fromValue);
        else if(addressOrIdentificationType === "EXTERNAL-SUBSCRIBER-NUMBER") terminalOrLocationIdentification = parseWithOptionalFillNibble(Esn.fromValue);
        else if(addressOrIdentificationType === "SSI-EXTERNAL-SUBSCRIBER-NUMBER") terminalOrLocationIdentification = parseWithOptionalFillNibble(SsiEsn.fromValue);
        else if(addressOrIdentificationType === "MNI-SSI-EXTERNAL-SUBSCRIBER-NUMBER" || addressOrIdentificationType === "SSI-MNI-EXTERNAL-SUBSCRIBER-NUMBER") terminalOrLocationIdentification = parseWithOptionalFillNibble(MniSsiEsn.fromValue);
        else if(addressOrIdentificationType === "NAME-SERVER-TYPE-NAME") terminalOrLocationIdentification = parseNameWithFillNibble(NameServerType.fromValue);
        else if(addressOrIdentificationType === "NAME-FREE-FORMAT") terminalOrLocationIdentification = parseNameWithFillNibble(NameOfLocation.fromValue);
        else if(addressOrIdentificationType === "NO-TERMINAL-OR-LOCATION-IDENTIFICATION-AVAILABLE") terminalOrLocationIdentification = NoTerminalOrLocationIdentificationAvailable.fromValue();

        return new ElementType5TerminalOrLocationIdentification(terminalOrLocationIdentification);
    }
}

module.exports = ElementType5TerminalOrLocationIdentification;
