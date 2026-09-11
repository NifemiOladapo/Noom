import StreamVideoProvider from "@/providers/StreamClientProvider";
import { ReactNode } from "react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NOOM",
  description: "Video Calling App",
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main>
      <StreamVideoProvider>{children}</StreamVideoProvider>
    </main>
  );
};

export default RootLayout;
