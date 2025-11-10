"use client";

import { PrivyProvider as LibPrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider as LibWagmiProvider } from "@privy-io/wagmi";
import { type ReactNode, useState } from "react";

import publicEnv from "@/publicEnv";

import { getConfig } from "./config";
import { privyConfig } from "./privyConfig";

type Props = {
  children: ReactNode;
};

export function PrivyProvider(props: { children: ReactNode }) {
  return (
    <LibPrivyProvider
      appId={publicEnv.NEXT_PUBLIC_PRIVY_CLIENT_ID as string}
      config={{
        ...privyConfig,
        appearance: { theme: "dark" },
        fundingMethodConfig: {
          ...privyConfig.fundingMethodConfig,
          moonpay: {
            ...privyConfig.fundingMethodConfig.moonpay,
            uiConfig: {
              ...privyConfig.fundingMethodConfig.moonpay.uiConfig,
              theme: "dark",
            },
          },
        },
      }}
      {...props}
    />
  );
}

export function WagmiProvider({ children }: Props) {
  const [config] = useState(() => getConfig());

  return (
    <PrivyProvider>
      <LibWagmiProvider config={config}>{children}</LibWagmiProvider>
    </PrivyProvider>
  );
}
