import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:flt-three",
  "title": "Fermat’s last theorem for exponent three",
  "uses": [],
  "lean": {
    "ref": "mathlib:fermatLastTheoremThree",
    "validation": "external"
  },
  "proofs": [
    "prf:flt-three"
  ],
  "tags": [
    "key-result"
  ]
});
