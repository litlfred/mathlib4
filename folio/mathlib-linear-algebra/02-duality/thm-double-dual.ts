import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:double-dual",
  "title": "A finite free module is isomorphic to its double dual",
  "uses": [
    "def:basis"
  ],
  "lean": {
    "ref": "mathlib:Module.evalEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:double-dual"
  ],
  "tags": [
    "key-result"
  ]
});
