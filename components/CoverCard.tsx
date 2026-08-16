"use client";

import { useGetCalls } from "@/hooks/useGetCalls";
import { Call } from "@stream-io/video-react-sdk";

const CoverCard = () => {
  const now = new Date();
  const time = now.toLocaleTimeString("en-NG", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = new Intl.DateTimeFormat("en-NG", {
    dateStyle: "full",
  }).format(now);

  const { upcomingCalls } = useGetCalls();

  return (
    <div className="w-full bg-cover bg-heroImg h-[280px] rounded-md">
      <div className="flex h-full flex-col justify-between max-lg:p-8 max-md:px-5 max-md:py-8 lg:p-11">
        {upcomingCalls[upcomingCalls.length - 1] && (
          <h2 className="glassmorphism  rounded py-2 text-center text-base max-w-[270px] font-normal">
            Upcoming Meeting at:{" "}
            {upcomingCalls[
              upcomingCalls.length - 1
            ]?.state.startsAt?.toLocaleTimeString()}
          </h2>
        )}
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl  font-extrabold lg:text-5xl">{time}</h1>
          <h2 className="font-semibold">{date}</h2>
        </div>
      </div>
    </div>
  );
};

export default CoverCard;
