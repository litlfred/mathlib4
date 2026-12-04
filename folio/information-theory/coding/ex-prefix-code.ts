import { example } from "../../schema/builders";

export default example({
  "label": "ex:prefix-code",
  "title": "A complete prefix code",
  "interprets": "def:prefix-free",
  "uses": [
    "def:prefix-free",
    "cor:kraft"
  ]
});
