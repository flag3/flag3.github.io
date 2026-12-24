"use client";

import { Canvas, type ThreeEvent, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  Component,
  type ReactNode,
  type RefObject,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Box3, MathUtils, type Mesh, type MeshStandardMaterial, Object3D, Vector3 } from "three";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { useRouter } from "waku/router/client";
import { type Destination, DESTINATIONS } from "../data";
import { type Lang, localizePath, STRINGS } from "../i18n";
import { addLinkIcons } from "./link-icons";

const MODEL_URL = "/study_diorama.glb";
// Model units. At every angle in the follow range the island is centered on this
// height, and at most 0.272 across.
const ISLAND_CENTER_Y = 0.068;
const VIEW_SIZE = 0.29;
// Keeps the island clear of the header and footer. Also used by diorama-glow.
const CHROME_HEIGHT = 112;

const CAMERA_DISTANCE = 1;
const REST_AZIMUTH = MathUtils.degToRad(45);
const REST_ELEVATION = MathUtils.degToRad(35.26);
const FOLLOW_AZIMUTH = MathUtils.degToRad(4);
const FOLLOW_ELEVATION = MathUtils.degToRad(3);
const FOLLOW_SPEED = 4;
const SETTLED = 0.001;
// The first frame after a pause reports the whole pause as its delta.
const MAX_FRAME_SECONDS = 1 / 30;

const LAMP_TARGET = new Object3D();
LAMP_TARGET.position.set(-0.01, 0.057, -0.045);
LAMP_TARGET.updateMatrixWorld();

// Keeps the rest of the page usable when WebGL or the model is unavailable.
class DioramaBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

// Objects that give off light at night, and how strongly they glow.
const GLOW_BY_NODE = new Map([
  ["about_handheld_screen", 0.35],
  ["desk_lamp_bulb", 3],
  ["tools_pc_screen", 0.9],
  ["video_tv_screen", 0.6],
]);

const DESTINATION_BY_NODE = new Map<string, Destination>([
  ["about_handheld", "about"],
  ["blog_notebook", "blog"],
  ["link_github", "github"],
  ["link_x", "x"],
  ["link_youtube", "youtube"],
  ["pdf_bookshelf", "pdfs"],
  ["pdf_desk_book", "pdfs"],
  ["tools_pc", "tools"],
  ["video_tv", "videos"],
]);
const HOVER_GLOW = 0.35;

const findLinked = (object: Object3D | null): Object3D | null =>
  !object || DESTINATION_BY_NODE.has(object.name) ? object : findLinked(object.parent);

const enableDraco = (loader: GLTFLoader) => {
  loader.setDRACOLoader(new DRACOLoader());
};

type LitMesh = Mesh<Mesh["geometry"], MeshStandardMaterial>;

const isLitMesh = (object: Object3D): object is LitMesh => (object as Mesh).isMesh;

const lightForNight = (scene: Object3D) => {
  scene.traverse((object) => {
    if (!isLitMesh(object)) {
      return;
    }
    const glow = GLOW_BY_NODE.get(object.name);
    object.receiveShadow = true;
    object.castShadow = glow === undefined;
    if (glow !== undefined || findLinked(object)) {
      // Materials are shared between objects, so only this copy may glow.
      const material = object.material.clone();
      material.emissive.copy(material.color);
      material.emissiveIntensity = glow ?? 0;
      object.material = material;
    }
  });
};

const setHoverGlow = (linked: Object3D, isHovered: boolean) => {
  linked.traverse((object) => {
    if (isLitMesh(object)) {
      const glow = GLOW_BY_NODE.get(object.name) ?? 0;
      object.material.emissiveIntensity = isHovered ? glow + HOVER_GLOW : glow;
    }
  });
};

// Rests at an isometric view and leans slightly toward the cursor.
const CameraRig = () => {
  const invalidate = useThree((state) => state.invalidate);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const lookToward = (x: number, y: number) => {
      if (target.current.x === x && target.current.y === y) {
        return;
      }
      target.current = { x, y };
      invalidate();
    };
    const rest = () => lookToward(0, 0);
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) {
        return;
      }
      lookToward(
        (event.clientX / window.innerWidth) * 2 - 1,
        1 - (event.clientY / window.innerHeight) * 2,
      );
    };

    window.addEventListener("pointermove", follow);
    document.documentElement.addEventListener("pointerleave", rest);
    reducedMotion.addEventListener("change", rest);
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", rest);
      reducedMotion.removeEventListener("change", rest);
    };
  }, [invalidate]);

  useFrame(({ camera, size }, delta) => {
    const goal = target.current;
    const seconds = Math.min(delta, MAX_FRAME_SECONDS);
    const eased = {
      x: MathUtils.damp(current.current.x, goal.x, FOLLOW_SPEED, seconds),
      y: MathUtils.damp(current.current.y, goal.y, FOLLOW_SPEED, seconds),
    };
    const isSettled = Math.hypot(goal.x - eased.x, goal.y - eased.y) < SETTLED;
    current.current = isSettled ? goal : eased;

    const azimuth = REST_AZIMUTH + current.current.x * FOLLOW_AZIMUTH;
    const elevation = REST_ELEVATION + current.current.y * FOLLOW_ELEVATION;
    camera.position.setFromSphericalCoords(CAMERA_DISTANCE, Math.PI / 2 - elevation, azimuth);
    camera.position.y += ISLAND_CENTER_Y;
    camera.lookAt(0, ISLAND_CENTER_Y, 0);
    camera.zoom = Math.min(size.width, size.height - CHROME_HEIGHT) / VIEW_SIZE;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    if (!isSettled) {
      invalidate();
    }
  });

  return null;
};

