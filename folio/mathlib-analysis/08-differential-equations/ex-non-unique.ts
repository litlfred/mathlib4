import { example } from "../../schema/builders";

export default example({
  "label": "ex:non-unique",
  "title": "Without the Lipschitz condition",
  "interprets": "thm:ode-unique",
  "uses": [
    "thm:ode-unique"
  ]
});
