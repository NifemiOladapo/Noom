"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Sidebar from "./Sidebar";
import { usePathname } from "next/navigation";
import { SIDEBAR__LINKS } from "@/constants";
import Link from "next/link";
import { cn } from "@/lib/utils";

const MobileNav = () => {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger>
        <Image
          className="sm:hidden"
          alt="hambuger-menu"
          height={35}
          width={35}
          src={"/icons/hamburger.svg"}
        />
      </SheetTrigger>

      <SheetContent side={"left"} className="bg-dark-1">
        <section className="w-full flex-col flex justify-between bg-dark-1 pt-5 text-white lg:w-[264px] gap-8">
          <div className="flex items-center gap-2">
            <Image
              src={"/icons/noom-logo.svg"}
              height={100}
              width={100}
              alt="NOOM LOGO"
            />
            {/* <p className="text-[26px] font-extrabold text-white">Noom</p> */}
          </div>
          <div className="flex flex-col gap-6">
            {SIDEBAR__LINKS.map((link) => {
              const isActive = pathname === link.route;
              return (
                <SheetClose asChild key={link.label}>
                  <Link
                    key={link.label}
                    className={cn(" rounded-lg flex justify-start p-4 gap-4", {
                      "bg-blue-1": isActive,
                    })}
                    href={link.route}
                  >
                    <Image
                      alt={link.route}
                      src={link.imgUrl}
                      height={20}
                      width={20}
                    />
                    <p className="font-semibold text-lg">{link.label}</p>
                  </Link>
                </SheetClose>
              );
            })}
          </div>
        </section>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
