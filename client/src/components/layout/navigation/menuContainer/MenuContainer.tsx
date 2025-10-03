import Menu from "./Menu";
import { mainMenu, profileMenu } from "./menu.data";

const MenuContainer = () => {
  return (
    <div>
      <Menu menu={mainMenu} />
      <Menu menu={profileMenu} />
    </div>
  );
};

export default MenuContainer;
