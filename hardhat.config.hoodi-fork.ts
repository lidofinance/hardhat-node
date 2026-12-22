import "dotenv/config";

import networks from "./src/networks";

import { createConfig } from "./base.config";

export default createConfig({
  networks: {
    hardhat: {
      ...networks.maybeChainIdConfig(560048),
      ...networks.hardforkConfig(),
      ...networks.blockGasLimitConfig(),
      ...networks.contractSizeConfig(),
      ...networks.forkingConfig("eth", "hoodi"),
      // Remote Hoodi blocks follow this history: EDR 0.26.0 has no Amsterdam activation for Hoodi.
      chains: {
        560048: {
          hardforkHistory: { cancun: 0, prague: 60412, osaka: 1507304, amsterdam: 4219717 },
        },
      },
    },
  },
});
