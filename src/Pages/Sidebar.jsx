import SidebarOptions from "./Sidecompo/SidebarOptions";

function Sidebar() {
  return (
    <div
      className={`
        bg-linear-to-t from-gradient-start to-gradient-end
        h-full
        relative
        transition-all duration-400 ease-in-out
        w-16
      `}
    >
      {/* Sidebar Content */}
      <div className="p-4 mt-2 font-bold text-black/80">
        <SidebarOptions />
      </div>
    </div>
  );
}

export default Sidebar;
