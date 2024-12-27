"use client";

import { useRouter } from "next/navigation";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { icons } from "@/public/assets/icons";

const SuccessModal = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
    const router = useRouter();
    
    const handleClose = () => {
        setIsOpen(false);
        router.push("/affiliates");
    };
    
    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="flex flex-col items-center justify-center text-center space-y-3 p-4 sm:p-10 !rounded-[24px] !max-w-[19rem] sm:!max-w-[35rem]">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-[#4BB543] shadow-[0px_0px_30px_8px_#4BB543BF] flex justify-center items-center">
                    <span>{icons.check}</span>
                </div>
                <DialogHeader className="!text-black !text-center space-y-4">
                    <DialogTitle className="text-base md:text-2xl font-semibold !text-black">Your Registration Has Been Submitted </DialogTitle>
                    <DialogDescription className="text-sm md:text-base font-normal !text-black">
                        Our Staff Will Reach Out To You After Reviewing Your Registration
                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
};

export default SuccessModal;