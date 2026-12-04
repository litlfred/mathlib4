import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:num-div-den",
  "uses": [
    "thm:num-div-den"
  ],
  "lean": {
    "ref": "mathlib:Rat.num_div_den",
    "validation": "external"
  },
  "of": "thm:num-div-den"
});
