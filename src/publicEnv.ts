import { parseEnv } from "znv";
import z from "zod";

export const publicEnv = parseEnv(
  {
    NEXT_PUBLIC_PRIVY_CLIENT_ID: process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID,
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_RPC_URL: process.env.NEXT_PUBLIC_RPC_URL,
    NEXT_PUBLIC_FLASHBLOCKS_RPC_URL:
      process.env.NEXT_PUBLIC_FLASHBLOCKS_RPC_URL,
    NEXT_PUBLIC_PRIVY_SIGNER_ID: process.env.NEXT_PUBLIC_PRIVY_SIGNER_ID,
  },
  {
    NEXT_PUBLIC_PRIVY_CLIENT_ID: z.string(),
    NEXT_PUBLIC_APP_ENV: z.enum(["mainnet", "testnet"]).default("mainnet"),
    NEXT_PUBLIC_RPC_URL: z.string(),
    NEXT_PUBLIC_FLASHBLOCKS_RPC_URL: z.string(),
    NEXT_PUBLIC_PRIVY_SIGNER_ID: z.string(),
  }
);

export default publicEnv;
