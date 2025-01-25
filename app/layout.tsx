import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "react-datepicker/dist/react-datepicker.css";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NOOM",
  description: "Video Calling App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <ClerkProvider>
        <body className="bg-dark-2">{children}</body>
      </ClerkProvider>
    </html>
  );
}
