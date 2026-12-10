"use client";

import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import BookingModel from "@/app/components/comman/booking-model";

type AppointmentModalContextType = {
    openModal: () => void;
    closeModal: () => void;
};

const AppointmentModalContext = createContext<AppointmentModalContextType | null>(null);

export function AppointmentModalProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const hasAutoOpened = useRef(false);

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);

    useEffect(() => {
        hasAutoOpened.current = false;

        let animationFrame: number | null = null;

        const checkScrollProgress = () => {
            animationFrame = null;

            if (hasAutoOpened.current) return;

            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            if (scrollableHeight <= 0) return;

            const scrollProgress = window.scrollY / scrollableHeight;

            if (scrollProgress >= 0.4) {
                hasAutoOpened.current = true;
                setIsOpen(true);
            }
        };

        const handleScroll = () => {
            if (animationFrame !== null) return;
            animationFrame = window.requestAnimationFrame(checkScrollProgress);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        checkScrollProgress();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (animationFrame !== null) {
                window.cancelAnimationFrame(animationFrame);
            }
        };
    }, [pathname]);

    return (
        <AppointmentModalContext.Provider value={{ openModal, closeModal }}>
            {children}

            {isOpen && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center lg:p-4">
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                        onClick={closeModal}
                    />
                    <BookingModel closeModal={closeModal} />
                </div>
            )}
        </AppointmentModalContext.Provider>
    );
}

export function useAppointmentModal() {
    const context = useContext(AppointmentModalContext);

    if (!context) {
        throw new Error("useAppointmentModal must be used within AppointmentModalProvider");
    }

    return context;
}
