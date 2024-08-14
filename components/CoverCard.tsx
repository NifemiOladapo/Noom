const CoverCard = () => {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = new Intl.DateTimeFormat("en-Us", {
    dateStyle: "full",
  }).format(now);

  return (
    <div className="w-full bg-cover bg-heroImg h-[280px] rounded-md">
      <div className="flex h-full flex-col justify-between max-lg:p-8 max-md:px-5 max-md:py-8 lg:p-11">
        <h2 className="glassmorphism  rounded py-2 text-center text-base max-w-[270px] font-normal">
          Upcoming Meeting at: 12:30 PM
        </h2>
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl  font-extrabold lg:text-5xl">{time}</h1>
          <h2 className="font-semibold">{date}</h2>
        </div>
      </div>
    </div>
  );
};

export default CoverCard;
