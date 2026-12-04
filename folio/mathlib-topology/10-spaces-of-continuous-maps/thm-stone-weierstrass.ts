import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:stone-weierstrass",
  "title": "The Stone–Weierstrass theorem",
  "uses": [
    "thm:weierstrass"
  ],
  "lean": {
    "ref": "mathlib:ContinuousMap.subalgebra_topologicalClosure_eq_top_of_separatesPoints",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
