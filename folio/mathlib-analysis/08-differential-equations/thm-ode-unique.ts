import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ode-unique",
  "title": "Uniqueness of solutions",
  "uses": [],
  "lean": {
    "ref": "mathlib:ODE_solution_unique",
    "validation": "external"
  },
  "proofs": [
    "prf:ode-unique"
  ],
  "tags": [
    "key-result"
  ]
});
