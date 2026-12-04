import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:unique-factorisation",
  "uses": [
    "thm:unique-factorisation"
  ],
  "lean": {
    "ref": "mathlib:Nat.primeFactorsList_unique",
    "validation": "external"
  },
  "of": "thm:unique-factorisation"
});
