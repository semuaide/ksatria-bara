import * as THREE from "three";

export interface PillarObstacle {
  x: number;
  z: number;
  radius: number;
}

export interface DungeonArena {
  group: THREE.Group;
  pillars: PillarObstacle[];
  halfW: number;
  halfH: number;
  portalBarrier: THREE.Mesh;
  portalLight: THREE.PointLight;
  chestGroup: THREE.Group;
  chestLid: THREE.Group;
  chestBeam: THREE.Mesh;
  update: (time: number, dt: number) => void;
  setRoomCleared: (cleared: boolean, isFinalBoss: boolean) => void;
}

function makeFloorTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#16111a";
  ctx.fillRect(0, 0, 512, 512);

  const tile = 64;
  for (let gy = 0; gy < 8; gy++) {
    for (let gx = 0; gx < 8; gx++) {
      const shade = 24 + ((gx * 17 + gy * 31) % 14);
      ctx.fillStyle = `rgb(${shade + 4}, ${shade}, ${shade + 9})`;
      ctx.fillRect(gx * tile + 3, gy * tile + 3, tile - 6, tile - 6);

      // Subtle stone bevel highlight
      ctx.strokeStyle = "rgba(255, 190, 140, 0.06)";
      ctx.lineWidth = 2;
      ctx.strokeRect(gx * tile + 4, gy * tile + 4, tile - 8, tile - 8);
    }
  }

  // Subtle carved runes on alternate tiles
  ctx.strokeStyle = "rgba(255, 110, 40, 0.14)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) {
    const rx = ((i * 137) % 7) * tile + 32;
    const ry = ((i * 211) % 7) * tile + 32;
    ctx.beginPath();
    ctx.arc(rx, ry, 14, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3.5);
  return tex;
}

function makeBasaltTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#241d29";
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? "#2c2332" : "#1f1824";
    ctx.fillRect(0, y, 256, 29);
    ctx.fillStyle = "#100c14";
    ctx.fillRect(0, y + 29, 256, 3);
  }
  for (let x = 0; x < 256; x += 64) {
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(x, 0, 3, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createDungeonArena(): DungeonArena {
  const group = new THREE.Group();
  const halfW = 11.2;
  const halfH = 9.4;

  const floorTex = makeFloorTexture();
  const basaltTex = makeBasaltTexture();

  // Obsidian Stone Floor
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.72,
    metalness: 0.28,
  });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 2, 0.8, halfH * 2 + 2), floorMat);
  floor.position.y = -0.4;
  floor.receiveShadow = true;
  group.add(floor);

  // Outer Magma Moat below the arena edges
  const magmaMat = new THREE.MeshStandardMaterial({
    color: 0xff6200,
    emissive: 0xff3b00,
    emissiveIntensity: 1.9,
    roughness: 0.3,
  });
  const moat = new THREE.Mesh(new THREE.PlaneGeometry(58, 52), magmaMat);
  moat.rotation.x = -Math.PI / 2;
  moat.position.y = -0.82;
  group.add(moat);

  // Organic Jagged Magma Fissures etched across the obsidian floor
  const fissureMeshes: THREE.Mesh[] = [];
  const fissurePaths: [number, number][][] = [
    [[-8.2, -5.8], [-5.4, -4.1], [-3.8, -2.2], [-1.5, -1.6]],
    [[8.0, -5.4], [5.1, -3.6], [3.2, -2.4], [1.4, -0.9]],
    [[-7.6, 5.6], [-4.8, 4.0], [-2.5, 2.8], [-0.9, 1.4]],
    [[7.8, 5.2], [4.9, 3.5], [2.8, 2.2], [1.1, 1.0]],
    [[-2.2, -6.8], [-0.6, -5.1], [0.8, -4.2], [2.4, -5.6]],
  ];
  const magmaGlowMat = new THREE.MeshBasicMaterial({
    color: 0xff5a12,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  for (const path of fissurePaths) {
    for (let i = 0; i < path.length - 1; i++) {
      const [x1, z1] = path[i];
      const [x2, z2] = path[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1);
      const ang = -Math.atan2(z2 - z1, x2 - x1);
      const mx = (x1 + x2) / 2;
      const mz = (z1 + z2) / 2;

      const coreCrack = new THREE.Mesh(new THREE.PlaneGeometry(len + 0.08, 0.16), magmaMat);
      coreCrack.rotation.x = -Math.PI / 2;
      coreCrack.rotation.z = ang;
      coreCrack.position.set(mx, 0.022, mz);
      group.add(coreCrack);
      fissureMeshes.push(coreCrack);

      const glowCrack = new THREE.Mesh(new THREE.PlaneGeometry(len + 0.25, 0.56), magmaGlowMat);
      glowCrack.rotation.x = -Math.PI / 2;
      glowCrack.rotation.z = ang;
      glowCrack.position.set(mx, 0.015, mz);
      group.add(glowCrack);
    }
  }

  // Carved Basalt Perimeter Walls
  const wallMat = new THREE.MeshStandardMaterial({
    map: basaltTex,
    roughness: 0.78,
    metalness: 0.22,
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xdca43b,
    roughness: 0.35,
    metalness: 0.8,
  });

  // Left & Right Walls
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.2, halfH * 2 + 2.4), wallMat);
    wall.position.set(side * (halfW + 0.9), 1.4, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  }

  // South low parapet (so camera view is never obstructed!)
  const southWall = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 2.4, 0.95, 1.0), wallMat);
  southWall.position.set(0, 0.38, halfH + 0.9);
  southWall.receiveShadow = true;
  group.add(southWall);

  // North Wall split around the Dungeon Portal Gate
  for (const side of [-1, 1]) {
    const segW = halfW - 1.4;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(segW, 3.6, 1.3), wallMat);
    seg.position.set(side * (2.4 + segW / 2), 1.6, -(halfH + 0.9));
    seg.castShadow = true;
    seg.receiveShadow = true;
    group.add(seg);
  }

  // North Portal Archway
  const archTop = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.1, 1.5), wallMat);
  archTop.position.set(0, 3.85, -(halfH + 0.9));
  group.add(archTop);

  const archGold = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.22, 1.62), goldTrimMat);
  archGold.position.set(0, 3.3, -(halfH + 0.9));
  group.add(archGold);

  const portalBarrierMat = new THREE.MeshStandardMaterial({
    color: 0xe63946,
    emissive: 0xc1121f,
    emissiveIntensity: 1.6,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });
  const portalBarrier = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.2), portalBarrierMat);
  portalBarrier.position.set(0, 1.6, -(halfH + 0.6));
  group.add(portalBarrier);

  const portalLight = new THREE.PointLight(0xe63946, 2.2, 9);
  portalLight.position.set(0, 2.0, -(halfH - 0.8));
  group.add(portalLight);

  // 4 Carved Stone Pillars (collidable tactical cover)
  const pillars: PillarObstacle[] = [
    { x: -4.4, z: -3.4, radius: 0.95 },
    { x: 4.4, z: -3.4, radius: 0.95 },
    { x: -4.6, z: 3.6, radius: 0.95 },
    { x: 4.6, z: 3.6, radius: 0.95 },
  ];

  for (const p of pillars) {
    const pGroup = new THREE.Group();
    pGroup.position.set(p.x, 0, p.z);

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.48, 1.72), wallMat);
    base.position.y = 0.24;
    base.castShadow = true;
    base.receiveShadow = true;
    pGroup.add(base);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.74, 3.1, 8), wallMat);
    shaft.position.y = 1.98;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    pGroup.add(shaft);

    const runeBand = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.22, 8), magmaMat);
    runeBand.position.y = 1.85;
    pGroup.add(runeBand);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.4, 1.66), goldTrimMat);
    cap.position.y = 3.65;
    pGroup.add(cap);

    group.add(pGroup);
  }

  // 6 Flickering Flame Braziers
  const flames: { outer: THREE.Mesh; inner: THREE.Mesh; light?: THREE.PointLight; phase: number }[] = [];
  const brazierPositions: [number, number, boolean][] = [
    [-3.4, -7.8, true],
    [3.4, -7.8, true],
    [-6.2, 0.2, true],
    [6.2, 0.2, true],
    [-6.4, 6.8, false],
    [6.4, 6.8, false],
  ];

  const ironMat = new THREE.MeshStandardMaterial({ color: 0x221e28, roughness: 0.45, metalness: 0.85 });
  const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0xff5a12, transparent: true, opacity: 0.85 });
  const flameInnerMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });

  brazierPositions.forEach(([bx, bz, hasLight], idx) => {
    const bg = new THREE.Group();
    bg.position.set(bx, 0, bz);

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 1.25, 6), ironMat);
    stand.position.y = 0.62;
    stand.castShadow = true;
    bg.add(stand);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.28, 0.36, 8), ironMat);
    bowl.position.y = 1.32;
    bg.add(bowl);

    const outer = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), flameOuterMat);
    outer.scale.set(0.9, 1.65, 0.9);
    outer.position.y = 1.78;
    bg.add(outer);

    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), flameInnerMat);
    inner.scale.set(0.8, 1.5, 0.8);
    inner.position.y = 1.72;
    bg.add(inner);

    let light: THREE.PointLight | undefined;
    if (hasLight) {
      light = new THREE.PointLight(0xff7722, 2.4, 13);
      light.position.y = 2.2;
      bg.add(light);
    }

    group.add(bg);
    flames.push({ outer, inner, light, phase: idx * 1.3 });
  });

  // Treasure Pedestal & Chest (rises on room clear)
  const chestGroup = new THREE.Group();
  chestGroup.position.set(0, -1.6, -5.2);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.36, 8), wallMat);
  ped.position.y = 0.18;
  chestGroup.add(ped);

  const chestBase = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.56, 0.74), goldTrimMat);
  chestBase.position.y = 0.62;
  chestBase.castShadow = true;
  chestGroup.add(chestBase);

  const chestLid = new THREE.Group();
  chestLid.position.set(0, 0.9, -0.35);
  const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.28, 0.78), new THREE.MeshStandardMaterial({ color: 0x8f1220, roughness: 0.4, metalness: 0.5 }));
  lidMesh.position.set(0, 0.12, 0.35);
  chestLid.add(lidMesh);
  chestGroup.add(chestLid);

  const chestBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.95, 5.5, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  chestBeam.position.y = 2.8;
  chestBeam.visible = false;
  chestGroup.add(chestBeam);
  group.add(chestGroup);

  // Floating Embers Particle Field
  const emberCount = 110;
  const emberPos = new Float32Array(emberCount * 3);
  const emberSpeeds = new Float32Array(emberCount);
  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * (halfW * 2 + 4);
    emberPos[i * 3 + 1] = Math.random() * 6.5;
    emberPos[i * 3 + 2] = (Math.random() - 0.5) * (halfH * 2 + 4);
    emberSpeeds[i] = 0.45 + Math.random() * 0.9;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute("position", new THREE.BufferAttribute(emberPos, 3));
  const emberPoints = new THREE.Points(
    emberGeo,
    new THREE.PointsMaterial({
      color: 0xff9e3d,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  group.add(emberPoints);

  let chestTargetY = -1.8;

  const setRoomCleared = (cleared: boolean, isFinalBoss: boolean) => {
    if (cleared) {
      portalBarrierMat.color.setHex(0xffd166);
      portalBarrierMat.emissive.setHex(0xffa200);
      portalBarrierMat.opacity = 0.42;
      portalLight.color.setHex(0xffbe0b);
      portalLight.intensity = 3.4;
      chestTargetY = isFinalBoss ? 0.0 : 0.0;
      chestBeam.visible = true;
    } else {
      portalBarrierMat.color.setHex(0xe63946);
      portalBarrierMat.emissive.setHex(0xc1121f);
      portalBarrierMat.opacity = 0.72;
      portalLight.color.setHex(0xe63946);
      portalLight.intensity = 2.0;
      chestTargetY = -1.8;
      chestLid.rotation.x = 0;
      chestBeam.visible = false;
    }
  };

  const update = (time: number, dt: number) => {
    // Animate magma pulse
    magmaMat.emissiveIntensity = 1.65 + Math.sin(time * 2.4) * 0.4;
    for (let i = 0; i < fissureMeshes.length; i++) {
      fissureMeshes[i].position.y = 0.018 + Math.sin(time * 2 + i) * 0.004;
    }

    // Flicker braziers
    for (const f of flames) {
      const s = 1 + Math.sin(time * 11 + f.phase) * 0.16 + Math.cos(time * 17 + f.phase) * 0.08;
      f.outer.scale.set(0.9, 1.55 * s, 0.9);
      f.outer.rotation.y = time * 2.2 + f.phase;
      f.inner.scale.set(0.75, 1.4 * s, 0.75);
      if (f.light) {
        f.light.intensity = 2.2 + Math.sin(time * 13 + f.phase) * 0.55;
      }
    }

    // Rise chest pedestal smoothly
    chestGroup.position.y += (chestTargetY - chestGroup.position.y) * Math.min(1, dt * 6);
    if (chestBeam.visible) {
      chestBeam.rotation.y += dt * 0.9;
      chestLid.rotation.x += (-1.05 - chestLid.rotation.x) * Math.min(1, dt * 5);
    }

    // Float embers upward
    const attr = emberGeo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < emberCount; i++) {
      let y = attr.getY(i) + emberSpeeds[i] * dt;
      const x = attr.getX(i) + Math.sin(time * 1.4 + i) * dt * 0.35;
      if (y > 6.8) {
        y = 0.15;
      }
      attr.setXY(i, x, y);
    }
    attr.needsUpdate = true;
  };

  return {
    group,
    pillars,
    halfW,
    halfH,
    portalBarrier,
    portalLight,
    chestGroup,
    chestLid,
    chestBeam,
    update,
    setRoomCleared,
  };
}
