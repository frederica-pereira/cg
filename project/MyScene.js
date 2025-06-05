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
import { MyLake } from "./objects/MyLake.js";
import { MyFire } from "./objects/MyFire.js";

/**
 * MyScene - Integração completa: Panorama 360º + Edifício dos Bombeiros + Helicóptero
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
    this.F12 = false;
    this.speedFactor = 1.0;
    this.lastUpdateTime = 0; // Adiciona esta linha
  }
  
  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    // Background color - escuro já que temos panorama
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

    
    
    // Criar helicóptero na posição correta
    this.helicopter = new MyHeli(this, -18.7,11.5,-17.5);


    // Criar floresta massiva e densa para parecer natural
    this.forests = [];
    // Grid de florestas otimizado para melhor performance
    const forestConfigs = [
      // Florestas grandes e densas - reduzidas em quantidade mas aumentadas em tamanho
      { rows: 10, cols: 15, width: 25, depth: 20 },
      { rows: 8, cols: 12, width: 20, depth: 25 },
      { rows: 12, cols: 10, width: 22, depth: 18 },
      
      // Florestas médias estrategicamente posicionadas
      { rows: 6, cols: 8, width: 15, depth: 12 },
      { rows: 7, cols: 7, width: 12, depth: 15 },
      { rows: 5, cols: 9, width: 18, depth: 10 },
      
      // Apenas algumas florestas pequenas para detalhes próximos ao edifício
      { rows: 4, cols: 6, width: 8, depth: 8 },
      { rows: 5, cols: 5, width: 7, depth: 9 }
    ];
    
    // Criar todas as florestas
    for (let config of forestConfigs) {
      this.forests.push(new MyForest(this, config.rows, config.cols, config.width, config.depth));
    }

    // Criar o lago (exemplo: centro da cena, y=0)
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
    // Camera posicionada para ter boa vista do helicóptero no heliporto
    this.camera = new CGFcamera(
      0.8,  // field of view reduzido para melhor foco
      0.1,  // near plane
      1000, // far plane
      vec3.fromValues(-25, 20, -25), // Posição diagonal ao helicóptero para boa visualização
      vec3.fromValues(-15, 12.2, -15) // Target exatamente na posição do helicóptero
    );
  }

  // Método para controles de câmera (WASD + setas)
  checkKeys() {
    if (!this.gui) return;

    let accelerating = false;

    if (this.helicopter) {
        // Acelerar/Travar (W/S)
        if (this.gui.isKeyPressed("KeyW")) {
            this.helicopter.accelerate(1);
            accelerating = true;
        }
        if (this.gui.isKeyPressed("KeyS")) {
            this.helicopter.accelerate(-1);
            accelerating = true;
        }

        // Se não está acelerando, aplicar travagem automática
        if (!accelerating) {
            // Reduz a velocidade gradualmente para zero (abranda para ambos os lados)
            if (this.helicopter.speed !== 0) {
                const sign = Math.sign(this.helicopter.speed);
                this.helicopter.speed -= sign * this.helicopter.acceleration * 0.5 * this.helicopter.speedFactor;
                // Se passou do zero, trava completamente
                if (sign !== Math.sign(this.helicopter.speed)) this.helicopter.speed = 0;
                // Atualiza o vetor velocidade
                this.helicopter.velocity.x = Math.sin(this.helicopter.orientation) * this.helicopter.speed;
                this.helicopter.velocity.z = Math.cos(this.helicopter.orientation) * this.helicopter.speed;
            }
        }

        // Rodar (A/D)
        if (this.gui.isKeyPressed("KeyA")) this.helicopter.turn(1);
        if (this.gui.isKeyPressed("KeyD")) this.helicopter.turn(-1);

        // "Press to run" para P/L/R (como já explicado antes)
        if (!this.prevKeys) this.prevKeys = {};
        if (this.gui.isKeyPressed("KeyP") && !this.prevKeys["KeyP"]) {
            if (this.helicopter.state === "landed") this.helicopter.takeoff();
        }
        if (this.gui.isKeyPressed("KeyL") && !this.prevKeys["KeyL"]) {
            if (this.helicopter && this.isOverLake() && this.helicopter.state === "flying" && this.helicopter.speed === 0) {
                this.helicopter.startCollectingWater();
            } else {
                this.helicopter.land();
            }
        }
        if (this.gui.isKeyPressed("KeyR") && !this.prevKeys["KeyR"]) {
            this.helicopter.reset();
        }

        // Subir com água (P)
        if (this.gui.isKeyPressed("KeyP") && !this.prevKeys["KeyP"]) {
            if (this.helicopter && this.helicopter.state === "waterCollected") {
                this.helicopter.state = "takeoff";
                this.helicopter.bucketDeployed = false;
            }
        }

        // Largar água (O) - helicóptero sobre o incêndio
        if (this.gui.isKeyPressed("KeyO") && !this.prevKeys["KeyO"]) {
            if (this.helicopter && this.helicopter.hasWater && this.isOverFire()) {
                this.helicopter.releaseWater();
                // Apaga todos os fogos
                for (let fire of this.fires) {
                    fire.setIntensity(0); // Apaga o fogo
                }
            }
        }

        this.helicopter.setSpeedFactor(this.speedFactor);

        // Atualiza o estado anterior das teclas
        this.prevKeys["KeyP"] = this.gui.isKeyPressed("KeyP");
        this.prevKeys["KeyL"] = this.gui.isKeyPressed("KeyL");
        this.prevKeys["KeyP"] = this.gui.isKeyPressed("KeyP");
        this.prevKeys["KeyO"] = this.gui.isKeyPressed("KeyO");
    }
  }



  update(t) {
    this.checkKeys();

    // Calcula deltaTime corretamente
    let deltaTime = 0.05; // valor default (50ms)
    if (this.lastUpdateTime > 0) {
      deltaTime = (t - this.lastUpdateTime) / 1000;
      deltaTime = Math.min(deltaTime, 0.1);
    }
    this.lastUpdateTime = t;

    // Update helicopter
    if (this.helicopter) {
      this.helicopter.update(deltaTime);

      // LOG: Mostra no console se o balde está cheio e o estado do heli
      if (this.helicopter.state === "waterCollected") {
        console.log("MyScene: Balde cheio de água?", this.helicopter.hasWater);
      }
    }

    console.log(this.isOverLake());
    console.log(this.isOverFire());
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
    
    // Helicóptero no heliporto (posicionamento corrigido)
    // No MyScene.js display():
    // No MyScene.js display() - ajustar a coordenada Y:
    if (this.helicopter) {
        this.pushMatrix();
        
        // Se o helicóptero está "landed", posicionar manualmente no heliporto
        // Escalar sempre
        this.scale(0.4, 0.4, 0.4);

        // Aplicar posição real do helicóptero
        this.translate(
            this.helicopter.position.x,
            this.helicopter.position.y,
            this.helicopter.position.z
        );

        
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
    }

    // Renderizar focos de incêndio na floresta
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
  
  isOverLake() {
    if (!this.lake || !this.helicopter) return false;
    const lakePos = this.lake.params.position;
    const dx = this.helicopter.position.x - lakePos.x;
    const dz = this.helicopter.position.z - lakePos.z;
    const dist = Math.sqrt(dx*dx + dz*dz);
    return dist < this.lake.params.radius;
  }

  isOverFire() {
    // Verifica se o helicóptero está sobre alguma floresta
    if (!this.forests || !this.helicopter) return false;
    for (let forest of this.forests) {
        // Supondo que cada floresta tem uma posição central e um raio aproximado
        // Ajusta estes valores conforme a tua implementação de MyForest
        const forestPos = forest.position || { x: 0, z: 0 }; // ajusta se necessário
        const forestRadius = forest.radius || 10; // ajusta se necessário
        const dx = this.helicopter.position.x - forestPos.x;
        const dz = this.helicopter.position.z - forestPos.z;
        const dist = Math.sqrt(dx*dx + dz*dz);
        if (dist < forestRadius + 2) { // tolerância
            return true;
        }
    }
    return false;
  }
}