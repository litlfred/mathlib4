import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:swaps-generate",
  "uses": [
    "thm:swaps-generate"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.closure_isSwap",
    "validation": "external"
  },
  "of": "thm:swaps-generate"
});
