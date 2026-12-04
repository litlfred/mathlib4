import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:schroeder-bernstein",
  "uses": [
    "thm:schroeder-bernstein"
  ],
  "lean": {
    "ref": "mathlib:Function.Embedding.schroeder_bernstein",
    "validation": "external"
  },
  "of": "thm:schroeder-bernstein"
});
