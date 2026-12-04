import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sum-add-index",
  "uses": [
    "thm:sum-add-index"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.prod_add_index'",
    "validation": "external"
  },
  "of": "thm:sum-add-index"
});
