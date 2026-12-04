import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:whitehead",
  "uses": [
    "thm:whitehead"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.RightHomotopyClass.whitehead",
    "validation": "external"
  },
  "of": "thm:whitehead"
});
