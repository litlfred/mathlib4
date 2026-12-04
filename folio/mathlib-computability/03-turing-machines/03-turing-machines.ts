import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Turing machines",
  label: "chap:03-turing-machines",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-turing-machines-overview", "blocks": ["03-turing-machines-overview"]}),
    section({"title": "Machine models", "label": "sec:03-turing-machines-tm-models", "blocks": ["nar-tm-models-1", "thm-tm1-to-tm0", "nar-tm-models-2", "ex-increment", "nar-tm-models-3", "guide-tm-models"]}),
    section({"title": "From partial recursion to machines", "label": "sec:03-turing-machines-partrec-to-tm", "blocks": ["nar-partrec-to-tm-1", "thm-topartrec-code", "nar-partrec-to-tm-2", "thm-partrec-to-tm2", "nar-partrec-to-tm-3", "guide-partrec-to-tm"]}),
    section({"title": "Computability and polynomial time for machines", "label": "sec:03-turing-machines-computable", "blocks": ["nar-computable-1", "guide-computable"]}),
    section({"title": "Modules", "label": "sec:03-turing-machines-modules", "blocks": ["03-turing-machines-modules"]}),
  ],
});
