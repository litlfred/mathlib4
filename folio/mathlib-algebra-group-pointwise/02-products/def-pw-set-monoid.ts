import { definition } from "../../schema/builders";

export default definition({
  "label": "def:pw-set-monoid",
  "title": "The monoid of subsets",
  "uses": [
    "def:pw-set-mul"
  ],
  "lean": {
    "ref": "mathlib:Set.monoid",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
