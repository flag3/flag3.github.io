import { Color, Mesh, MeshStandardMaterial, type Object3D, ShapeGeometry } from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { ICON_PATHS } from "../icons";

// The model's own dark blue and red, in linear RGB.
const NAVY = new Color(0.044, 0.078, 0.262);
const RED = new Color(0.839, 0.144, 0.072);

const ICONS = [
  {
    color: NAVY,
    node: "link_github",
    path: ICON_PATHS.github,
  },
  {
    color: NAVY,
    node: "link_x",
    path: ICON_PATHS.x,
  },
  {
    color: RED,
    node: "link_youtube",
    path: ICON_PATHS.youtube,
  },
];
const ICON_CANVAS = 24;

// Model units. The plaques are 0.02 wide, 0.021 high and 0.004 deep.
const ICON_SIZE = 0.012;
const PLAQUE_CENTER_Y = 0.0105;
const JUST_ABOVE_PLAQUE = 0.0042;

/** Puts each site's icon on its plaque on the wall. Safe to call twice on a scene. */
export const addLinkIcons = (scene: Object3D) => {
  for (const { color, node, path } of ICONS) {
    const plaque = scene.getObjectByName(node);
    const name = `${node}_icon`;
    if (!plaque || plaque.getObjectByName(name)) {
      continue;
    }
    const { paths } = new SVGLoader().parse(`<svg><path d="${path}"/></svg>`);
    const geometry = new ShapeGeometry(paths.flatMap((shapePath) => shapePath.toShapes()));
    geometry.translate(-ICON_CANVAS / 2, -ICON_CANVAS / 2, 0);
    const icon = new Mesh(geometry, new MeshStandardMaterial({ color, roughness: 0.75 }));
    icon.name = name;
    icon.position.set(0, PLAQUE_CENTER_Y, JUST_ABOVE_PLAQUE);
    // SVG's y axis points down.
    icon.scale.set(ICON_SIZE / ICON_CANVAS, -ICON_SIZE / ICON_CANVAS, 1);
    plaque.add(icon);
  }
};
