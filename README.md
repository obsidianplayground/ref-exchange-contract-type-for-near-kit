# ref-exchange-contract-type-for-near-kit
typed rhea/ref exchange contract that can be used with near-kit

---

#### DEV

```bash
bun install
bun run index.ts
bun build index.ts
bun publish --dry-run
bunx npm login
bun publish --access public
```

---

#### HOW TO USE
this package is meant to be used with near-kit and asummes you have a basic undersatding of how to use.
this package exports a type ```refExchangeContractType``` for ref exchange contract.

import
```js
import type { refExchangeContractType } from '@sleet-js/ref-exchange-contract-type-for-near-kit';
```


---

This project was created using `bun init` in bun v1.2.12. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.

copyright 2025 by sleet.near

