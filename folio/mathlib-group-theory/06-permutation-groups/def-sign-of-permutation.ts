import { definition } from "../../schema/builders";

export default definition({
  "label": "def:sign-of-permutation",
  "title": "sign of a permutation",
  "defines": [
    "sign-of-permutation"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Equiv.Perm.sign",
    "validation": "external"
  }
});
