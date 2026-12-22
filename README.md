# Docker image to run local hardhat node

### Run

### Available Environment Variables

The following environment variables can be used to configure the hardhat node:

- `INFURA_TOKEN` - Token for Infura provider
- `ALCHEMY_TOKEN` - Token for Alchemy provider
- `ETH_RPC_URL` - Custom Ethereum RPC URL
- `DONT_SET_CHAIN_ID` - Set to any value to prevent setting chainId (useful when forking)
- `HARDFORK` - Specify the hardfork to use (defaults to "prague"). Hardhat 2.30.0 accepts the experimental `amsterdam`
- `BLOCK_GAS_LIMIT` - Block gas limit of the local blocks (Hardhat 2.30.0 default: 60,000,000). Under `amsterdam` deployed code costs 1,530 gas per byte (EIP-8037): a 24 KiB contract creation needs about 38M gas, and 60M fits contracts up to about 38 KiB
- `ALLOW_UNLIMITED_CONTRACT_SIZE` - Set to `true` to lift the contract code size limit (EIP-170: 24 KiB; under `amsterdam` EIP-7954: 64 KiB)
- `FORKING_BLOCK_NUMBER` - Pin the fork block of the fork images

### Available Node Types

The following node types are available as different Docker image tags:

- `:<version>` - Mainnet fork node
- `:<version>-scratch` - Fresh node without forking
- `:<version>-hoodi` - Hoodi network fork node
- `:<version>-sepolia` - Sepolia network fork node

### Node Configuration

The Hardhat node comes with the following default configuration:

- 30 test accounts
- Initial base fee per gas set to 0
- Mocha timeout set to 5 minutes
- Solidity version 0.8.25

### Examples

With Infura

```bash
docker run -e INFURA_TOKEN=your_token -p 8545:8545 -it --rm ghcr.io/lidofinance/hardhat-node:2.24.0
```

With Alchemy:

```bash
docker  run -e ALCHEMY_TOKEN=your_token -p 8545:8545 -it --rm ghcr.io/lidofinance/hardhat-node:2.24.0
```

With custom provider:

```bash
docker run -e ETH_RPC_URL=your_url -p 8545:8545 -it --rm ghcr.io/lidofinance/hardhat-node:2.24.0
```

If you don't need to fork mainnet, and you only want to work with the `-scratch` node:

```bash
docker run -p 8545:8545 -it --rm ghcr.io/lidofinance/hardhat-node:2.24.0-scratch
```

If you want to fork hoodi use `-hoodi` node, for example:

```bash
docker run -e ETH_RPC_URL=your_url -p 8545:8545 -it --rm ghcr.io/lidofinance/hardhat-node:2.24.0-hoodi
```

Sepolia is also supported.

### Amsterdam

Set `HARDFORK=amsterdam` and a block gas limit of at least 60,000,000, for example:

```bash
docker run -e ETH_RPC_URL=your_url -e HARDFORK=amsterdam -e BLOCK_GAS_LIMIT=60000000 -p 8545:8545 -it --rm ghcr.io/lidofinance/hardhat-node:2.30.0-hoodi
```

New local blocks follow the configured hardfork. Calls at forked blocks follow the hardfork history of the
forked chain. The `-hoodi` image sets that history with Amsterdam from block 4,219,717, because EDR 0.26.0
has no Amsterdam activation for Hoodi. Mainnet runs Osaka until its Amsterdam activation.

### Forking fork chainId issue

There might an issue when forking hardhat node with a hardhat node which causes an error like:

```
The response reported error `-32000`: `header not found`. (optional data: None). Request: {"jsonrpc":"2.0","method":"eth_getBalance","params":["0x61097ba76cd906d2ba4fd106e757f7eb455fc295","0x15062e6"],"id":275}
```

To fix this `chainId` must not be set in the forked node. To do so set `DONT_SET_CHAIN_ID` env variable, e.g. `DONT_SET_CHAIN_ID=1`.

### Updating hardhat version

Hardhat 2 images (`2.x` tags) are built from the `hardhat-2` branch. Hardhat 3 images (`3.x` tags) are built from `main`.

- set the new version in package.json
- run `pnpm install`
- create new branch `feat/hardhat-<version>` from the branch of the release line
- create a PR into the branch of the release line
- merge the PR
- create a new tag with the version `git tag -a <version> -m "Hardhat version <version>"`
- push only this tag `git push origin <version>`
