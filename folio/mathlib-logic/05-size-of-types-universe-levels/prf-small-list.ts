import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:small-list",
  "uses": [
    "thm:small-list"
  ],
  "lean": {
    "ref": "mathlib:smallList",
    "validation": "external"
  },
  "of": "thm:small-list"
});
