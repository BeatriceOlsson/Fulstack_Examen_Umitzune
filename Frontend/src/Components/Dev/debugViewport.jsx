/*import { useEffect, useState } from "react";

Skappades när disagnen fasnade på mobil disagn på dektop.
Innan aktivering tästa först:
¤ Återställ webbläsarzoom med Ctrl+0.
¤ Se till att DevTools inte är i Responsive Design Mode.
¤ Inaktivera tillägg (särskilt extensions som ger de tidigare chrome-extension-felen) och ladda om.

function DebugViewport() {
  const [info, setInfo] = useState({
    innerWidth: typeof window !== "undefined" ? window.innerWidth : 0,
    innerHeight: typeof window !== "undefined" ? window.innerHeight : 0,
    screenWidth: typeof window !== "undefined" ? window.screen.width : 0,
    screenHeight: typeof window !== "undefined" ? window.screen.height : 0,
    dpr: typeof window !== "undefined" ? window.devicePixelRatio : 1,
  });

  useEffect(() => {
    function update() {
      setInfo({
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        dpr: window.devicePixelRatio,
      });
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const boxStyle = {
    position: "fixed",
    right: "0.5rem",
    top: "0.5rem",
    background: "rgba(0,0,0,0.6)",
    color: "white",
    padding: "0.4rem 0.6rem",
    borderRadius: "0.4rem",
    fontSize: "0.8rem",
    zIndex: 9999,
    pointerEvents: "none",
  };

  return (
    <div style={boxStyle} aria-hidden>
      <div>
        inner: {info.innerWidth}×{info.innerHeight}
      </div>
      <div>
        screen: {info.screenWidth}×{info.screenHeight}
      </div>
      <div>dpr: {info.dpr}</div>
    </div>
  );
}

export default DebugViewport;*/
