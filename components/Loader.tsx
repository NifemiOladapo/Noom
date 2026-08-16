import Image from "next/image";
const Loader = () => {
  return (
    <div className="flex items-center justify-center h-[80dvh] w-full">
      <Image alt="loader" src={"/icons/home.svg"} height={55} width={55} />
    </div>
  );
};

export default Loader;
