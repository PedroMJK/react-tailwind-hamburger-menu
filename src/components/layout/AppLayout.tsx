import { useEffect, useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

const AppLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)


    const openSidebar = () => setIsSidebarOpen(true);
    const closeSidebar = () => setIsSidebarOpen(false);

    // Handles ESC key to close sidebar when open
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeSidebar();
        };

        if (isSidebarOpen) {
            document.addEventListener("keydown", handleKeyDown);
        }

        // Cleanup to prevent memory leaks
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isSidebarOpen]);

    return (
        <>
            <Header onMenuClick={openSidebar} />

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
            />

            <main className="flex-1 grid place-items-center font-semibold text-xl">Main Context</main>
        </>
    )

}

export default AppLayout;