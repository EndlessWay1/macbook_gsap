import { PresentationControls } from "@react-three/drei";
import MacBook16 from "./Macbook-16";
import MacBook14 from "./Macbook-14";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const OFFSET = 5;
const ANI_DUR = 1;

const fadeMeshes = (group, opacity) => {
  if (!group) return;

  group.traverse((child) => {
    if (child.isMesh) {
      child.material.transparent = true;
      gsap.to(child.material, { opacity, duration: ANI_DUR });
    }
  });
};

const moveGroup = (group, x) => {
  if (!group) return;

  gsap.to(group.position, { x, duration: ANI_DUR });
};

function ModelSwitcher({ scale, isMobile }) {
  const smallMacbookRef = useRef();
  const largeMacbookRef = useRef();
  useGSAP(() => {
    // large macbook
    if (scale == 0.08 || scale == 0.05) {
      moveGroup(smallMacbookRef.current, -OFFSET);
      moveGroup(largeMacbookRef.current, 0);

      fadeMeshes(smallMacbookRef.current, 0);
      fadeMeshes(largeMacbookRef.current, 1);
    } else {
      moveGroup(smallMacbookRef.current, 0);
      moveGroup(largeMacbookRef.current, OFFSET);

      fadeMeshes(smallMacbookRef.current, 1);
      fadeMeshes(largeMacbookRef.current, 0);
    }
  }, [scale]);

  const controlsConfig = {
    snap: true,
    speed: 1,
    zoom: 1,
    polar: [-Math.PI, Math.PI],
    azimuth: [-Infinity, Infinity],
    config: { mass: 1, tension: 0, friction: 26 },
  };
  return (
    <>
      <PresentationControls {...controlsConfig}>
        <group ref={largeMacbookRef}>
          <MacBook16 scale={isMobile ? 0.05 : 0.08} />
        </group>
      </PresentationControls>
      <PresentationControls {...controlsConfig}>
        <group ref={smallMacbookRef}>
          <MacBook14 scale={isMobile ? 0.03 : 0.06} />
        </group>
      </PresentationControls>
    </>
  );
}
export default ModelSwitcher;
