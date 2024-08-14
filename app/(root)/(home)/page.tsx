import CoverCard from "@/components/CoverCard";
import MeetingTypeList from "@/components/MeetingTypeList";

const Home = () => {
  return (
    <section className="flex flex-col size-full gap-10 text-white">
      <CoverCard />
      <MeetingTypeList />
    </section>
  );
};

export default Home;
