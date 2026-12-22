(function () {
  const config = {
    sceneModel: "assets/scene_final.glb",
    soundVolume: 0.8,
    showDebug: true,
  };

  console.log("[bundle.js] Starting with config:", config);

  // If using ECS (8th Wall / custom ECS), initialize it when ready
  if (window.ecs && window.ecs.application && window.ecs.application.init) {
    window.ecs.application.init({
      interactionCount: "31",
      lessonStep: "2_sound",
      sceneModel: config.sceneModel,
      doorColor: "#a270ff",
      doorWidth: 1.6,
      doorHeight: 4.4,
      soundVolume: config.soundVolume,
      showDebug: config.showDebug,
    });
    return;
  }

  // Fallback check: verify Three.js + GLTFLoader exist
  if (!window.THREE || !window.THREE.GLTFLoader) {
    console.error("[bundle.js] Missing THREE or THREE.GLTFLoader.");
    return;
  }

  const loader = new window.THREE.GLTFLoader();
  loader.load(
    config.sceneModel,
    function (gltf) {
      console.log("[bundle.js] Loaded model:", config.sceneModel, gltf);
      if (window.scene) {
        window.scene.add(gltf.scene);
      }
    },
    undefined,
    function (err) {
      console.error("[bundle.js] Failed to load model:", config.sceneModel, err);
    }
  );
})();
