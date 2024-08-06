import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex-between fixed z-50 w-full bg-dark-1 px-6 py-4 lg:px-10">
      <Link href={"/"} className="flex items-center gap-1">
        <Image
          src={"/icons/Capture.PNG"}
          height={40}
          width={40}
          alt="NOOM LOGO"
        />
        <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          Noom
        </p>
      </Link>
      {
        // clerk user button
      }
    </nav>
  );
};

export default Navbar;
