import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-is-unit-iff",
  "title": "Invertible subsets are singletons",
  "uses": [
    "def:pw-set-monoid"
  ],
  "lean": {
    "ref": "mathlib:Set.isUnit_iff",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