type RoomProps = {
  hovered: Object3D | null;
  labelRef: RefObject<HTMLSpanElement | null>;
  onHover: (linked: Object3D | null) => void;
  onOpen: (destination: Destination) => void;
};

const Room = ({ hovered, labelRef, onHover, onOpen }: RoomProps) => {
  const { scene } = useLoader(GLTFLoader, MODEL_URL, enableDraco);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    addLinkIcons(scene);
    lightForNight(scene);
  }, [scene]);

  useLayoutEffect(() => {
    if (!hovered) {
      return;
    }
    setHoverGlow(hovered, true);
    invalidate();
    return () => {
      setHoverGlow(hovered, false);
      invalidate();
    };
  }, [hovered, invalidate]);

  // Keeps the label on top of its object while the view leans.
  useFrame(({ camera, size }) => {
    if (!hovered || !labelRef.current) {
      return;
    }
    const box = new Box3().setFromObject(hovered);
    const top = box.getCenter(new Vector3()).setY(box.max.y).project(camera);
    const x = ((top.x + 1) / 2) * size.width;
    const y = ((1 - top.y) / 2) * size.height;
    labelRef.current.style.translate = `calc(${x}px - 50%) calc(${y}px - 150%)`;
  });

  const hover = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onHover(findLinked(event.object));
  };
  const open = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    const destination = DESTINATION_BY_NODE.get(findLinked(event.object)?.name ?? "");
    if (destination) {
      onHover(null);
      onOpen(destination);
    }
  };

  return (
    <>
      <primitive
        object={scene}
        onClick={open}
        onPointerMove={hover}
        onPointerOut={() => onHover(null)}
      />
      {/* Desk lamp. Nothing in the room moves, so its shadows are drawn only once. */}
      <spotLight
        angle={1.15}
        castShadow
        color="#ffb765"
        intensity={0.022}
        penumbra={1}
        position={[-0.037, 0.089, -0.066]}
        shadow-autoUpdate={false}
        shadow-bias={-0.002}
        shadow-camera-far={0.5}
        shadow-camera-near={0.004}
        shadow-mapSize={[1024, 1024]}
        shadow-needsUpdate
        shadow-normalBias={0.001}
        shadow-radius={6}
        target={LAMP_TARGET}
      />
      {/* The lamp's warmth, bounced around the room */}
      <pointLight color="#ffb765" intensity={0.014} position={[0.005, 0.12, -0.01]} />
      {/* Monitor and television */}
      <pointLight color="#b9d77a" intensity={0.004} position={[0.022, 0.09, -0.03]} />
      <pointLight color="#c4dd72" intensity={0.006} position={[-0.072, 0.058, 0.09]} />
    </>
  );
};

type DioramaProps = {
  /** Makes room for the panel on wide screens. */
  isAside: boolean;
  lang: Lang;
};

export const Diorama = ({ isAside, lang }: DioramaProps) => {
  const { push } = useRouter();
  const [hovered, setHovered] = useState<Object3D | null>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const { diorama, objects } = STRINGS[lang];
  const destination = hovered && DESTINATION_BY_NODE.get(hovered.name);

  const open = (name: Destination) => {
    const target = DESTINATIONS[name];
    if (target.startsWith("/")) {
      void push(localizePath(lang, target));
    } else {
      window.location.assign(target);
    }
  };

  return (
    <div
      className={`diorama-glow absolute inset-0 transition-[translate] duration-300 motion-reduce:transition-none ${isAside ? "lg:landscape:-translate-x-[18%]" : ""} ${destination ? "cursor-pointer" : ""}`}
    >
      <DioramaBoundary
        fallback={<p className="absolute inset-0 grid place-items-center">{diorama.failed}</p>}
      >
        <Canvas
          role="img"
          aria-label={diorama.label}
          frameloop="demand"
          shadows
          orthographic
          camera={{ near: 0.1, far: 2 }}
        >
          <hemisphereLight args={["#8fa4e8", "#4a3a5c", 1.1]} />
          <directionalLight color="#9db2ff" intensity={0.7} position={[2, 4, 3]} />
          <CameraRig />
          <Suspense fallback={null}>
            <Room hovered={hovered} labelRef={labelRef} onHover={setHovered} onOpen={open} />
          </Suspense>
        </Canvas>
      </DioramaBoundary>
      <span
        ref={labelRef}
        aria-hidden="true"
        hidden={!destination}
        className="pointer-events-none absolute top-0 left-0 rounded bg-paper px-2 py-1 font-dot whitespace-nowrap text-night"
      >
        {destination && objects[destination]}
      </span>
    </div>
  );
};
