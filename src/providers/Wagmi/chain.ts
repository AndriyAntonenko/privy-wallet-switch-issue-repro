import { addRpcUrlOverrideToChain } from "@privy-io/react-auth";
import { basePreconf } from "viem/chains";
import publicEnv from "@/publicEnv";

export const baseMidas = addRpcUrlOverrideToChain(
  {
    ...basePreconf,
    rpcUrls: {
      default: {
        http: [
          publicEnv.NEXT_PUBLIC_RPC_URL as string,
          "https://mainnet.base.org",
        ],
      },
    },
  },
  publicEnv.NEXT_PUBLIC_FLASHBLOCKS_RPC_URL as string
);

export const baseMidasPreconfOnly = {
  ...baseMidas,
  rpcUrls: {
    default: {
      http: [publicEnv.NEXT_PUBLIC_FLASHBLOCKS_RPC_URL as string],
    },
  },
};
