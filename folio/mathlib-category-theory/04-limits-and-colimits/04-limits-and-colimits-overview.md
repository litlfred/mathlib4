Products, intersections, [kernels](../mathlib-probability/index.html#term-kernel), pullbacks and inverse :refterm[limits]{#limit} are all limits: universal cones over a diagram. Colimits dually include coproducts, unions, cokernels and quotients. Defining them once lets one prove their properties once.

**Key results.** [Limits are unique up to unique isomorphism](#thm:limit-unique); [Limits from products and equalizers](#thm:limits-from-products).

Limits and colimits are universal cones over a diagram. Products, equalisers, pullbacks and their duals are the basic cases.

This chapter is part of *:refterm[Categories]{#category}, :refterm[functors]{#functor} and :refterm[natural transformations]{#nat-trans}*. Its order of subjects follows *Category Theory in Context* \cite[chap. 3]{riehl-context}.

It follows 7 threads in turn: [cones, limits and how to have them](#sec:04-limits-and-colimits-cones), [special shapes](#sec:04-limits-and-colimits-shapes), [functors preserving, reflecting and creating limits](#sec:04-limits-and-colimits-preserves), [limits in the category of types](#sec:04-limits-and-colimits-types), [filtered colimits, final functors and ind-objects](#sec:04-limits-and-colimits-filtered), [classes of morphisms, lifting properties and the small object argument](#sec:04-limits-and-colimits-morprop) and [regular, extensive and adhesive categories](#sec:04-limits-and-colimits-regular). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 304 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
