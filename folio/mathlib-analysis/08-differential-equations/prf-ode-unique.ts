import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ode-unique",
  "uses": [
    "thm:ode-unique"
  ],
  "lean": {
    "ref": "mathlib:ODE_solution_unique",
    "validation": "external"
  },
  "of": "thm:ode-unique"
});
