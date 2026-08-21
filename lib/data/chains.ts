// lib/data/chains.ts
export type Chain = {
  sym: string;
  name: string;
  stack: string;
  asset: string;
  description: string;
  tags: string[];
};

export const chains: Chain[] = [
  {
    sym: "ETH",
    name: "Ethereum",
    stack: "Solidity, Hardhat, Ethers.js",
    asset: "Real estate",
    description:
      "Property tokenization where investors buy fractional ownership through ERC-20 tokens, with campaign pages, investor dashboards and full admin control over issuance.",
    tags: ["ERC-20", "Fractional", "IPFS"],
  },
  {
    sym: "BNB",
    name: "BNB Chain",
    stack: "Solidity, BSC tooling",
    asset: "Asset backed tokens",
    description:
      "A lower fee tokenization platform where the economics only worked on cheap transactions. Built the contracts, the distribution logic and the investor flow around that constraint.",
    tags: ["BEP-20", "Staking", "Low fees"],
  },
  {
    sym: "ALGO",
    name: "Algorand",
    stack: "ASA, AlgoKit, TEAL",
    asset: "Compliance first assets",
    description:
      "Tokenization on Algorand where instant finality and built in asset controls mattered more than ecosystem size. Different toolchain, same discipline from contract to dashboard.",
    tags: ["ASA", "Instant finality", "Compliance"],
  },
];
