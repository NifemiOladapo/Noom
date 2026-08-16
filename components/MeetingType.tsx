"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface MeetingTypePropsType {
  title: string;
  description: string;
  icon: string;
  handleClick: () => void;
  classname?: string;
}

const MeetingType = ({
  title,
  description,
  icon,
  handleClick,
  classname,
}: MeetingTypePropsType) => {
  return (
    <div
      onClick={handleClick}
      className={cn(
        "px-4 py-6 flex flex-col justify-between w-full xl:max-w-[310px] min-h-[260px] rounded-md cursor-pointer",
        classname
      )}
    >
      <div className="flex-center glassmorphism size-12 rounded-md">
        <Image alt="new meeting" width={27} height={27} src={icon} />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-lg font-noraml">{description}</p>
      </div>
    </div>
  );
};

export default MeetingType;
