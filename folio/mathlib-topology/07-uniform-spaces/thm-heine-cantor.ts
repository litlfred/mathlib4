import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:heine-cantor",
  "title": "The Heine–Cantor theorem",
  "uses": [
    "def:uniform-space",
    "def:compact-set"
  ],
  "lean": {
    "ref": "mathlib:CompactSpace.uniformContinuous_of_continuous",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
