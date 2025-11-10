"use client";

import { usePrivy } from "@privy-io/react-auth";
import { Button } from "./ui/button";

export function ConnectButton() {
  const privy = usePrivy();
  if (privy.authenticated) return null;
  return <Button onClick={() => privy.login()}>Connect</Button>;
}
