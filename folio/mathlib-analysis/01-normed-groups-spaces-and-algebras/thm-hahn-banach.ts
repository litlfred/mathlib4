import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hahn-banach",
  "title": "The Hahn–Banach theorem",
  "uses": [
    "def:normed-space"
  ],
  "lean": {
    "ref": "mathlib:exists_extension_norm_eq",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
