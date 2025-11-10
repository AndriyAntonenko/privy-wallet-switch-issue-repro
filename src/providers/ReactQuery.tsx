"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ReactQueryStreamedHydration } from "@tanstack/react-query-next-experimental";
import type * as React from "react";
import superjson from "superjson";
import { hashFn, structuralSharing } from "wagmi/query";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        structuralSharing: structuralSharing,
        queryKeyHashFn: hashFn,
        retry: 3,
        retryDelay: (count) => {
          return ~~(1 << count) * 1000;
        },
        // With SSR, we usually want to set some default staleTime
        // above 0 to avoid refetching immediately on the client
        staleTime: 5000
      },
      mutations: {
        onError: (error) => {
          // handle toast for specific errors
          console.error("Mutation error:", error);
        }
      }
    }
  });
}

let browserQueryClient: QueryClient | undefined;

export function getQueryClient() {
  if (typeof window === "undefined") {
    // Server: always make a new query client
    return makeQueryClient();
  }
  // Browser: make a new query client if we don't already have one
  // This is very important so we don't re-make a new client if React
  // supsends during the initial render. This may not be needed if we
  // have a suspense boundary BELOW the creation of the query client
  if (!browserQueryClient) browserQueryClient = makeQueryClient();
  return browserQueryClient;
}

export function ReactQueryProvider(props: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  // NOTE: Avoid useState when initializing the query client if you don't
  //       have a suspense boundary between this and the code that may
  //       suspend because React will throw away the client on the initial
  //       render if it suspends and there is no boundary

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryStreamedHydration transformer={superjson}>
        {props.children}
      </ReactQueryStreamedHydration>
      <ReactQueryDevtools buttonPosition="bottom-left" />
    </QueryClientProvider>
  );
}
