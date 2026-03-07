[![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

# etsi-tetra-gps-lip

JavaScript implementation of ETSI TETRA Location Information Protocol (LIP) encoding and decoding.

The library focuses on:
- Building LIP PDUs from objects and serializing them to hex (`toData()`).
- Parsing LIP PDUs from hex (`fromData()` and `parsePduFromData()`).
- Working with Type-5 elements, including unknown/reserved elements.
- Exposing low-level element classes for custom protocol workflows.

## Project layout

- `exports.js`: Main public API (PDU classes, element classes, helpers).
- `pdu/`: PDU implementations.
- `elements/`: Element encoders/decoders (core, location, velocity, time, type-5, backlog, address).
- `type5parser.js`: Generic parser for chained Type-5 elements.
- `tests/` + `test.js`: Lightweight test harness and coverage tests.

## Quick start

This library has no external runtime dependencies.

Install from npm:

```bash
npm install etsi-tetra-gps-lip
```

```js
const lip = require("etsi-tetra-gps-lip");
```

Or use it directly from a clone:

```bash
git clone https://github.com/Jeroen2006/etsi-tetra-gps-lip.git
cd etsi-tetra-gps-lip
node
```

```js
const lip = require("./exports");

const pdu = new lip.PduShortLocationReport({
    horizontalVelocity: 30,
});

const hex = pdu.toData();
const parsed = lip.parsePduFromData(hex);

console.log(hex); // Encoded LIP payload (hex)
console.log(parsed.constructor.name); // PduShortLocationReport
console.log(lip.shortenPduObject(parsed)); // Compact plain-object view
```

## Example with Type-5 elements

```js
const lip = require("./exports");

const request = new lip.PduImmediateLocationReportRequest({
    reportType: "LONG-WITH-TIME-OF-POSITION",
    type5Elements: [
        new lip.ElementType5MaximumResponseTime("4s"),
        new lip.ElementType5LocationInformationDestination(new lip.ElementSSI(9999)),
    ],
});

const data = request.toData();
const decoded = lip.PduImmediateLocationReportRequest.fromData(data);
```

## Implemented PDUs

The library currently includes 20 unique PDU classes.

| PDU family | Extension / discriminator | Implemented class(es) |
| --- | --- | --- |
| Short Location Report | `PDU type = SHORT-LOCATION-REPORT` | `PduShortLocationReport` |
| Immediate Location Report Request | `IMMEDIATE-LOCATION-REPORT-REQUEST` | `PduImmediateLocationReportRequest` |
| Long Location Report | `LONG-LOCATION-REPORT` | `PduLongLocationReport` |
| Location Report Acknowledgement | `LOCATION-REPORT-ACKNOWLEDGEMENT` | `PduLocationReportAcknowledgement` |
| Basic Location Parameters (request/response) | `BASIC-LOCATION-PARAMETERS-REQUEST-RESPONSE` | `PduBasicLocationParametersRequest`, `PduBasicLocationParametersResponse` |
| Add/Modify Trigger (request/response) | `ADD-MODIFY-TRIGGER-REQUEST-RESPONSE` | `PduAddModifyTriggerRequest`, `PduAddModifyTriggerResponse` |
| Remove Trigger (request/response) | `REMOVE-TRIGGER-REQUEST-RESPONSE` | `PduRemoveTriggerRequest`, `PduRemoveTriggerResponse` |
| Report Trigger(s) (request/response) | `REPORT-TRIGGER-REQUEST-RESPONSE` | `PduReportTriggersRequest`, `PduReportTriggersResponse` |
| Report Basic Location Parameters (request/response) | `REPORT-BASIC-LOCATION-PARAMETERS-REQUEST-RESPONSE` | `PduReportBasicLocationParametersRequest`, `PduReportBasicLocationParametersResponse` |
| Location Reporting Enable/Disable (request/response) | `LOCATION-REPORTING-ENABLE-DISABLE-REQUEST-RESPONSE` | `PduLocationReportingEnableDisableRequest`, `PduLocationReportingEnableDisableResponse` |
| Location Reporting Temporary Control (request/response) | `LOCATION-REPORTING-TEMPORARY-CONTROL-REQUEST-RESPONSE` | `PduLocationReportingTemporaryControlRequest`, `PduLocationReportingTemporaryControlResponse` |
| Backlog (request/response) | `BACKLOG-REQUEST-RESPONSE` | `PduBacklogRequest`, `PduBacklogResponse` |

Backwards-compatible aliases are also exported:
- `PduAddModifyTriggersRequest` -> `PduAddModifyTriggerRequest`
- `PduAddModifyTriggersResponse` -> `PduAddModifyTriggerResponse`
- `PduReportTriggerRequest` -> `PduReportTriggersRequest`
- `PduReportTriggerResponse` -> `PduReportTriggersResponse`
- `PduReportingTempControlRequest` -> `PduLocationReportingTemporaryControlRequest`
- `PduReportingTempControlResponse` -> `PduLocationReportingTemporaryControlResponse`

## Type-5 support

`parseType5Elements()` supports the implemented Type-5 element families used by the PDUs, including:
- Request/response control data (priority, time windows, response age/time).
- Trigger definition and trigger removal payloads.
- Terminal/location addressing and destination identifiers.
- Position, altitude, direction, and velocity related Type-5 fields.
- Backlog continuation/information elements.
- Extended and unknown Type-5 elements (`ElementType5ExtendedType5Element`, `ElementType5Unknown`).

Unknown Type-5 identifiers are preserved through `ElementType5Unknown` instead of being discarded.

## Parsing behavior

- `parsePduFromData(data)` auto-detects the PDU class from header bits.
- Input can contain lowercase hex and whitespace; it is normalized internally.
- Invalid hex input throws an error.
- Unsupported PDU types/extensions throw explicit errors.

## Run tests

```bash
node test.js
```

This loads all `tests/*.test.js` files and runs encode/decode roundtrip checks for elements and PDUs.

## License

This work is licensed under a [Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc].

[![CC BY-NC 4.0][cc-by-nc-image]][cc-by-nc]

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-image]: https://licensebuttons.net/l/by-nc/4.0/88x31.png
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
