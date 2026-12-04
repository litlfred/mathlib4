import { example } from "../../schema/builders";

export default example({
  "label": "ex:quasi-finite",
  "title": "A quasi-finite morphism that is not finite",
  "interprets": "thm:finite-proper",
  "uses": [
    "thm:finite-proper"
  ]
});
