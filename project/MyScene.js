import { CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFappearance } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./objects/MySphere.js";
import { MyPanorama } from "./objects/MyPanorama.js";
import { MyBuilding } from "./objects/MyBuilding.js";
import { MyUnitCube } from "./objects/MyUnitCube.js";
import { MyCircle } from "./objects/MyCircle.js";
import { MyForest } from "./objects/MyForest.js";
import { MyTree } from "./objects/MyTree.js";
import { MyCone } from "./objects/MyCone.js";
import { MyPyramid } from "./objects/MyPyramid.js";
import { MyHeli } from "./objects/MyHeli.js";
import { MyCylinder } from "./objects/MyCylinder.js";
import { MyParallelepiped } from "./objects/MyParallelepiped.js";
import { MyFire } from "./objects/MyFire.js";
import { MyLake } from "./objects/MyLake.js";

/**
 * MyScene - Integração completa: Panorama 360º + Edifício dos Bombeiros + Helicóptero
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
    
    // Propriedades necessárias para a interface (mesmo que não usadas)
    this.cameraSpeed = 1.0;
    this.cameraRotationSpeed = 0.1;
    
    // Propriedades para teclas F12, etc.
    this.F12 = false;
  }
    init(application) {
    super.init(application);

    // Store app start time for shader animations
    this.appStartTime = Date.now();

    this.initCameras();
    this.initLights();

    // Background color - escuro
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    // Initialize objects
    this.axis = new CGFaxis(this, 10);
    
    // Texturas
    this.panoramaTexture = new CGFtexture(this, "textures/panorama.jpg");
    this.windowTexture = new CGFtexture(this, "textures/window.jpg");
    this.signTexture = new CGFtexture(this, "textures/bombeiros.jpg");
    
    // Criar panorama (fundo 360º)
    this.panorama = new MyPanorama(this, this.panoramaTexture);
    
    // Criar plano "infinito" da cena (chão com relva)
    this.plane = new MyPlane(this, 50, 0, 50, 0, 50); // 50 divisões, textura repetida 50x50
    
    // Material do plano (relva) - usar cor verde se não tiver textura
    this.planeMaterial = new CGFappearance(this);
    this.planeMaterial.setAmbient(0.2, 0.4, 0.1, 1);   // Verde escuro
    this.planeMaterial.setDiffuse(0.3, 0.6, 0.2, 1);   // Verde médio
    this.planeMaterial.setSpecular(0.05, 0.1, 0.05, 1); // Pouco brilho
    this.planeMaterial.setShininess(5);
    this.planeMaterial.setTextureWrap('REPEAT', 'REPEAT');
    
    // Tentar carregar textura de relva (se existir)
    try {
      this.grassTexture = new CGFtexture(this, "textures/grass.jpg");
      this.planeMaterial.setTexture(this.grassTexture);
    } catch (e) {
      // Se não existir grass.jpg, usar só cor verde
      console.log("Textura grass.jpg não encontrada, usando cor verde");
    }
    
    // Criar edifício dos bombeiros com janelas menores
    this.building = new MyBuilding(this, {
      totalWidth: 20,           // Aumentado para janelas ficarem proporcionais
      sideFloors: 3,           // 3 andares nos módulos laterais
      windowsPerFloor: 2,      // 2 janelas por andar (menos janelas = menores)
      windowTexture: this.windowTexture,
      signTexture: this.signTexture
    });

    // Criar helicóptero no heliporto do edifício (base pousada no heliporto)
    // Edifício está em (-15, 0, -15), heliporto no topo do módulo central
    // Ajustar Y para que a base do helicóptero toque no heliporto
    this.helicopter = new MyHeli(this, -15, 12.2, -15); // Base pousada no heliporto (Y ajustado para 12.2)

    // Criar floresta massiva e densa para parecer natural
    this.forests = [];
    
    // Grid de florestas densas cobrindo quase todo o terreno
    const forestConfigs = [
      // Florestas grandes e densas
      { rows: 8, cols: 12, width: 15, depth: 12 },
      { rows: 7, cols: 10, width: 12, depth: 14 },
      { rows: 9, cols: 11, width: 14, depth: 10 },
      { rows: 6, cols: 13, width: 16, depth: 11 },
      { rows: 10, cols: 9, width: 13, depth: 15 },
      { rows: 8, cols: 14, width: 18, depth: 13 },
      
      // Florestas médias para preencher espaços
      { rows: 5, cols: 8, width: 10, depth: 8 },
      { rows: 6, cols: 9, width: 11, depth: 9 },
      { rows: 7, cols: 7, width: 9, depth: 10 },
      { rows: 5, cols: 10, width: 12, depth: 7 },
      { rows: 8, cols: 6, width: 8, depth: 11 },
      { rows: 6, cols: 11, width: 13, depth: 8 },
      
      // Florestas pequenas para detalhes
      { rows: 4, cols: 6, width: 7, depth: 6 },
      { rows: 5, cols: 5, width: 6, depth: 7 },
      { rows: 3, cols: 7, width: 8, depth: 5 },
      { rows: 4, cols: 8, width: 9, depth: 6 }
    ];
      // Criar florestas com configurações variadas
    for (let config of forestConfigs) {
      this.forests.push(new MyForest(this, config.rows, config.cols, config.width, config.depth));
    }    // Lago
    this.lake = new MyLake(this, {
      radius: 12,
      segments: 28,
      irregularity: 0.15,
      position: { x: 30, y: 0, z: 35 }, 
      waterLevel: 0.1 
    });    // Criar focos de incêndio na floresta
    this.fires = [];    // Adicionar vários focos de incêndio com diferentes tamanhos e intensidades
    // Large main fire - most dramatic but not taller than trees
    this.fires.push(new MyFire(this, {
      fireRadius: 4.5,      // Very wide
      flameHeight: 2.2,     // Much shorter - about half tree height
      numFlames: 25,        // Many flames
      intensity: 1.8
    }));
    
    // Second major fire
    this.fires.push(new MyFire(this, {
      fireRadius: 3.8,      // Wide
      flameHeight: 2.0,     // Shorter
      numFlames: 22,        // Many flames
      intensity: 1.6
    }));
    
    // Third major fire
    this.fires.push(new MyFire(this, {
      fireRadius: 3.2,      // Wide
      flameHeight: 1.8,     // Much shorter
      numFlames: 18,        // More flames
      intensity: 1.4
    }));
    
    // Medium fires for spreading effect
    this.fires.push(new MyFire(this, {
      fireRadius: 2.5,
      flameHeight: 1.6,     // Ground level fire
      numFlames: 15,
      intensity: 1.2
    }));
    
    this.fires.push(new MyFire(this, {
      fireRadius: 2.8,
      flameHeight: 1.7,
      numFlames: 16,
      intensity: 1.1
    }));
    
    this.fires.push(new MyFire(this, {
      fireRadius: 2.2,
      flameHeight: 1.5,
      numFlames: 12,
      intensity: 1.0
    }));
    
    // Smaller fires for realistic spread
    this.fires.push(new MyFire(this, {
      fireRadius: 1.8,
      flameHeight: 1.3,     // Low flames
      numFlames: 10,
      intensity: 0.9
    }));
    
    this.fires.push(new MyFire(this, {
      fireRadius: 2.0,
      flameHeight: 1.4,
      numFlames: 11,
      intensity: 0.8
    }));
    
    // Additional small fires for more dramatic effect
    this.fires.push(new MyFire(this, {
      fireRadius: 1.5,
      flameHeight: 1.2,     // Very low flames
      numFlames: 8,
      intensity: 0.7
    }));
    
    this.fires.push(new MyFire(this, {
      fireRadius: 1.6,
      flameHeight: 1.3,
      numFlames: 9,
      intensity: 0.8
    }));

    this.setUpdatePeriod(50);
  }
  
  initLights() {
    // Luz principal - mais intensa para iluminar o edifício
    this.lights[0].setPosition(20, 15, 10, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].setAmbient(0.4, 0.4, 0.4, 1.0);
    this.lights[0].setSpecular(0.2, 0.2, 0.2, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
    
    // Segunda luz para melhor iluminação do edifício
    this.lights[1].setPosition(-15, 12, 8, 1);
    this.lights[1].setDiffuse(0.8, 0.8, 0.8, 1.0);
    this.lights[1].setAmbient(0.3, 0.3, 0.3, 1.0);
    this.lights[1].enable();
    this.lights[1].update();
  }
    initCameras() {
    // Camera positioned to see all key elements: building, helicopter, lake, forest, and fires
    this.camera = new CGFcamera(
      1.2,  // wider field of view to see more elements
      0.1,  // near plane
      1000, // far plane
      vec3.fromValues(15, 12, 25),   // elevated position for better overview
      vec3.fromValues(5, 2, 5)       // target between building and lake area
    );
  }

  // Método para controles de câmera (WASD + setas)
  checkKeys() {
    if (!this.gui) return;

    // Calculate forward and right vectors
    let forward = vec3.create();
    vec3.subtract(forward, this.camera.target, this.camera.position);
    vec3.normalize(forward, forward);

    let right = vec3.create();
    vec3.cross(right, forward, vec3.fromValues(0, 1, 0));
    vec3.normalize(right, right);

    let up = vec3.fromValues(0, 1, 0);

    // Movement vectors
    let movement = vec3.create();
    let moved = false;

    // Forward/Backward movement (W/S)
    if (this.gui.isKeyPressed("KeyW")) {
      let forwardMovement = vec3.create();
      vec3.scale(forwardMovement, forward, this.cameraSpeed);
      vec3.add(movement, movement, forwardMovement);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyS")) {
      let backwardMovement = vec3.create();
      vec3.scale(backwardMovement, forward, -this.cameraSpeed);
      vec3.add(movement, movement, backwardMovement);
      moved = true;
    }

    // Left/Right movement (A/D)
    if (this.gui.isKeyPressed("KeyA")) {
      let leftMovement = vec3.create();
      vec3.scale(leftMovement, right, -this.cameraSpeed);
      vec3.add(movement, movement, leftMovement);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyD")) {
      let rightMovement = vec3.create();
      vec3.scale(rightMovement, right, this.cameraSpeed);
      vec3.add(movement, movement, rightMovement);
      moved = true;
    }

    // Up/Down movement (Q/E)
    if (this.gui.isKeyPressed("KeyQ")) {
      let upMovement = vec3.create();
      vec3.scale(upMovement, up, this.cameraSpeed);
      vec3.add(movement, movement, upMovement);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyE")) {
      let downMovement = vec3.create();
      vec3.scale(downMovement, up, -this.cameraSpeed);
      vec3.add(movement, movement, downMovement);
      moved = true;
    }

    // Apply movement if any key was pressed
    if (moved) {
      vec3.add(this.camera.position, this.camera.position, movement);
      vec3.add(this.camera.target, this.camera.target, movement);
    }

    // Rotação manual com setas (sem teleporte)
    let rotationSpeed = 0.05;
    
    // Horizontal rotation (Left/Right arrows)
    if (this.gui.isKeyPressed("ArrowLeft")) {
      // Calcular novo target rodando à esquerda
      let newTarget = vec3.create();
      vec3.subtract(newTarget, this.camera.target, this.camera.position);
      
      // Rotação no eixo Y (ângulo negativo para esquerda)
      let cosAngle = Math.cos(-rotationSpeed);
      let sinAngle = Math.sin(-rotationSpeed);
      let x = newTarget[0] * cosAngle - newTarget[2] * sinAngle;
      let z = newTarget[0] * sinAngle + newTarget[2] * cosAngle;
      
      newTarget[0] = x;
      newTarget[2] = z;
      
      vec3.add(this.camera.target, this.camera.position, newTarget);
    }
    
    if (this.gui.isKeyPressed("ArrowRight")) {
      // Calcular novo target rodando à direita
      let newTarget = vec3.create();
      vec3.subtract(newTarget, this.camera.target, this.camera.position);
      
      // Rotação no eixo Y (ângulo positivo para direita)
      let cosAngle = Math.cos(rotationSpeed);
      let sinAngle = Math.sin(rotationSpeed);
      let x = newTarget[0] * cosAngle - newTarget[2] * sinAngle;
      let z = newTarget[0] * sinAngle + newTarget[2] * cosAngle;
      
      newTarget[0] = x;
      newTarget[2] = z;
      
      vec3.add(this.camera.target, this.camera.position, newTarget);
    }
    
    // Vertical rotation (Up/Down arrows)
    if (this.gui.isKeyPressed("ArrowUp")) {
      // Mover target para cima
      let direction = vec3.create();
      vec3.subtract(direction, this.camera.target, this.camera.position);
      direction[1] += rotationSpeed * 2; // Olhar mais para cima
      vec3.add(this.camera.target, this.camera.position, direction);
    }
    
    if (this.gui.isKeyPressed("ArrowDown")) {
      // Mover target para baixo
      let direction = vec3.create();
      vec3.subtract(direction, this.camera.target, this.camera.position);
      direction[1] -= rotationSpeed * 2; // Olhar mais para baixo
      vec3.add(this.camera.target, this.camera.position, direction);
    }
  }

  update(t) {
    this.checkKeys();
    
    // Update helicopter (convert t from milliseconds to seconds)
    if (this.helicopter) {
      this.helicopter.update(t / 1000);
    }
  }

  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.6, 0.6, 0.6, 1.0);
    this.setSpecular(0.2, 0.2, 0.2, 1.0);
    this.setShininess(10.0);
  }
  
  display() {
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);

    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();

    // ========== RENDERIZAÇÃO EM CAMADAS ==========
    
    // 1. PANORAMA (FUNDO) - Desabilitar culling
    this.gl.disable(this.gl.CULL_FACE);
    this.panorama.display();
    this.gl.enable(this.gl.CULL_FACE);

    // 2. OBJETOS DA CENA - Com iluminação normal
    this.pushMatrix();
    
    // Eixos para referência (opcional)
    // this.axis.display();
    
    // Plano "infinito" da cena (chão com relva)
    this.pushMatrix();
    this.planeMaterial.apply();
    this.rotate(-Math.PI / 2, 1, 0, 0); // Rodar para ficar horizontal
    this.scale(200, 200, 1); // Escalar para parecer infinito (200x200 unidades)
    this.plane.display();
    this.popMatrix();
    
    // Edifício dos bombeiros posicionado no canto do plano
    this.pushMatrix();
    this.translate(-15, 0, -15); // Posição no "canto" do plano
    this.building.display();
    this.popMatrix();
    
    // Helicóptero no heliporto (menor e mais acima)
    if (this.helicopter) {
      this.pushMatrix();
      // Posicionar no mesmo local do edifício
      this.translate(-15, 0, -15);
      // Subir até o topo do módulo central (4 andares * altura do andar)
      this.translate(0, 4 * this.building.floorHeight + 0.1, 0);
      // Escalar para tamanho apropriado
      this.scale(0.6, 0.6, 0.6);
      this.helicopter.display();
      this.popMatrix();
    }
    
    // Floresta massiva espalhada por todo o terreno (reposicionada para evitar sobreposição com o edifício)
    // Edifício está em (-15, 0, -15) com largura 20, então ocupa de x=-25 a x=-5 e z=-25 a z=-5
    const forestPositions = [
      // Lado direito (x > 0) - área segura
      { x: 15, z: 10 },   { x: 25, z: 5 },    { x: 20, z: -10 },
      { x: 30, z: 15 },   { x: 35, z: -5 },   { x: 28, z: -20 },
      { x: 40, z: 10 },   { x: 45, z: -15 },  { x: 50, z: 0 },
      
      // Parte superior (z > 0) - área segura
      { x: 5, z: 20 },    { x: -5, z: 25 },   { x: 0, z: 30 },
      { x: 10, z: 35 },   { x: -10, z: 40 },  { x: 15, z: 45 },
      
      // Lado esquerdo distante (x < -30) - área segura
      { x: -35, z: 5 },   { x: -40, z: -10 }, { x: -45, z: 15 },
      { x: -50, z: 0 },   { x: -38, z: 20 },  { x: -42, z: -20 },
      
      // Parte inferior distante (z < -30) - área segura
      { x: 5, z: -35 },   { x: -5, z: -40 },  { x: 15, z: -45 },
      { x: 25, z: -38 },  { x: 35, z: -42 },  { x: 0, z: -50 },
      
      // Cantos distantes - área segura
      { x: 30, z: 30 },   { x: -30, z: 30 },  { x: 30, z: -35 },
      { x: -35, z: -35 }, { x: 45, z: 25 },   { x: -45, z: 25 },
      { x: 40, z: -30 },  { x: -40, z: -30 }
    ];
      // Renderizar todas as florestas nas posições seguras
    for (let i = 0; i < this.forests.length && i < forestPositions.length; i++) {
      this.pushMatrix();
      this.translate(forestPositions[i].x, 0, forestPositions[i].z);
      this.forests[i].display();
      this.popMatrix();
    }
    
    // Renderizar lago com animação de água
    if (this.lake) {
      this.lake.display();
    }      // Renderizar focos de incêndio na floresta
    const firePositions = [
      // Fires in right side forests (x > 0)
      { x: 17, z: 12 },   
      { x: 23, z: 7 },    
      { x: 32, z: 17 },   
      { x: 37, z: -3 },  
      
      // Fires in upper forests (z > 0)
      { x: 3, z: 22 },    
      { x: -7, z: 27 },  
      
      // Fires in left distant forests (x < -30)
      { x: -35, z: 5 },   
      { x: -39, z: 4 },  
      
      // Fires in lower distant forests (z < -30)
      { x: 30, z: -27 }, 
      { x: 27, z: -20 } 
    ];
    
    for (let i = 0; i < this.fires.length && i < firePositions.length; i++) {
      this.pushMatrix();
      this.translate(firePositions[i].x, 0, firePositions[i].z);
      this.fires[i].display();
      this.popMatrix();
    }
    
    this.popMatrix();
  }
}