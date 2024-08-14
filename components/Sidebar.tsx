"use client";

import { SIDEBAR__LINKS } from "@/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();
  return (
    <section className="w-fit sticky left-0 top-0 h-screen flex-col flex justify-between bg-dark-1 pt-28 p-6 text-white max-sm:hidden lg:w-[264px]">
      <div className="flex flex-col gap-6">
        {SIDEBAR__LINKS.map((link) => {
          const isActive = pathname === link.route;
          return (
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
              <p className="font-semibold text-xl max-lg:hidden">
                {link.label}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Sidebar;
