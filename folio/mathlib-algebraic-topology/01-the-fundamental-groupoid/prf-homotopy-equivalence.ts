import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:homotopy-equivalence",
  "uses": [
    "thm:homotopy-equivalence"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroupoidFunctor.equivOfHomotopyEquiv",
    "validation": "external"
  },
  "of": "thm:homotopy-equivalence"
});
