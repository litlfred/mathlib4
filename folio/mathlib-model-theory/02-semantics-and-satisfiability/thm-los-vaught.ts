import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:los-vaught",
  "title": "The Łoś–Vaught test",
  "uses": [
    "thm:lowenheim-skolem",
    "def:theory"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.Categorical.isComplete",
    "validation": "external"
  },
  "proofs": [
    "prf:los-vaught"
  ],
  "tags": [
    "key-result"
  ]
});
