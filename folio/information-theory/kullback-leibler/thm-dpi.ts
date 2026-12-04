import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dpi",
  "title": "Data processing inequality",
  "uses": [
    "def:kl-div",
    "prop:kl-fun",
    "prop:kl-as-f-div"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klDiv_map_le",
    "validation": "external"
  },
  "proofs": [
    "prf:dpi"
  ],
  "tags": [
    "key-result"
  ]
});
