import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-one-mem-div-iff",
  "title": "The identity lies in a quotient of sets",
  "uses": [
    "def:pw-set-mul"
  ],
  "lean": {
    "ref": "mathlib:Set.one_mem_div_iff",
    "validation": "external"
  }
});
