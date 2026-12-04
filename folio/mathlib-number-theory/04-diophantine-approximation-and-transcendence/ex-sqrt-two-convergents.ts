import { example } from "../../schema/builders";

export default example({
  "label": "ex:sqrt-two-convergents",
  "title": "Convergents of $\\sqrt 2$",
  "interprets": "thm:legendre-convergent",
  "uses": [
    "thm:legendre-convergent"
  ]
});
