import { useMemo, useState } from "react";
import AddressContext from "./addressContext";

const STORAGE_PREFIX = "gadget_wrap_addresses";

const getStorageKey = () => {
  try {
    const user = JSON.parse(localStorage.getItem("gadget_wrap_user"));
    return user?.identifier ? `${STORAGE_PREFIX}_${user.identifier}` : `${STORAGE_PREFIX}_guest`;
  } catch {
    return `${STORAGE_PREFIX}_guest`;
  }
};

const loadAddresses = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(getStorageKey()));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const createAddressId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const normalizeDefault = (items, preferredId = null) => {
  if (items.length === 0) return items;

  const hasDefault = items.some((item) => item.isDefault);
  if (!hasDefault) {
    return items.map((item, index) => ({ ...item, isDefault: index === 0 }));
  }

  if (!preferredId) return items;

  return items.map((item) => ({
    ...item,
    isDefault: item.id === preferredId,
  }));
};

export function AddressProvider({ children }) {
  const [addresses, setAddresses] = useState(loadAddresses);

  const persistAddresses = (items) => {
    setAddresses(items);
    localStorage.setItem(getStorageKey(), JSON.stringify(items));
  };

  const addAddress = (payload) => {
    const nextAddress = {
      id: createAddressId(),
      locationType: payload.locationType || "HOME",
      firstName: payload.firstName.trim(),
      lastName: payload.lastName.trim(),
      buildingNo: payload.buildingNo.trim(),
      buildingName: payload.buildingName.trim(),
      streetLocality: payload.streetLocality.trim(),
      area: payload.area.trim(),
      city: payload.city.trim(),
      state: payload.state.trim(),
      pincode: payload.pincode.trim(),
      phone: payload.phone.trim(),
      isDefault: Boolean(payload.isDefault),
    };

    let nextItems = [...addresses, nextAddress];

    if (nextAddress.isDefault || nextItems.length === 1) {
      nextItems = normalizeDefault(nextItems, nextAddress.id);
    }

    persistAddresses(nextItems);
    return nextAddress;
  };

  const updateAddress = (id, payload) => {
    let nextItems = addresses.map((item) => {
      if (item.id !== id) return item;

      return {
        ...item,
        locationType: payload.locationType || item.locationType,
        firstName: payload.firstName.trim(),
        lastName: payload.lastName.trim(),
        buildingNo: payload.buildingNo.trim(),
        buildingName: payload.buildingName.trim(),
        streetLocality: payload.streetLocality.trim(),
        area: payload.area.trim(),
        city: payload.city.trim(),
        state: payload.state.trim(),
        pincode: payload.pincode.trim(),
        phone: payload.phone.trim(),
        isDefault: Boolean(payload.isDefault),
      };
    });

    if (payload.isDefault) {
      nextItems = normalizeDefault(nextItems, id);
    } else if (!nextItems.some((item) => item.isDefault) && nextItems.length > 0) {
      nextItems = normalizeDefault(nextItems, nextItems[0].id);
    }

    persistAddresses(nextItems);
  };

  const deleteAddress = (id) => {
    const nextItems = addresses.filter((item) => item.id !== id);
    persistAddresses(normalizeDefault(nextItems, nextItems[0]?.id ?? null));
  };

  const setDefaultAddress = (id) => {
    persistAddresses(normalizeDefault(addresses, id));
  };

  const getDefaultAddress = () => addresses.find((item) => item.isDefault) || addresses[0] || null;

  const value = useMemo(() => ({
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    getDefaultAddress,
  }), [addresses]);

  return (
    <AddressContext.Provider value={value}>
      {children}
    </AddressContext.Provider>
  );
}
