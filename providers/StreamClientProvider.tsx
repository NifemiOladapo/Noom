"use client";

import {
  StreamVideo,
  StreamVideoClient,
} from "@stream-io/video-react-sdk";
import { ReactNode, useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { tokenProvider } from "../actions/stream.actions";
import Loader from "../components/Loader";

export const StreamVideoProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const apiKey =
    process.env.NEXT__PUBLIC__STREAM__API__KEY || "n5t24rwjnwfs";

  const [videoClient, setVideoClient] =
    useState<StreamVideoClient | null>(null);

  const { user, isLoaded } = useUser();

  useEffect(() => {
    // Clerk is still checking the user's authentication status
    if (!isLoaded) return;

    // User is not logged in.
    // Don't create a Stream client.
    if (!user) {
      setVideoClient(null);
      return;
    }

    if (!apiKey) {
      throw new Error("Stream API key missing");
    }

    // At this point, user is guaranteed to exist
    const client = new StreamVideoClient({
      apiKey,
      user: {
        id: user.id,
        name: user.username || user.id,
        image: user.imageUrl,
      },
      tokenProvider,
    });

    setVideoClient(client);

    // Clean up the Stream client when the user changes
    // or the provider unmounts.
    return () => {
      client.disconnectUser();
    };
  }, [user, isLoaded, apiKey]);

  // Clerk hasn't finished determining the auth state yet
  if (!isLoaded) {
    return <Loader />;
  }

  // User is not logged in.
  // Render the public app without Stream context.
  if (!user) {
    return <>{children}</>;
  }

  // User is logged in, but Stream client is still initializing
  if (!videoClient) {
    return <Loader />;
  }

  // User is authenticated and Stream is ready
  return (
    <StreamVideo client={videoClient}>
      {children}
    </StreamVideo>
  );
};

export default StreamVideoProvider;