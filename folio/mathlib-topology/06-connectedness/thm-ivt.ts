import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ivt",
  "title": "The intermediate value theorem",
  "uses": [
    "thm:connected-image",
    "thm:interval-connected"
  ],
  "lean": {
    "ref": "mathlib:intermediate_value_Icc",
    "validation": "external"
  },
  "proofs": [
    "prf:ivt"
  ],
  "tags": [
    "key-result"
  ]
});
