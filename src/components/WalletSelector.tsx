"use client";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useSetActiveWallet } from "@privy-io/wagmi";
import { useAccount } from "wagmi";
import { RadioGroupItem, RadioGroup } from "./ui/radio-group";

export function WalletSelector() {
  const privy = usePrivy();
  const account = useAccount();
  const { wallets, ready } = useWallets();
  const { setActiveWallet } = useSetActiveWallet();

  const onWalletChange = (walletAddress: string) => {
    const wallet = wallets.find((w) => w.address === walletAddress);
    if (!wallet) {
      alert("Wallet not found");
      return;
    }
    setActiveWallet(wallet)
      .then(() => console.log("Wallet selected:", wallet))
      .catch((error) => {
        console.error("Error selecting wallet:", error);
        alert("Failed to select wallet");
      });
  };

  if (!account.address || !ready || !privy.authenticated) {
    return <div>No wallet connected</div>;
  }

  return (
    <RadioGroup value={account.address} onValueChange={onWalletChange}>
      {wallets.map((wallet) => (
        <div
          className="flex items-center cursor-pointer hover:bg-accent"
          key={wallet.address}
        >
          <RadioGroupItem id={wallet.address} value={wallet.address} />(
          {wallet.address}
        </div>
      ))}
    </RadioGroup>
  );
}
