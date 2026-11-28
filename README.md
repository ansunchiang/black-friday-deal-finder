# Drop Ledger

[![make.fun bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/ansunchiang/black-friday-deal-finder/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/ansunchiang/black-friday-deal-finder/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

Drop Ledger compares US Black Friday and Cyber Monday offers by price, store, and the strength of their price history. Open a product to see what the source showed, how the discount was calculated, and other checked stores when the same configuration is available.

Run `node serve.ts` with Node 22.18 or later and open `http://localhost:8080`. The site can also be served by any static HTTP server rooted at `app/`. The catalog is a dated snapshot, and the finder works entirely from its local files.

Run `MAKEFUN_OUTPUT_DIR=out node main.ts` to package the site and its browser captures.
