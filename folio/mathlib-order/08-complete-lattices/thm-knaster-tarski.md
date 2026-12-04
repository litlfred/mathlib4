Let $f$ be a :refterm[monotone map]{#monotone} of a :refterm[complete lattice]{#complete-lattice} to itself, and let $\mu f = \inf \{a : f(a) \le a\}$. Then $\mu f$ is the least element $a$ with $f(a) \le a$, it is a fixed point, and it is the least fixed point.

*Lean:* `OrderHom.isLeast_lfp_le`.
