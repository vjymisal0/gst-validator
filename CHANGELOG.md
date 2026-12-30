# Changelog

## 1.1.0

- Stricter: a GSTIN with a non-English letter that turns into A-Z in capitals, such as the dotless i (`ı`), is now invalid. Before, `ı` was read as `I`.
- `stateName` for state code 22 is now spelled `Chhattisgarh`, as in the [GST e-invoice state code list](https://einvoice1.gst.gov.in/Others/MasterCodes). Before, it was `Chattisgarh`. Update any code that compares this name.
- Update pan-card-validator to 1.1.0, and accept later 1.x versions of it.
- The README now says which registrations are not covered: those of tax deductors and collectors, those built on a TAN, UINs and non-resident IDs. It no longer says that the 14th character is always `Z`, or that every accepted state code is in use today.

## 1.0.9

- Update pan-card-validator to 1.0.8.
- README follows the package standard: default badge style, License and Support sections.

## 1.0.8

- Set the npm `author` field to Vijay Misal (https://github.com/vjymisal0).
- Renamed the GitHub repository to `vjymisal0/gst-validator` to match the package name; the old URL redirects.

## 1.0.5

- Expanded API documentation and documented limitations.

## 1.0.4

- Updated the PAN validator dependency for CommonJS consumers.

## 1.0.3

- Added CommonJS compatibility while preserving the ESM API.

## 1.0.0

- Documented package metadata and release baseline.
