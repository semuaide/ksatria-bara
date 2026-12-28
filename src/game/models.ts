import * as THREE from "three";

export interface KnightRig {
  root: THREE.Group;
  body: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  weaponPivot: THREE.Group;
  cape: THREE.Group;
  swordLight: THREE.PointLight;
  orbitRoot: THREE.Group;
}

export interface EnemyRig {
  root: THREE.Group;
  body: THREE.Group;
  leftArm?: THREE.Group;
  rightArm?: THREE.Group;
  leftLeg?: THREE.Group;
  rightLeg?: THREE.Group;
  halo?: THREE.Group;
  core?: THREE.Mesh;
  hitMaterials: THREE.MeshStandardMaterial[];
}

export function createSlashTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 256, 128);

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0.0, "rgba(255, 60, 20, 0)");
  grad.addColorStop(0.25, "rgba(230, 57, 70, 0.72)");
  grad.addColorStop(0.65, "rgba(255, 140, 30, 0.95)");
  grad.addColorStop(0.92, "rgba(255, 240, 170, 1)");
  grad.addColorStop(1.0, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 88);
  ctx.quadraticCurveTo(130, 12, 256, 48);
  ctx.quadraticCurveTo(145, 76, 0, 110);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createKnightRig(): KnightRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const crimsonArmor = new THREE.MeshStandardMaterial({
    color: 0xb81d2c,
    roughness: 0.32,
    metalness: 0.72,
  });
  const darkSteel = new THREE.MeshStandardMaterial({
    color: 0x26232d,
    roughness: 0.42,
    metalness: 0.82,
  });
  const goldTrim = new THREE.MeshStandardMaterial({
    color: 0xf0b840,
    roughness: 0.28,
    metalness: 0.88,
  });
  const capeMat = new THREE.MeshStandardMaterial({
    color: 0x8f1220,
    roughness: 0.78,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xff9a2e,
    emissive: 0xff5a12,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.2,
  });

  // Ground shadow disc for crisp readability
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.68, 24),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45, depthWrite: false })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.03;
  root.add(shadowDisc);

  // Subtle hero ring under feet
  const heroRing = new THREE.Mesh(
    new THREE.RingGeometry(0.58, 0.7, 28),
    new THREE.MeshBasicMaterial({ color: 0xff8a2b, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })
  );
  heroRing.rotation.x = -Math.PI / 2;
  heroRing.position.y = 0.04;
  root.add(heroRing);

  // Articulated Legs
  const buildLeg = (xOffset: number): THREE.Group => {
    const hip = new THREE.Group();
    hip.position.set(xOffset, 0.88, 0);

    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.26), darkSteel);
    thigh.position.y = -0.2;
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.29), goldTrim);
    knee.position.set(0, -0.42, 0.02);
    hip.add(knee);

    const greave = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.36, 0.25), crimsonArmor);
    greave.position.y = -0.62;
    greave.castShadow = true;
    hip.add(greave);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.16, 0.38), darkSteel);
    boot.position.set(0, -0.8, 0.06);
    boot.castShadow = true;
    hip.add(boot);

    return hip;
  };

  const leftLeg = buildLeg(-0.2);
  const rightLeg = buildLeg(0.2);
  body.add(leftLeg, rightLeg);

  // Torso group
  const torso = new THREE.Group();
  torso.position.y = 0.9;
  body.add(torso);

  // Waist & Gold Belt
  const waist = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.22, 0.34), darkSteel);
  waist.position.y = 0.1;
  waist.castShadow = true;
  torso.add(waist);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.1, 0.38), goldTrim);
  belt.position.y = 0.12;
  torso.add(belt);

  // Front & back crimson tabard
  const tabardFront = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.05), capeMat);
  tabardFront.position.set(0, -0.14, 0.18);
  torso.add(tabardFront);

  // Sculpted Broad Crimson Cuirass (real shoulders!)
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.56, 0.42), crimsonArmor);
  chest.position.y = 0.48;
  chest.castShadow = true;
  torso.add(chest);

  // Chest trim & glowing ember core
  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.34, 0.46), darkSteel);
  chestPlate.position.y = 0.52;
  torso.add(chestPlate);

  const emberCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), emberMat);
  emberCore.position.set(0, 0.52, 0.24);
  torso.add(emberCore);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.14, 10), goldTrim);
  collar.position.y = 0.78;
  torso.add(collar);

  // Flowing Crimson Cape
  const cape = new THREE.Group();
  cape.position.set(0, 0.74, -0.22);
  const capeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.06), capeMat);
  capeUpper.position.set(0, -0.32, -0.05);
  capeUpper.rotation.x = 0.14;
  capeUpper.castShadow = true;
  cape.add(capeUpper);

  const capeLower = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.55, 0.05), capeMat);
  capeLower.position.set(0, -0.84, -0.14);
  capeLower.rotation.x = 0.22;
  cape.add(capeLower);
  torso.add(cape);

  // Head & Visored Great Helm with Crimson Plume
  const head = new THREE.Group();
  head.position.set(0, 0.96, 0);
  torso.add(head);

  const helm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.44), darkSteel);
  helm.castShadow = true;
  head.add(helm);

  const helmCrown = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.48), crimsonArmor);
  helmCrown.position.y = 0.18;
  head.add(helmCrown);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.08), emberMat);
  visor.position.set(0, 0.02, 0.21);
  head.add(visor);

  const chinGuard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.1), goldTrim);
  chinGuard.position.set(0, -0.14, 0.2);
  head.add(chinGuard);

  // Swept Crimson Plume
  const plumeCrest = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.34), goldTrim);
  plumeCrest.position.set(0, 0.27, -0.02);
  head.add(plumeCrest);

  for (let i = 0; i < 4; i++) {
    const tuft = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.22 - i * 0.02, 0.22),
      i === 0 ? crimsonArmor : capeMat
    );
    tuft.position.set(0, 0.32 - i * 0.06, -0.1 - i * 0.16);
    tuft.rotation.x = -0.32 - i * 0.15;
    head.add(tuft);
  }

  // Articulated Arms & Layered Pauldrons
  const buildArm = (side: -1 | 1): THREE.Group => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.46, 0.68, 0);

    // Multi-layer pauldron
    const pauldronMain = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.36), crimsonArmor);
    pauldronMain.position.set(side * 0.05, 0.06, 0);
    pauldronMain.rotation.z = -side * 0.22;
    pauldronMain.castShadow = true;
    shoulder.add(pauldronMain);

    const pauldronTrim = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.38), goldTrim);
    pauldronTrim.position.set(side * 0.07, -0.04, 0);
    pauldronTrim.rotation.z = -side * 0.22;
    shoulder.add(pauldronTrim);

    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.36, 0.22), darkSteel);
    upperArm.position.set(side * 0.04, -0.22, 0);
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const gauntlet = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.34, 0.24), crimsonArmor);
    gauntlet.position.set(side * 0.04, -0.52, 0.05);
    gauntlet.castShadow = true;
    shoulder.add(gauntlet);

    const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.08, 0.26), goldTrim);
    cuff.position.set(side * 0.04, -0.37, 0.04);
    shoulder.add(cuff);

    return shoulder;
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);
  torso.add(leftArm, rightArm);

  // Blazing Ember Greatsword attached to weaponPivot on right hand
  const weaponPivot = new THREE.Group();
  weaponPivot.position.set(0.06, -0.62, 0.14);
  rightArm.add(weaponPivot);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.42, 8), darkSteel);
  grip.rotation.x = Math.PI / 2;
  weaponPivot.add(grip);

  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), goldTrim);
  pommel.position.z = -0.24;
  weaponPivot.add(pommel);

  const crossguard = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.11, 0.14), goldTrim);
  crossguard.position.z = 0.22;
  weaponPivot.add(crossguard);

  // Broad Obsidian Core + Molten Glowing Edges
  const bladeCore = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 1.52), darkSteel);
  bladeCore.position.z = 1.02;
  bladeCore.castShadow = true;
  weaponPivot.add(bladeCore);

  const bladeEdge = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.035, 1.56), emberMat);
  bladeEdge.position.z = 1.03;
  weaponPivot.add(bladeEdge);

  const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 4), emberMat);
  bladeTip.rotation.x = Math.PI / 2;
  bladeTip.rotation.y = Math.PI / 4;
  bladeTip.position.z = 1.96;
  weaponPivot.add(bladeTip);

  const swordLight = new THREE.PointLight(0xff6b20, 1.8, 5.5);
  swordLight.position.set(0, 0.1, 1.2);
  weaponPivot.add(swordLight);

  // Relic orbit root
  const orbitRoot = new THREE.Group();
  orbitRoot.position.y = 1.1;
  root.add(orbitRoot);

  return {
    root,
    body,
    torso,
    head,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    weaponPivot,
    cape,
    swordLight,
    orbitRoot,
  };
}

