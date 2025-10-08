import React from "react";
import { PrivyProvider } from "@privy-io/expo";
import { Configs } from "../configs/Configs";

const appId = Configs.PRIVY_APP_ID || "your-privy-app-id";

export default function PrivyProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PrivyProvider appId={appId}>{children}</PrivyProvider>;
}
