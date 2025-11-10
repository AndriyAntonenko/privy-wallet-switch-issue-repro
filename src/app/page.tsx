import { ConnectButton } from "@/components/ConnectButton";
import { CreateWalletButton } from "@/components/CreateWalletButton";
import { WalletImportModal } from "@/components/ImportWallet";
import { LogoutButton } from "@/components/LogoutButton";
import { WalletSelector } from "@/components/WalletSelector";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">
              Minimal reproduction of Privy + Wagmi issue .
            </h1>
            <h2>Steps to reproduce:</h2>
            <ol className="list-decimal ml-6">
              <li>Connect wallet using Privy (tested with rainbow)</li>
              <li>
                Create server wallet using <b>&apos;Create new wallet&apos;</b>
                button
              </li>
              <li>
                Import another 2 wallets (or maybe one also introduce this
                issue, not sure) using the <b>&apos;Import Wallet&apos;</b>
              </li>
              <li>
                Try to switch wallets. If issue not reproduced yet, try
                <b>&apos;Logout&apos;</b> and <b>&apos;Connect Wallet&apos;</b>{" "}
                again (same wallet). After this you should not be able to switch
                wallets to imported, in this case. We also noticed issues when
                wallets cannot be switched at all. Noticed also that usually
                refresh helps to solve this issue, but not always.
              </li>
            </ol>
          </div>
          <ConnectButton />
          <LogoutButton />
          <div className="py-4 flex gap-4">
            <WalletImportModal />
            <CreateWalletButton />
          </div>
          <WalletSelector />
        </div>
      </main>
    </div>
  );
}
