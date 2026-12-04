import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:eckmann-hilton",
  "uses": [
    "thm:eckmann-hilton"
  ],
  "lean": {
    "ref": "mathlib:EckmannHilton.mul_comm",
    "validation": "external"
  },
  "of": "thm:eckmann-hilton"
});
