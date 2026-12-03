
import type { MenuSection as MenuSectionType } from "../../types/menu";
import MenuList from "./MenuList";

interface Props {
  section: MenuSectionType;
}

export default function MenuSection({ section }: Props) {
  return (
    <section className="menu-subsection" id={section.id}>
      <MenuList items={section.items} />
    </section>
  );
}
