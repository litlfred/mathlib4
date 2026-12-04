import { example } from "../../schema/builders";

export default example({
  "label": "ex:ud-not-prefix",
  "title": "Uniquely decodable but not prefix-free",
  "interprets": "def:uniquely-decodable",
  "uses": [
    "def:uniquely-decodable",
    "def:prefix-free",
    "thm:kraft-mcmillan"
  ]
});
