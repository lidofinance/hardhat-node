import "dotenv/config";

function LOCAL_ETH_RPC_URL() {
  return process.env["LOCAL_ETH_RPC_URL"];
}
function LOCAL_ARB_RPC_URL() {
  return process.env["LOCAL_ARB_RPC_URL"];
}
function LOCAL_OPT_RPC_URL() {
  return process.env["LOCAL_OPT_RPC_URL"];
}

function ETH_RPC_URL() {
  return process.env["ETH_RPC_URL"];
}

function ARB_RPC_URL() {
  return process.env["ARB_RPC_URL"];
}

function OPT_RPC_URL() {
  return process.env["OPT_RPC_URL"];
}

function INFURA_TOKEN() {
  return process.env["INFURA_TOKEN"];
}

function ALCHEMY_TOKEN() {
  return process.env["ALCHEMY_TOKEN"];
}

function DONT_SET_CHAIN_ID() {
  return Boolean(process.env["DONT_SET_CHAIN_ID"]);
}

function HARDFORK() {
  return process.env["HARDFORK"] || "prague";
}

function optionalInt(name: string): number | undefined {
  const value = process.env[name];
  if (!value) return undefined;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive integer, got "${value}"`);
  }
  return parsed;
}

function BLOCK_GAS_LIMIT() {
  return optionalInt("BLOCK_GAS_LIMIT");
}

function FORKING_BLOCK_NUMBER() {
  return optionalInt("FORKING_BLOCK_NUMBER");
}

function ALLOW_UNLIMITED_CONTRACT_SIZE() {
  return ["1", "true", "yes"].includes(
    (process.env["ALLOW_UNLIMITED_CONTRACT_SIZE"] || "").toLowerCase(),
  );
}

export default {
  ETH_RPC_URL,
  ARB_RPC_URL,
  OPT_RPC_URL,
  INFURA_TOKEN,
  LOCAL_ETH_RPC_URL,
  LOCAL_ARB_RPC_URL,
  LOCAL_OPT_RPC_URL,
  ALCHEMY_TOKEN,
  DONT_SET_CHAIN_ID,
  HARDFORK,
  BLOCK_GAS_LIMIT,
  FORKING_BLOCK_NUMBER,
  ALLOW_UNLIMITED_CONTRACT_SIZE,
};
