import { Menu } from "lucide-react"

interface Props {
    onClick: () => void;
}

const MenuToggleButton = ({ onClick }: Props) => {
  return (
    <button
        onClick={onClick}
        className="md:hidden cursor-pointer"
        aria-label="Open menu"
    >
      <Menu size={28} />
    </button>
  )
}

export default MenuToggleButton