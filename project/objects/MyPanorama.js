import { CGFappearance } from "../../lib/CGF.js";
import { MySphere } from "./MySphere.js";

/**
 * MyPanorama
 * Cria uma esfera invertida com textura panorâmica, centrada na posição da câmara
 */
export class MyPanorama {
    /**
     * @param {CGFscene} scene
     * @param {CGFtexture} texture
     */
    constructor(scene, texture) {
        this.scene = scene;
        this.texture = texture;
        this.radius = 200;
        this.sphere = new MySphere(scene, 64, 32, true);
        
        // Material com emissivo forte para garantir visibilidade
        this.material = new CGFappearance(scene);
        this.material.setEmission(1.0, 1.0, 1.0, 1);  // Emissivo branco forte
        this.material.setAmbient(0.0, 0.0, 0.0, 1);
        this.material.setDiffuse(0.0, 0.0, 0.0, 1);   // Sem difuso (só emissivo)
        this.material.setSpecular(0.0, 0.0, 0.0, 1);
        this.material.setShininess(10);
        this.material.setTexture(texture);
        this.material.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    }    
    display() {
        // Salva o estado atual da matriz
        this.scene.pushMatrix();
            
        // Desativa o depth test temporariamente para garantir que o panorama seja desenhado atrás de tudo
        this.scene.gl.disable(this.scene.gl.DEPTH_TEST);
        
        // Desativa face culling já que estamos dentro da esfera
        this.scene.gl.disable(this.scene.gl.CULL_FACE);
            
        // Obtém a posição atual da câmara
        const pos = this.scene.camera.position;
            
        // Translada para a posição da câmara
        this.scene.translate(pos[0], pos[1], pos[2]);
            
        // Aplica a escala para criar a ilusão de infinito
        this.scene.scale(this.radius, this.radius, this.radius);
            
        // Aplica o material com a textura
        this.material.apply();
            
        // Desenha a esfera panorâmica
        this.sphere.display();
            
        // Restaura as configurações do GL
        this.scene.gl.enable(this.scene.gl.DEPTH_TEST);
        this.scene.gl.enable(this.scene.gl.CULL_FACE);
            
        // Restaura o estado da matriz
        this.scene.popMatrix();
    }
}
