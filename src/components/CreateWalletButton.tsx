"use client";

import { useCreateWallet, usePrivy } from "@privy-io/react-auth";
import { Loader2, PlusIcon } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { Button } from "./ui/button";

export function CreateWalletButton(
  props: Omit<ComponentProps<typeof Button>, "variant" | "onClick">
) {
  const privy = usePrivy();
  const [isLoading, setIsLoading] = useState(false);
  const { createWallet } = useCreateWallet({
    onSuccess: async () => {
      alert("Wallet created successfully!");
    },
  });

  if (!privy.authenticated) return null;

  return (
    <Button
      disabled={isLoading}
      onClick={async () => {
        setIsLoading(true);
        try {
          await createWallet({ createAdditional: true });
        } finally {
          setIsLoading(false);
        }
      }}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="animate-spin" />
      ) : (
        <PlusIcon className="mr-1" />
      )}{" "}
      Create new wallet
    </Button>
  );
}
