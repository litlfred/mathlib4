import { example } from "../../schema/builders";

export default example({
  "label": "ex:sqrt-two-sup",
  "title": "The square root of two as a supremum",
  "interprets": "thm:real-lub",
  "uses": [
    "thm:real-lub"
  ]
});
