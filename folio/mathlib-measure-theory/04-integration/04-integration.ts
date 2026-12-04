import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Integration",
  label: "chap:04-integration",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-integration-overview", "blocks": ["04-integration-overview"]}),
    section({"title": "The Lebesgue integral of nonnegative functions", "label": "sec:04-integration-lebesgue-integral", "blocks": ["nar-lebesgue-integral-1", "thm-monotone-convergence", "prf-monotone-convergence", "nar-lebesgue-integral-2", "thm-fatou", "prf-fatou", "nar-lebesgue-integral-3", "guide-lebesgue-integral"]}),
    section({"title": "The Bochner integral and its limit theorems", "label": "sec:04-integration-bochner", "blocks": ["nar-bochner-1", "def-bochner-integral", "nar-bochner-2", "thm-dominated-convergence", "prf-dominated-convergence", "nar-bochner-3", "ex-no-domination", "nar-bochner-4", "thm-riesz-markov-kakutani", "nar-bochner-5", "guide-bochner"]}),
    section({"title": "Products and infinite products", "label": "sec:04-integration-products", "blocks": ["nar-products-1", "thm-tonelli", "nar-products-2", "thm-fubini", "prf-fubini", "nar-products-3", "ex-gaussian-integral", "nar-products-4", "thm-kolmogorov-extension", "nar-products-5", "guide-products"]}),
    section({"title": "Integrals on the line, on curves and in the plane", "label": "sec:04-integration-one-variable", "blocks": ["nar-one-variable-1", "thm-ftc", "nar-one-variable-2", "thm-change-of-variables", "nar-one-variable-3", "guide-one-variable"]}),
    section({"title": "Borel structure of standard spaces", "label": "sec:04-integration-borel", "blocks": ["nar-borel-1", "guide-borel"]}),
    section({"title": "Modules", "label": "sec:04-integration-modules", "blocks": ["04-integration-modules"]}),
  ],
});
