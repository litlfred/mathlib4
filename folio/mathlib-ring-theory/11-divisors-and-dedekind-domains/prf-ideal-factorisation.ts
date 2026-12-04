import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ideal-factorisation",
  "uses": [
    "thm:ideal-factorisation"
  ],
  "lean": {
    "ref": "mathlib:Ideal.uniqueFactorizationMonoid",
    "validation": "external"
  },
  "of": "thm:ideal-factorisation"
});
