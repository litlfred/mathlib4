import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:little-wedderburn",
  "uses": [
    "thm:little-wedderburn"
  ],
  "lean": {
    "ref": "mathlib:littleWedderburn",
    "validation": "external"
  },
  "of": "thm:little-wedderburn"
});
