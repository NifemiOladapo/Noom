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
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex flex-col w-[100%] gap-6 border-none bg-dark-1 px-6 py-9 text-white">
        {image && (
          <div className="flex justify-center">
            <Image alt="image" width={72} height={72} src={image} />
          </div>
        )}
        <h1
          className={cn(
            "text-3xl text-center font-bold leading-[4px2]",
            classname,
          )}
        >
          {title}
        </h1>
        {children}
        <button
          className="bg-blue-1 p-2 focus-visible:ring-0 focus-visible:ring-offset-0 flex items-center justify-center gap-2"
          onClick={handleClick}
        >
          {buttonIcon && (
            <Image alt="button icon" src={buttonIcon} width={13} height={13} />
          )}
          &nbsp;
          {buttonText}
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
