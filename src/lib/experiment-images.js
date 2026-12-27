const HERO_IMAGE = "https://picsum.photos/seed/stemworks-hero/1600/900";

const IMAGES = {
  volcano: "https://picsum.photos/seed/volcano-eruption/800/600",
  crystals: "https://picsum.photos/seed/crystal-growing/800/600",
  "lava-lamp": "https://picsum.photos/seed/lava-lamp/800/600",
  "invisible-ink": "https://picsum.photos/seed/invisible-ink/800/600",
  "rock-candy": "https://picsum.photos/seed/rock-candy/800/600",
  "elephant-toothpaste": "https://picsum.photos/seed/elephant-toothpaste/800/600",
  "density-tower": "https://picsum.photos/seed/density-tower/800/600",
  "balloon-rocket": "https://picsum.photos/seed/balloon-rocket/800/600",
  "egg-drop": "https://picsum.photos/seed/egg-drop/800/600",
  "static-electricity": "https://picsum.photos/seed/static-electricity/800/600",
  "paper-bridge": "https://picsum.photos/seed/paper-bridge/800/600",
  pendulum: "https://picsum.photos/seed/pendulum-wave/800/600",
  "magnetic-slime": "https://picsum.photos/seed/magnetic-slime/800/600",
  "sound-vibrations": "https://picsum.photos/seed/sound-vibrations/800/600",
  "plant-growth": "https://picsum.photos/seed/plant-growth/800/600",
  "leaf-chromatography": "https://picsum.photos/seed/leaf-chromatography/800/600",
  "yeast-balloon": "https://picsum.photos/seed/yeast-balloon/800/600",
  "microscope-cells": "https://picsum.photos/seed/microscope-cells/800/600",
  "seed-germination": "https://picsum.photos/seed/seed-germination/800/600",
  "dna-extraction": "https://picsum.photos/seed/dna-extraction/800/600",
  "water-cycle": "https://picsum.photos/seed/water-cycle/800/600",
  "rock-layers": "https://picsum.photos/seed/rock-layers/800/600",
  "cloud-in-a-jar": "https://picsum.photos/seed/cloud-in-a-jar/800/600",
  erosion: "https://picsum.photos/seed/erosion-model/800/600",
  "tornado-bottle": "https://picsum.photos/seed/tornado-bottle/800/600",
  "bridge-weight": "https://picsum.photos/seed/bridge-weight/800/600",
  "catapult-build": "https://picsum.photos/seed/catapult-build/800/600",
  "water-filter": "https://picsum.photos/seed/water-filter/800/600",
  "solar-system-model": "https://picsum.photos/seed/solar-system-model/800/600",
  "moon-phases": "https://picsum.photos/seed/moon-phases/800/600",
};

export function getExperimentImage(imageKey) {
  return IMAGES[imageKey] || HERO_IMAGE;
}

export { HERO_IMAGE };
