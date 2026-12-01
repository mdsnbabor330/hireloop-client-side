import {
  Bell,
  Envelope,
  Gear,
  House,
  LayoutSideContent,
  Magnifier,
  Person,
} from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";

const DashboardSidebar = () => {
  const navItems = [
    { icon: House, label: "Home" },
    { icon: Magnifier, label: "Search" },
    { icon: Bell, label: "Notifications" },
    { icon: Envelope, label: "Messages" },
    { icon: Person, label: "Profile" },
    { icon: Gear, label: "Settings" },
  ];
  const navItemElements = (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => (
        <button
          key={item.label}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm  transition-colors hover:bg-default hover:text-black"
          type="button"
        >
          <item.icon className="size-5" />
          {item.label}
        </button>
      ))}
    </nav>
  );
  return (
    <>
    <aside className="hidden w-60 flex-col gap-3 rounded-xl border border-white/10 bg-[#202020] p-4 text-white lg:flex">
      {navItemElements}
    </aside>
    <Drawer>
      <Button className="lg:hidden">
        <LayoutSideContent />
        Sidebar
      </Button>
      <Drawer.Backdrop>
        <Drawer.Content placement="left">
          <Drawer.Dialog className="bg-black text-white">
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading className="text-white">Navigation</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>{navItemElements}</Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
    </>
    
  );
};

export default DashboardSidebar;
