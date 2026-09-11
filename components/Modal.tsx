"use client";

import { useAuth, useClerk } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import React from "react";
import { Dialog, DialogContent } from "./ui/dialog";
import Image from "next/image";

interface ModalPropsType {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  classname?: string;
  handleClick?: () => void;
  children?: React.ReactNode;
  buttonText?: string;
  image?: string;
  buttonIcon?: string;
}

const Modal = ({
  isOpen,
  onClose,
  classname,
  children,
  handleClick,
  buttonText,
  image,
  buttonIcon,
  title,
}: ModalPropsType) => {
  const { isLoaded, isSignedIn } = useAuth();
  const { openSignIn } = useClerk();

  const handleButtonClick = () => {
    // Don't do anything until Clerk has finished checking auth
    if (!isLoaded) return;

    // User is not logged in → open Clerk's sign-in modal
    if (!isSignedIn) {
      openSignIn();
      return;
    }

    // User is logged in → execute the original action
    handleClick?.();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex w-[100%] flex-col gap-6 border-none bg-dark-1 px-6 py-9 text-white">
        {image && (
          <div className="flex justify-center">
            <Image alt="image" width={72} height={72} src={image} />
          </div>
        )}

        <h1
          className={cn(
            "text-center text-3xl font-bold",
            classname
          )}
        >
          {title}
        </h1>

        {children}

        <button
          type="button"
          disabled={!isLoaded}
          className="flex items-center justify-center gap-2 bg-blue-1 p-2 focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={handleButtonClick}
        >
          {buttonIcon && (
            <Image
              alt="button icon"
              src={buttonIcon}
              width={13}
              height={13}
            />
          )}

          {buttonText}
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
