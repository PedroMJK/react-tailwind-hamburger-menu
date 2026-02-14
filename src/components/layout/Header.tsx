import Navigation from "./Navigation";
import MenuToggleButton from "./MenuToggleButton";

interface Props {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: Props) => {

  return (
    <header className="bg-gray-900 text-white">
      <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">Logo</h1>

        <MenuToggleButton onClick={onMenuClick} />
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
