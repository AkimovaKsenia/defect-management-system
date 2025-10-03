import * as MaterialIcons from "react-icons/md";
import { FC } from "react";
import { TypeMaterialIconName } from "@/shared/type/Icon.types";
const MaterialIcon: FC<{ name: TypeMaterialIconName }> = ({ name }) => {
  const IconComponent = MaterialIcons[name];
  if (!IconComponent) {
    return <MaterialIcons.MdDragIndicator />;
  }
  return <IconComponent />;
};

export default MaterialIcon;
