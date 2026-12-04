import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Extensions, products and free constructions",
  label: "chap:07-extensions-products-and-free-constructions",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-extensions-products-and-free-constructions-overview", "blocks": ["07-extensions-products-and-free-constructions-overview"]}),
    section({"title": "Free groups and presentations", "label": "sec:07-extensions-products-and-free-constructions-free", "blocks": ["nar-free-1", "thm-free-lift", "nar-free-2", "ex-dihedral-semidirect", "nar-free-3", "thm-nielsen-schreier", "nar-free-4", "ex-schreier-rank", "nar-free-5", "guide-free"]}),
    section({"title": "Products, coproducts and extensions", "label": "sec:07-extensions-products-and-free-constructions-products", "blocks": ["nar-products-1", "guide-products"]}),
    section({"title": "Modules", "label": "sec:07-extensions-products-and-free-constructions-modules", "blocks": ["07-extensions-products-and-free-constructions-modules"]}),
  ],
});
