import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: Props) => {
  // Ref used to detect outside clicks
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Handles click outside to close sidebar
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!sidebarRef.current?.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClick);
    }

    // Cleanup listener to avoid memory leaks
    return () =>
      document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sliding sidebar panel */}
      <aside
        role="dialog"
        aria-modal="true"
        ref={sidebarRef}
        className={`fixed inset-y-0 left-0 w-64 bg-gray-800 text-white p-6
                    transition-transform duration-300 md:hidden z-50
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Top bar inside sidebar */}
        <div className="flex items-center justify-end">
    
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex p-2 hover:bg-gray-700 rounded cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col pt-2 gap-4">
          <a href="/" className="flex hover:text-blue-400 hover:bg-gray-200 hover:font-semibold w-full rounded py-2 justify-center">Home</a>
          <a href="/" className="flex hover:text-blue-400 hover:bg-gray-200 hover:font-semibold w-full rounded py-2 justify-center">About</a>
          <a href="/" className="flex hover:text-blue-400 hover:bg-gray-200 hover:font-semibold w-full rounded py-2 justify-center">Services</a>
          <a href="/" className="flex hover:text-blue-400 hover:bg-gray-200 hover:font-semibold w-full rounded py-2 justify-center">Contact</a>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
