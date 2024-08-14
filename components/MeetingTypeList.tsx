"use client";

import { useState } from "react";
import MeetingType from "./MeetingType";
import { useRouter } from "next/navigation";
import Modal from "./Modal";

const MeetingTypeList = () => {
  const router = useRouter();
  const [meetingState, setMeetingState] = useState<
    "isInstantMeeting" | "isJoiningMeeting" | "isScheduleMeeting" | undefined
  >();

  const createMeeting = () => {};
  return (
    <section className=" w-full grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      <MeetingType
        classname="bg-orange-1"
        title="New Meeting"
        description="Start an instant meeting"
        icon="/icons/personal-room.svg"
        handleClick={() => {
          setMeetingState("isInstantMeeting");
        }}
      />
      <MeetingType
        classname="bg-blue-1"
        title="Join Meeting"
        description="Via an invitation link"
        icon="/icons/join-meeting.svg"
        handleClick={() => {
          setMeetingState("isJoiningMeeting");
        }}
      />
      <MeetingType
        classname="bg-purple-1"
        title="Schedule Meeting"
        description="Plan your meeting"
        icon="/icons/schedule-meeting.svg"
        handleClick={() => {
          setMeetingState("isScheduleMeeting");
        }}
      />
      <MeetingType
        classname="bg-yellow-1"
        title="View Recordings"
        description="Check out your recordings"
        icon="/icons/recordings.svg"
        handleClick={() => {
          router.push("/recordings");
        }}
      />
      <Modal
        isOpen={meetingState === "isInstantMeeting"}
        onClose={() => setMeetingState(undefined)}
        title="Start An Instant Meeting"
        buttonText="Start Meeting"
        handleClick={createMeeting}
      />
    </section>
  );
};

export default MeetingTypeList;
