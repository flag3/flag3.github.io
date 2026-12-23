"use client";

import { Canvas, useLoader } from "@react-three/fiber";
import { Component, type ReactNode, Suspense } from "react";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const MODEL_URL = "/study_diorama.glb";
// The model is about 0.2 m wide, with walls at the back and on the left.
const CAMERA_POSITION = [0.32, 0.3, 0.38] as const;
const MODEL_CENTER_Y = 0.063;

// Keeps the rest of the page usable when WebGL or the model is unavailable.
class DioramaBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override render() {
    return this.state.hasError ? <p>The diorama could not be loaded.</p> : this.props.children;
  }
}

const enableDraco = (loader: GLTFLoader) => {
  loader.setDRACOLoader(new DRACOLoader());
};

const Model = () => {
  const { scene } = useLoader(GLTFLoader, MODEL_URL, enableDraco);

  return <primitive object={scene} position-y={-MODEL_CENTER_Y} />;
};

export const Diorama = () => (
  <div className="aspect-square max-h-[60svh] w-full lg:aspect-auto lg:h-[min(100svh,70vw)] lg:max-h-none lg:flex-1">
    <DioramaBoundary>
      <Canvas
        role="img"
        aria-label="A diorama of a small study with a desk, a bookshelf and a TV"
        frameloop="demand"
        camera={{ position: [...CAMERA_POSITION], fov: 30, near: 0.01, far: 5 }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[2, 4, 3]} intensity={2.5} />
        <Suspense fallback={null}>
          <Model />
        </Suspense>
      </Canvas>
    </DioramaBoundary>
  </div>
);
