import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:flt-four",
  "title": "Fermat’s last theorem for exponent four",
  "uses": [],
  "lean": {
    "ref": "mathlib:fermatLastTheoremFour",
    "validation": "external"
  },
  "proofs": [
    "prf:flt-four"
  ],
  "tags": [
    "key-result"
  ]
});
