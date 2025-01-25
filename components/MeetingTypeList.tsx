"use client";

import { useState } from "react";
import MeetingType from "./MeetingType";
import { useRouter } from "next/navigation";
import Modal from "./Modal";
import { Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useUser } from "@clerk/nextjs";
import { log } from "console";
import ReactDatePicker from "react-datepicker";
import { Input } from "./ui/input";

const MeetingTypeList = () => {
  const router = useRouter();
  const [meetingState, setMeetingState] = useState<
    "isInstantMeeting" | "isJoiningMeeting" | "isScheduleMeeting" | undefined
  >();
  const [values, setValues] = useState({
    dateTime: new Date(),
    description: "",
    link: "",
  });
  const [callDetails, setCallDetails] = useState<Call>();

  const client = useStreamVideoClient();
  const { user } = useUser();
  const createMeeting = async () => {
    if (!client || !user) return;
    try {
      if (!values.dateTime) return;

      const id = crypto.randomUUID();
      const call = client.call("default", id);
      if (!call) throw new Error("Failed to create call");
      const startsAt =
        values.dateTime.toISOString() || new Date(Date.now()).toISOString();
      const description = values.description || "Instant Meeting";

      await call.getOrCreate({
        data: { starts_at: startsAt, custom: { description } },
      });
      setCallDetails(call);
      if (!values.description) {
        router.push(`/meeting/${call.id}`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const meetingLink = `${
    process.env.NEXT__PUBLIC__BASE__URL || "https://nifnix-noom.netlify.app"
  }/meeting/${callDetails?.id}`;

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
      {!callDetails ? (
        <Modal
          buttonText="Schedule Meeting"
          isOpen={meetingState === "isScheduleMeeting"}
          onClose={() => setMeetingState(undefined)}
          title="Create Meeting"
          handleClick={createMeeting}
        >
          <div className="flex flex-col gap-2 5">
            <label className="text-base text-normal leading-[22px] text-sky-100">
              Add a description
            </label>
            <textarea
              className="border-none bg-dark-2 focus-visible:ring-0 p-1 outline-none border-0 focus-visible-ring-offset-0"
              onChange={(e) =>
                setValues({ ...values, description: e.target.value })
              }
            ></textarea>
            <label className="text-base text-normal leading-[22px] text-sky-100">
              Select date and time
            </label>
            <ReactDatePicker
              selected={values.dateTime}
              onChange={(date) => setValues({ ...values, dateTime: date! })}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              timeCaption="time"
              dateFormat={"MMM d, yyyy h:mm aa"}
              className="w-full rounded bg-dark-2 p-2 focus:outline-none"
            />
          </div>
        </Modal>
      ) : (
        <Modal
          isOpen={meetingState === "isScheduleMeeting"}
          onClose={() => setMeetingState(undefined)}
          buttonText="Copy Meeting Link"
          title="Meeting Created"
          classname="text-center"
          handleClick={() => {
            navigator.clipboard.writeText(meetingLink);
          }}
          image="/icons/checked.svg"
          buttonIcon="/icons/copy.svg"
        />
      )}

      <Modal
        isOpen={meetingState === "isInstantMeeting"}
        onClose={() => setMeetingState(undefined)}
        title="Start An Instant Meeting"
        buttonText="Start Meeting"
        handleClick={createMeeting}
      />

      <Modal
        isOpen={meetingState === "isJoiningMeeting"}
        onClose={() => setMeetingState(undefined)}
        title="Start The Link Here"
        buttonText="Join Meeting"
        handleClick={() => {
          router.push(values.link);
        }}
      >
        <Input
          onChange={(e) => setValues({ ...values, link: e.target.value })}
          placeholder="Meeting Link"
          className="border-none bg-dark-2 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </Modal>
    </section>
  );
};

export default MeetingTypeList;
