
import { Check } from "lucide-react";
import type { MenuItem as MenuItemType } from "../../types/menu";
import { useOrder } from "../../context/OrderContext";

interface Props {
  item: MenuItemType;
}

export default function MenuItem({ item }: Props) {
  const { order, addItem } = useOrder();

  const isAdded = order.some(
    (entry) => entry.item.id === item.id
  );

  return (
    <button
      type="button"
      className={`menu-item menu-item-button ${isAdded ? "is-added" : ""}`}
      onClick={() => addItem(item)}
      aria-label={`${isAdded ? "Already added" : "Add"} ${item.name} to your order list`}
    >
      <div className="menu-item-image">
        {item.image ? (
          <img src={item.image} alt={item.name} />
        ) : (
          <div className="menu-image-placeholder">
            <span>Image coming soon</span>
          </div>
        )}
      </div>

      <div className="menu-item-content">
        <div className="menu-item-heading">
          <h3>{item.name}</h3>

          {item.bestseller && (
            <span className="menu-bestseller">
              ★ BESTSELLER
            </span>
          )}
        </div>

        {(item.details || item.description) && (
          <p className="menu-item-description">
            {item.details || item.description}
          </p>
        )}

        {item.price !== undefined && (
          <span className="menu-item-price">
            ₹{item.price}
          </span>
        )}

        <span className="menu-item-action">
          {isAdded ? (
            <>
              <Check size={14} />
              Added to your list
            </>
          ) : (
            "＋ Add to your list"
          )}
        </span>
      </div>
    </button>
  );
}
