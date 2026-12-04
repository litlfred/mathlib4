import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lawvere",
  "uses": [
    "thm:lawvere"
  ],
  "lean": {
    "ref": "mathlib:Function.exists_fixed_point_of_surjective",
    "validation": "external"
  },
  "of": "thm:lawvere"
});
