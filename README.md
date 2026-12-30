# gst-validator

[![npm version](https://img.shields.io/npm/v/gst-validator.svg)](https://www.npmjs.com/package/gst-validator)
[![npm downloads](https://img.shields.io/npm/dm/gst-validator.svg)](https://www.npmjs.com/package/gst-validator)
[![CI](https://github.com/vjymisal0/gst-validator/actions/workflows/ci.yml/badge.svg)](https://github.com/vjymisal0/gst-validator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Validate and parse Indian GSTIN numbers - real checksum verification, state-code lookup, and the embedded PAN, all offline.

## Module format

This package supports both ESM and CommonJS. Use `import` or `require()` depending on your project.

## Install

```bash
npm install gst-validator
```

## Usage

```js
import { isValidGstin, parseGstin } from 'gst-validator';

isValidGstin('27AAAPL1234C1ZE'); // true
isValidGstin('not-a-gstin');     // false

parseGstin('27AAAPL1234C1ZE');
// {
//   valid: true,
//   gstin: '27AAAPL1234C1ZE',
//   stateCode: '27',
//   stateName: 'Maharashtra',
//   pan: 'AAAPL1234C',
//   panEntityType: 'Individual',
//   registrationNumber: '1',
//   checkDigit: 'E',
// }

parseGstin('not-a-gstin'); // { valid: false }
```

## What this validates

A GSTIN is 15 characters: `SSPPPPPPPPPPEZC`

| Position | Meaning |
|---|---|
| 1-2 | State code |
| 3-12 | Embedded PAN |
| 13 | Registration number for this PAN within the state: 1-9, then A-Z |
| 14 | `Z` for regular taxpayers, the only value this library accepts |
| 15 | Checksum digit (mod-36) |

This library checks, all offline:

- **Format**: matches the 15-character structure above
- **State code**: must be a GST state/UT code from 01 to 38, or 97 (Other Territory). Codes 25 (Daman and Diu) and 28 (Andhra Pradesh before the split) are accepted too, because old records use them
- **Checksum**: recomputes the mod-36 check digit and confirms it matches - this catches typos that a regex alone would miss
- **Embedded PAN**: delegates to [`pan-card-validator`](https://www.npmjs.com/package/pan-card-validator) to confirm the embedded PAN has a valid structure and holder-category code

Like PAN validation, this confirms a GSTIN is *well-formed and internally consistent* - it cannot confirm the GSTIN is *actually registered*. That requires the [GST Network's own verification API](https://www.gst.gov.in/).

## Limitations

Validation checks structure, checksum, and embedded PAN format. It does not confirm registration status or taxpayer ownership.

It covers the regular taxpayer format only. These registrations are reported as invalid even when they are real:

- GSTINs whose 14th character is not `Z`, as used for tax deductors (TDS) and tax collectors (TCS).
- GSTINs built on a TAN instead of a PAN, which [rule 10 of the CGST Rules](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter3/rule10_v1.00.html) allows.
- UINs given to embassies and UN bodies, and the IDs of non-resident taxpayers.

An invalid GSTIN gives `{ valid: false }` with no reason. Spaces and hyphens inside a GSTIN are not removed.

## License

MIT

## Support

[Sponsor this project on GitHub](https://github.com/sponsors/vjymisal0) or [buy me a coffee](https://buymeacoffee.com/vjymisal0).
