The integers extend the natural numbers by additive inverses and form the initial commutative ring, and the rings $\mathbb Z/n\mathbb Z$ are its quotients. The arithmetic of the integers is controlled by Bézout's identity, which expresses the greatest common divisor as an integer combination, and the arithmetic of the residue rings follows from it: a residue is invertible modulo $n$ exactly when it is coprime to $n$, and the Chinese remainder theorem splits $\mathbb Z/mn\mathbb Z$ into a product. This chapter states Bézout's identity, the size of $\mathbb Z/n\mathbb Z$, the criterion for an integer to vanish in it, the ring form of the Chinese remainder theorem, and the theorems of Fermat and Wilson for a prime modulus, the starting point of the number theory volume.

**Key results.** [Bézout identity](#thm:bezout); [The size of the integers modulo n](#thm:zmod-card); [Vanishing in the integers modulo n](#thm:zmod-zero-iff); [The Chinese remainder theorem for rings](#thm:chinese-remainder-zmod); [Fermat little theorem](#thm:fermat-little); [Wilson theorem](#thm:wilson).

This chapter is part of *Numbers*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §2 and §9.

It follows 2 threads in turn: [the integers](#sec:06-integers-and-integers-mod-n-integers) and [the integers modulo n](#sec:06-integers-and-integers-mod-n-residues). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 44 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.
