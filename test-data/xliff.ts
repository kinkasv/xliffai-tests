/** Minimal valid XLIFF 1.2 file — one short segment, so it costs almost no word quota. */
export const VALID_XLIFF = `<?xml version="1.0" encoding="UTF-8"?>
<xliff version="1.2" xmlns="urn:oasis:names:tc:xliff:document:1.2">
  <file source-language="en-GB" target-language="uk-UA" datatype="plaintext" original="a">
    <body><trans-unit id="1"><source>Hi</source><target></target></trans-unit></body>
  </file>
</xliff>`;

/** Truncated XML — the server should reject it with a readable error. */
export const BROKEN_XLIFF = '<xliff><file><body><trans-unit';
