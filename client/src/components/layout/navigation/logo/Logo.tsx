import { MdHome } from "react-icons/md";
import styles from "./Logo.module.scss";
import Link from "next/link";
const Logo = () => {
  return (
    <Link href="/" className={styles.logo}>
      <MdHome />
      {/* <span>Система управления</span> */}
    </Link>
  );
};

export default Logo;
