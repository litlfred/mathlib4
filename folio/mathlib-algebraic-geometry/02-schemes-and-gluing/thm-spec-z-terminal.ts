import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:spec-z-terminal",
  "title": "The spectrum of the integers is terminal",
  "uses": [
    "thm:gamma-spec"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.specZIsTerminal",
    "validation": "external"
  },
  "proofs": [
    "prf:spec-z-terminal"
  ],
  "tags": [
    "key-result"
  ]
});
