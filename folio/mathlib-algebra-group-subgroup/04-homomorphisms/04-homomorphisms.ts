import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Homomorphisms, images and kernels",
  label: "chap:sg-homomorphisms",
  tabLabel: "4",
  sections: [
    section({"title": "Images and inverse images", "label": "sec:sg-map", "blocks": ["sg-hom-1", "thm-sg-gc-map-comap", "prf-sg-gc-map-comap", "sg-hom-2"]}),
    section({"title": "Kernels", "label": "sec:sg-ker", "blocks": ["sg-hom-2b", "def-sg-ker", "sg-hom-3", "lem-sg-ker-eq-bot-iff", "prf-sg-ker-eq-bot-iff", "sg-hom-4"]}),
  ],
});
