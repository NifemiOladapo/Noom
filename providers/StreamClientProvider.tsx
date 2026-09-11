"use client";

import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-sdk";
import { ReactNode, useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { tokenProvider } from "../actions/stream.actions";
import Loader from "../components/Loader";

export const StreamVideoProvider = ({ children }: { children: ReactNode }) => {
  const apiKey = process.env.NEXT__PUBLIC__STREAM__API__KEY || "n5t24rwjnwfs";

  const [videoClient, setVideoClient] = useState<StreamVideoClient>();
  const { user, isLoaded } = useUser();

  useEffect(() => {
    // if (!isLoaded || !user) return;
    if (!apiKey) throw new Error("Stream API key missing");

    const client:any = new StreamVideoClient({
      apiKey,
      user: {
        id: user?.id,
        name: user?.username || user?.id,
        image: user?.imageUrl,
      },
      tokenProvider,
    });
    setVideoClient(client);
  }, [user, isLoaded]);

  if (!videoClient) return <Loader />;

  return <StreamVideo client={videoClient}>{children}</StreamVideo>;
};

export default StreamVideoProvider;
