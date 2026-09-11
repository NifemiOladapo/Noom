import Image from "next/image";
import Link from "next/link";
import MobileNav from "./Mobilenav";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nextjs";

const Navbar = () => {
  return (
    <nav className="flex-between items-center fixed z-50 w-full bg-dark-1 px-6 py-4 lg:px-10">
      <Link href="/" className="flex items-center gap-1">
        <Image
          src="/icons/noom-logo.svg"
          height={80}
          width={80}
          alt="NOOM LOGO"
        />
        {/* <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          Noom
        </p> */}
      </Link>

      <div className="flex items-center gap-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button
              type="button"
              className="rounded-md bg-blue-1 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Sign In
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton />
        </SignedIn>

        <MobileNav />
      </div>
    </nav>
  );
};

export default Navbar;