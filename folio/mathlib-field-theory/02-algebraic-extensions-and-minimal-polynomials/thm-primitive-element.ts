import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:primitive-element",
  "title": "The primitive element theorem",
  "uses": [
    "def:minimal-polynomial",
    "def:separable-polynomial"
  ],
  "lean": {
    "ref": "mathlib:Field.exists_primitive_element",
    "validation": "external"
  },
  "proofs": [
    "prf:primitive-element"
  ],
  "tags": [
    "key-result"
  ]
});
