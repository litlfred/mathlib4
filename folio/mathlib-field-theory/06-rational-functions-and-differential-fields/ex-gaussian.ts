import { example } from "../../schema/builders";

export default example({
  "label": "ex:gaussian",
  "title": "The Gaussian has no elementary antiderivative",
  "interprets": "thm:liouville",
  "uses": [
    "thm:liouville"
  ]
});
