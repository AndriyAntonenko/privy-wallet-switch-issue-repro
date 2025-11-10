import { createConfig } from "@privy-io/wagmi";
import { getDefaultConfig } from "connectkit";
import { http } from "wagmi";
import { baseMidas } from "./chain";

const configs = {
  mainnet: createConfig(
    getDefaultConfig({
      chains: [baseMidas],
      walletConnectProjectId: "1337",

      appName: "Midas",
      appDescription: "",

      transports: {
        [baseMidas.id]: http(),
      },
    })
  ),
} as const;

export function getConfig() {
  return configs.mainnet;
}
