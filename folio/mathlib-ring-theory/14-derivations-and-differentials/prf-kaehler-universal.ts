import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:kaehler-universal",
  "uses": [
    "thm:kaehler-universal"
  ],
  "lean": {
    "ref": "mathlib:KaehlerDifferential.linearMapEquivDerivation",
    "validation": "external"
  },
  "of": "thm:kaehler-universal"
});
