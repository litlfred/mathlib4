import { example } from "../../schema/builders";

export default example({
  "label": "ex:kraft-not-sufficient",
  "title": "A Kraft sum of 1 does not make a code decodable",
  "interprets": "thm:kraft-mcmillan",
  "uses": [
    "def:uniquely-decodable",
    "thm:kraft-mcmillan"
  ]
});
