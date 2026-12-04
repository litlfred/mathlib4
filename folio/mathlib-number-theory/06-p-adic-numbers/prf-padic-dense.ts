import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:padic-dense",
  "uses": [
    "thm:padic-dense"
  ],
  "lean": {
    "ref": "mathlib:Padic.rat_dense",
    "validation": "external"
  },
  "of": "thm:padic-dense"
});
