import type { MenuItem as MenuItemType } from "../../types/menu";
import MenuItem from "./MenuItem";

interface Props {
  items: MenuItemType[];
}

export default function MenuList({ items }: Props) {
  return (
    <div className="menu-list">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </div>
  );
}