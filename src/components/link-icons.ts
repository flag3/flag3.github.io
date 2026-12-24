import { Color, Mesh, MeshStandardMaterial, type Object3D, ShapeGeometry } from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";

// The model's own dark blue and red, in linear RGB.
const NAVY = new Color(0.044, 0.078, 0.262);
const RED = new Color(0.839, 0.144, 0.072);

// Icons from Simple Icons (CC0), drawn on a 24 x 24 canvas.
const ICONS = [
  {
    color: NAVY,
    node: "link_github",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
  {
    color: NAVY,
    node: "link_x",
    path: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  },
  {
    color: RED,
    node: "link_youtube",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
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
