import { TypeMaterialIconName } from "@/shared/type/Icon.types";

export interface IMenuItem {
  title: string;
  icon: TypeMaterialIconName;
  link: string;
}

export interface IMenu {
  title: string;
  items: IMenuItem[];
}
