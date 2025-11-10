"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useImportWallet, usePrivy, useWallets } from "@privy-io/react-auth";
import { type CSSProperties, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { animals, colors, uniqueNamesGenerator } from "unique-names-generator";
import { privateKeyToAccount } from "viem/accounts";
import { withMessage } from "@/lib/zodWithMessage";
import { z } from "zod";
import publicEnv from "@/publicEnv";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { useButtonState } from "@/hooks/useButtonState";
import { useMutation } from "@tanstack/react-query";
import { Hex } from "viem";

type WalletImportFormData = {
  privateKey: string;
  label: string;
};

const zBytes32 = z.string().transform((val, ctx) => {
  if (!/^0x(?:(?:[0-9]|[abcdef]){32})*$/i.test(val)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Invalid bytes32",
    });
    return z.NEVER;
  }
  return val;
});

const walletImportSchema = z.object({
  privateKey: withMessage(
    z.string().transform((val) => {
      const isStartsWith0x = val.startsWith("0x");
      const toValidate = !isStartsWith0x ? `0x${val}` : val;
      return zBytes32.parse(toValidate);
    }),
    "Private key must be 64 hex chars."
  ),
  label: z.string().min(1).max(64, "The label is too long."),
});

export function WalletImportModal() {
  const privy = usePrivy();
  const [open, setOpen] = useState(false);
  const { importWallet } = useImportWallet();
  const { wallets } = useWallets();

  // Validation schema

  const form = useForm<WalletImportFormData>({
    resolver: zodResolver(walletImportSchema),
    defaultValues: {
      label: uniqueNamesGenerator({
        dictionaries: [colors, animals],
        length: 2,
        separator: " ",
        style: "capital",
      }),
      privateKey: "",
    },
  });

  const walletImportMutation = useMutation({
    mutationFn: async (data: { privateKey: string; label: string }) => {
      await importWallet({
        privateKey: data.privateKey,
        additionalSigners: [
          { signerId: publicEnv.NEXT_PUBLIC_PRIVY_SIGNER_ID as string },
        ],
      });
    },
  });

  useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  const buttonState = useButtonState("Import", [
    {
      flag: walletImportMutation.isPending,
      text: "Importing...",
    },
    { flag: !form.formState.isValid, text: "Import" },
  ]);

  const handleSubmit = async (data: WalletImportFormData) => {
    const importWalletPromise = (async () => {
      const account = privateKeyToAccount(data.privateKey as Hex);
      const isImportedAlready = wallets?.some(
        (w) => w.address === account.address
      );

      if (!isImportedAlready) {
        await walletImportMutation.mutateAsync(data);
        console.info("Wallet imported to Privy successfully");
      } else {
        alert("Wallet already imported");
      }
    })();
    await importWalletPromise;
  };

  if (!privy.authenticated) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        setOpen(open);
        form.reset();
      }}
    >
      <DialogTrigger asChild>
        <Button>Import Wallet</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="flex-col gap-2 items-center py-2  -mt-30">
          <DialogTitle>Import trading Wallet</DialogTitle>
          <DialogDescription className="text-center">
            Save on fees, earn rewards and buy in 500ms, faster than your
            current tool.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <DialogBody className="flex flex-col items-stretch">
              <FormField
                control={form.control}
                name="label"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Wallet Label</FormLabel>
                    <div className="flex relative w-full">
                      <FormControl>
                        <Input
                          className="w-full h-9"
                          placeholder="Memecoin Wallet #1"
                          defaultValue={field.value}
                          type="text"
                          {...field}
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="privateKey"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Private Key</FormLabel>
                    <div className="flex relative w-full">
                      <FormControl>
                        <Input
                          className="w-full h-9 security"
                          placeholder="Enter Private Key"
                          type="text"
                          autoComplete="off"
                          style={
                            {
                              "-webkit-text-security": "disc",
                            } as CSSProperties
                          }
                          {...field}
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="border-gray-600">
                <Button
                  type="submit"
                  disabled={buttonState.disabled}
                  className="w-full leading-[110%] bg-primary hover:bg-primary/80 text-primary-foreground font-semibold"
                >
                  {buttonState.text}
                </Button>
              </div>
            </DialogBody>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
