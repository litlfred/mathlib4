import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:egorov",
  "uses": [
    "thm:egorov"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.tendstoUniformlyOn_of_ae_tendsto",
    "validation": "external"
  },
  "of": "thm:egorov"
});
