import Image from "next/image";
import Link from "next/link";
import MobileNav from "./Mobilenav";
import { SignedIn, UserButton } from "@clerk/nextjs";

const Navbar = () => {
  return (
    <nav className="flex-between items-center fixed z-50 w-full bg-dark-1 px-6 py-4 lg:px-10">
      <Link href={"/"} className="flex items-center gap-1">
        <Image
          src={"/icons/noom-logo.svg"}
          height={80}
          width={80}
          alt="NOOM LOGO"
        />
        {/* <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          Noom
        </p> */}
      </Link>
      <SignedIn>
        <UserButton />
      </SignedIn>
      <MobileNav />
    </nav>
  );
};
5;

export default Navbar;