export function createEnemyRig(kind: "slime" | "archer" | "golem" | "boss"): EnemyRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const hitMaterials: THREE.MeshStandardMaterial[] = [];

  const shadowRadius = kind === "boss" ? 1.55 : kind === "golem" ? 1.05 : 0.6;
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(shadowRadius, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  if (kind === "slime") {
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x26e6b8,
      emissive: 0x0a6b58,
      emissiveIntensity: 0.7,
      roughness: 0.18,
      metalness: 0.25,
      transparent: true,
      opacity: 0.86,
    });
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xb8fff0,
      emissive: 0x45ffda,
      emissiveIntensity: 1.8,
      roughness: 0.1,
    });
    hitMaterials.push(outerMat, coreMat);

    const shell = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 1), outerMat);
    shell.scale.set(1.08, 0.82, 1.08);
    shell.position.y = 0.52;
    shell.castShadow = true;
    body.add(shell);

    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), coreMat);
    core.position.y = 0.52;
    body.add(core);

    // Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x071a18 });
    const lEye = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.08), eyeMat);
    lEye.position.set(-0.18, 0.58, 0.54);
    const rEye = lEye.clone();
    rEye.position.x = 0.18;
    body.add(lEye, rEye);

    // Crown crystal spikes
    for (let i = 0; i < 3; i++) {
      const spike = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), coreMat);
      spike.scale.set(0.7, 1.6, 0.7);
      spike.position.set((i - 1) * 0.24, 0.96, -0.05);
      spike.rotation.z = (i - 1) * -0.25;
      body.add(spike);
    }

    return { root, body, core, hitMaterials };
  }

  if (kind === "archer") {
    const boneMat = new THREE.MeshStandardMaterial({ color: 0xe2d9c8, roughness: 0.65, metalness: 0.1 });
    const cloakMat = new THREE.MeshStandardMaterial({ color: 0x3b1f47, roughness: 0.85 });
    const bowMat = new THREE.MeshStandardMaterial({
      color: 0x9b5de5,
      emissive: 0x6a2ec7,
      emissiveIntensity: 1.4,
      roughness: 0.3,
    });
    hitMaterials.push(boneMat, cloakMat, bowMat);

    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.16, 0.78, 0);
    const llMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.74, 0.14), boneMat);
    llMesh.position.y = -0.37;
    leftLeg.add(llMesh);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.16, 0.78, 0);
    const rlMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.74, 0.14), boneMat);
    rlMesh.position.y = -0.37;
    rightLeg.add(rlMesh);
    body.add(leftLeg, rightLeg);

    const ribs = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.28), boneMat);
    ribs.position.y = 1.08;
    ribs.castShadow = true;
    body.add(ribs);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.46), cloakMat);
    hood.position.set(0, 1.54, -0.04);
    hood.castShadow = true;
    body.add(hood);

    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.36), boneMat);
    skull.position.set(0, 1.52, 0.04);
    body.add(skull);

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xc77dff });
    const lEye = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.06), eyeMat);
    lEye.position.set(-0.09, 1.55, 0.21);
    const rEye = lEye.clone();
    rEye.position.x = 0.09;
    body.add(lEye, rEye);

    const leftArm = new THREE.Group();
    leftArm.position.set(-0.34, 1.28, 0.12);
    const armMesh = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.46), boneMat);
    armMesh.position.z = 0.22;
    leftArm.add(armMesh);

    const bowArc = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 16, Math.PI * 1.15), bowMat);
    bowArc.position.set(0, 0, 0.45);
    bowArc.rotation.y = Math.PI / 2;
    bowArc.rotation.z = -Math.PI * 0.57;
    leftArm.add(bowArc);
    body.add(leftArm);

    return { root, body, leftArm, leftLeg, rightLeg, hitMaterials };
  }

  if (kind === "golem") {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x322b35, roughness: 0.82, metalness: 0.22 });
    const lavaMat = new THREE.MeshStandardMaterial({
      color: 0xff7b29,
      emissive: 0xff4500,
      emissiveIntensity: 2.0,
      roughness: 0.25,
    });
    hitMaterials.push(stoneMat, lavaMat);

    const leftLeg = new THREE.Group();
    leftLeg.position.set(-0.38, 0.95, 0);
    const ll = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.92, 0.48), stoneMat);
    ll.position.y = -0.46;
    ll.castShadow = true;
    leftLeg.add(ll);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.38, 0.95, 0);
    const rl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.92, 0.48), stoneMat);
    rl.position.y = -0.46;
    rl.castShadow = true;
    rightLeg.add(rl);
    body.add(leftLeg, rightLeg);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.1, 0.84), stoneMat);
    torso.position.y = 1.5;
    torso.castShadow = true;
    body.add(torso);

    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), lavaMat);
    core.position.set(0, 1.54, 0.34);
    body.add(core);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.46, 0.56), stoneMat);
    head.position.set(0, 2.22, 0.08);
    body.add(head);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.1), lavaMat);
    visor.position.set(0, 2.24, 0.34);
    body.add(visor);

    const buildFist = (side: -1 | 1) => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.86, 1.84, 0);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.68, 0.44), stoneMat);
      upper.position.y = -0.32;
      upper.castShadow = true;
      arm.add(upper);

      const fist = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.54, 0.56), stoneMat);
      fist.position.set(0, -0.86, 0.08);
      fist.castShadow = true;
      arm.add(fist);

      const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.58), lavaMat);
      knuckle.position.set(0, -0.96, 0.1);
      arm.add(knuckle);
      return arm;
    };

    const leftArm = buildFist(-1);
    const rightArm = buildFist(1);
    body.add(leftArm, rightArm);

    return { root, body, leftArm, rightArm, leftLeg, rightLeg, core, hitMaterials };
  }

  // BOSS: Flame Warden
  const obsMat = new THREE.MeshStandardMaterial({ color: 0x1b1420, roughness: 0.36, metalness: 0.78 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5b73b, roughness: 0.25, metalness: 0.88 });
  const magmaMat = new THREE.MeshStandardMaterial({
    color: 0xff9f1c,
    emissive: 0xff3c00,
    emissiveIntensity: 2.5,
    roughness: 0.2,
  });
  hitMaterials.push(obsMat, goldMat, magmaMat);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.46, 1.28, 0);
  const bLL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.24, 0.52), obsMat);
  bLL.position.y = -0.62;
  bLL.castShadow = true;
  leftLeg.add(bLL);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.46, 1.28, 0);
  const bRL = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.24, 0.52), obsMat);
  bRL.position.y = -0.62;
  bRL.castShadow = true;
  rightLeg.add(bRL);
  body.add(leftLeg, rightLeg);

  const chest = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.38, 0.92), obsMat);
  chest.position.y = 1.98;
  chest.castShadow = true;
  body.add(chest);

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), magmaMat);
  core.position.set(0, 2.02, 0.44);
  body.add(core);

  const crownHead = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.64, 0.66), obsMat);
  crownHead.position.set(0, 2.96, 0.04);
  crownHead.castShadow = true;
  body.add(crownHead);

  const bossVisor = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.12), magmaMat);
  bossVisor.position.set(0, 2.98, 0.36);
  body.add(bossVisor);

  // Curved Horns
  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.72, 6), goldMat);
    horn.position.set(side * 0.44, 3.38, 0);
    horn.rotation.z = -side * 0.42;
    body.add(horn);
  }

  // Dual Ember Halo behind Boss
  const halo = new THREE.Group();
  halo.position.set(0, 2.45, -0.58);
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.07, 8, 28), magmaMat);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.05, 8, 24), goldMat);
  halo.add(ring1, ring2);
  body.add(halo);

  const leftArm = new THREE.Group();
  leftArm.position.set(-1.05, 2.44, 0);
  const lp = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.62), goldMat);
  lp.position.y = 0.1;
  const la = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.24, 0.44), obsMat);
  la.position.y = -0.58;
  leftArm.add(lp, la);

  const rightArm = new THREE.Group();
  rightArm.position.set(1.05, 2.44, 0);
  const rp = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.62), goldMat);
  rp.position.y = 0.1;
  const ra = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.24, 0.44), obsMat);
  ra.position.y = -0.58;
  // Colossal Molten Greatsword
  const bossBlade = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 2.45), magmaMat);
  bossBlade.position.set(0, -1.1, 1.35);
  const bossGuard = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.16, 0.2), goldMat);
  bossGuard.position.set(0, -1.1, 0.18);
  rightArm.add(rp, ra, bossBlade, bossGuard);

  body.add(leftArm, rightArm);

  const bossLight = new THREE.PointLight(0xff4d00, 2.6, 10);
  bossLight.position.set(0, 2.4, 0.4);
  body.add(bossLight);

  return { root, body, leftArm, rightArm, leftLeg, rightLeg, halo, core, hitMaterials };
}
