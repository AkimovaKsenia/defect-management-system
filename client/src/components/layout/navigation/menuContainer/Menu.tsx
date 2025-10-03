import { IMenu } from "./menu.interface";
import MenuItem from "./MenuItem";
import styles from "./Menu.module.scss";

interface MenuProps {
  menu: IMenu;
}

const Menu = ({ menu }: MenuProps) => {
  return (
    <div className={styles.main}>
      <div>{menu.title}</div>
      <ul className={styles.ul}>
        {menu.items.map((item) => {
          return <MenuItem item={item} key={item.link} />;
        })}
      </ul>
    </div>
  );
};

export default Menu;
