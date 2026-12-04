import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:little-wedderburn",
  "title": "Wedderburn’s little theorem",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:littleWedderburn",
    "validation": "external"
  },
  "proofs": [
    "prf:little-wedderburn"
  ],
  "tags": [
    "key-result"
  ]
});
