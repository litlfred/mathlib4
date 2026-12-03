import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Source coding",
  label: "chap:coding",
  tabLabel: "2",
  sections: [
    section({"title": "Uniquely decodable codes", "label": "sec:uniquely-decodable", "blocks": ["coding-purpose", "def-uniquely-decodable", "lem-ud-empty", "prf-ud-empty"]}),
    section({"title": "Prefix-free codes", "label": "sec:prefix-free", "blocks": ["def-prefix-free", "thm-prefix-free-ud", "prf-prefix-free-ud"]}),
    section({"title": "The Kraft–McMillan inequality", "label": "sec:kraft-mcmillan", "blocks": ["thm-kraft-mcmillan", "prf-kraft-mcmillan"]}),
    section({"title": "Kraft's inequality", "label": "sec:kraft", "blocks": ["cor-kraft", "prf-kraft"]}),
  ],
});
