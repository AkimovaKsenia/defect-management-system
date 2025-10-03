import { IMenu } from "./menu.interface";

export const mainMenu: IMenu = {
  title: "Меню",
  items: [
    {
      title: "Главная",
      link: "/report",
      icon: "MdBarChart",
    },
    {
      title: "Дефекты",
      link: "/defects",
      icon: "MdBuild",
    },
    {
      title: "Задачи",
      link: "/tasks",
      icon: "MdOutlineTask",
    },
  ],
};

export const profileMenu: IMenu = {
  title: "Данные",
  items: [
    {
      title: "Профиль",
      link: "/profile",
      icon: "MdHome",
    },
  ],
};
