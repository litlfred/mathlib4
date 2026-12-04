import { example } from "../../schema/builders";

export default example({
  "label": "ex:order-15",
  "title": "Every group of order fifteen is cyclic",
  "interprets": "thm:sylow-count",
  "uses": [
    "thm:sylow-count"
  ]
});
