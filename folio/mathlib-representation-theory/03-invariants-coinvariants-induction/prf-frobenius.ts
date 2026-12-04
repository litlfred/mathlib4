import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:frobenius",
  "uses": [
    "thm:frobenius"
  ],
  "lean": {
    "ref": "mathlib:Rep.indResHomEquiv",
    "validation": "external"
  },
  "of": "thm:frobenius"
});
