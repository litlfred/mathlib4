import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-mem-pow",
  "title": "Elements of a power of a set",
  "uses": [
    "def:pw-set-monoid"
  ],
  "lean": {
    "ref": "mathlib:Set.mem_pow",
    "validation": "external"
  }
});
