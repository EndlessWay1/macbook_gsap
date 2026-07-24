import { Canvas } from "@react-three/fiber";
import { features, featureSequence } from "../constants";
import StudioLights from "./models/StudioLights";
// import useMacbookStore from "../store";
import { Suspense, useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useMacbookStore from "../store";
import { MacBook } from "./models/Macbook";
import { Html } from "@react-three/drei";

const ModelScroll = () => {
  const groupRef = useRef(null);
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const { setTexture } = useMacbookStore();

  // preload video
  useEffect(() => {
    featureSequence.forEach((feat) => {
      const v = document.createElement("video");

      Object.assign(v, {
        src: feat.videoPath,
        muted: true,
        playsInline: true,
        preload: "auto",
        crossOrigin: "anonymous",
      });

      v.load();
    });
  }, []);

  useGSAP(() => {
    // 3D Model Rotation Animation
    const modelTl = gsap.timeline({
      scrollTrigger: {
        trigger: "#f-canvas",
        pin: true,
        scrub: 1,
        start: "top top",
        end: "bottom top",
      },
    });
    // SYNC feature content
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#f-canvas",
        scrub: 1,
        start: "top center",
        end: "bottom top",
      },
    });
    // 3D Spin
    if (groupRef.current) {
      modelTl.to(groupRef.current.rotation, {
        y: Math.PI * 2,
        ease: "power1.inOut",
      });
    }

    features.forEach(({ id }) => {
      if (id == 1) {
        tl.call(() => setTexture(`/videos/feature-${id}.mp4`)).to(`.box${id}`, {
          opacity: 1,
          y: 0,
          delay: 1,
        });
      } else {
        tl.call(() => setTexture(`/videos/feature-${id}.mp4`)).to(`.box${id}`, {
          opacity: 1,
          y: 0,
        });
      }
    });
  }, []);

  return (
    <group ref={groupRef}>
      <Suspense
        fallback={
          <Html>
            <h1 className='text-white text-3xl'>Loading ...</h1>
          </Html>
        }
      >
        <MacBook scale={isMobile ? 0.05 : 0.08} position={[0, -1, 0]} />
      </Suspense>
    </group>
  );
};

function Features() {
  return (
    <section id='features'>
      <h2>See it all in a new light.</h2>

      <div className='absolute inset-0'>
        {features.map(({ id, icon, highlight, text, styles }) => (
          <div key={id} className={`box ${styles} box${id}`}>
            <img src={icon} alt={highlight} />
            <p>
              <span className='text-white'>{highlight}</span>
              {` ${text}`}
            </p>
          </div>
        ))}
      </div>

      <Canvas
        id='f-canvas'
        camera={{ fov: 50, near: 0.1, far: 1000, position: [0, 2, 5] }}
      >
        <StudioLights />
        <ModelScroll />
      </Canvas>
    </section>
  );
}
export default Features;
