"use client";

import type { PrivyClientConfig } from "@privy-io/react-auth";
import { baseMidas } from "./chain";

const loginMethods: PrivyClientConfig["loginMethods"] = ["telegram", "wallet"];

// Replace this with your Privy config
export const privyConfig = (() => {
  return {
    fundingMethodConfig: {
      moonpay: {
        uiConfig: {
          accentColor: "#f5c400"
        }
      }
    },
    // hiding confirmation modals to speedup the flow
    embeddedWallets: {
      showWalletUIs: false
    },
    legal: {
      privacyPolicyUrl:
        "https://spilnota.notion.site/Privacy-policy-f389b5471f074c388bb2c2435c2c6c5e?pvs=4",
      termsAndConditionsUrl:
        "https://spilnota.notion.site/T-C-21173c273e794c049572deacab6b4268?pvs=4"
    },
    loginMethods,
    defaultChain: baseMidas,
    supportedChains: [baseMidas]
  } satisfies PrivyClientConfig;
})();
