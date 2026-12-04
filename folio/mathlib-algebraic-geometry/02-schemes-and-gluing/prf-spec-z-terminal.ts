import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:spec-z-terminal",
  "uses": [
    "thm:spec-z-terminal"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.specZIsTerminal",
    "validation": "external"
  },
  "of": "thm:spec-z-terminal"
});
