import { example } from "../../schema/builders";

export default example({
  "label": "ex:taylor-e",
  "title": "Approximating $e$",
  "interprets": "thm:taylor-lagrange",
  "uses": [
    "thm:taylor-lagrange"
  ]
});
