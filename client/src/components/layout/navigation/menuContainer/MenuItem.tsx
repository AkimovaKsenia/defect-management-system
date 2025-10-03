"use client";
import MaterialIcon from "@/components/ui/MaterialIcon";
import { IMenuItem } from "./menu.interface";
import cn from "classnames";
import styles from "./MenuItem.module.scss";
import { usePathname } from "next/navigation";
import Link from "next/link";

const MenuItem = ({ item }: { item: IMenuItem }) => {
  const pathname = usePathname();
  const isActive = pathname === item.link;
  console.log(isActive);
  return (
    <li className={cn({ [styles.active]: isActive })}>
      <Link href={item.link}>
        <MaterialIcon name={item.icon} />
        <span>{item.title}</span>
      </Link>
    </li>
  );
};

export default MenuItem;
