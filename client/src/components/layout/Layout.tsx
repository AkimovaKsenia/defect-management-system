import { ReactNode } from "react";
import styles from "./Layout.module.scss";
import Navigation from "./navigation/Navigation";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className={styles.layout}>
      <Navigation />
      {children}
    </div>
  );
};

export default Layout;
