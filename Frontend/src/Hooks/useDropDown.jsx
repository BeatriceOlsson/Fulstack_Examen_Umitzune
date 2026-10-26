import { useEffect, useRef, useState } from "react";

const useDropDown = (initialState = false) => {
  const [dropDown, setDropDown] = useState(initialState);
  const desktopRef = useRef(null);
  const mobileRef = useRef(null);

  const openClows = (e) => {
    if (e && typeof e.stopPropagation === "function") {
      e.stopPropagation();
    }
    setDropDown((prev) => !prev);
  };

  const closeDropDown = () => setDropDown(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropDown) {
        const clickOutsideDesktopMeny =
          desktopRef.current && !desktopRef.current.contains(event.target);
        const clickOutsideMobileDesktop =
          mobileRef.current && !mobileRef.current.contains(event.target);

        if (clickOutsideDesktopMeny && clickOutsideMobileDesktop) {
          setDropDown(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropDown]);

  return { dropDown, desktopRef, mobileRef, openClows, closeDropDown };
};

export default useDropDown;
