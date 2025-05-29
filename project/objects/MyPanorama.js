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
    }    display() {
        try {
            // Centra o panorama na posição da câmara
            const pos = this.scene.camera.position;
            
            this.scene.pushMatrix();
            
            // Desativa face culling temporariamente
            this.scene.gl.disable(this.scene.gl.CULL_FACE);
            
            // Aplica transformações
            this.scene.translate(pos[0], pos[1], pos[2]);
            this.scene.scale(this.radius, this.radius, this.radius);
            
            // Aplica material
            this.material.apply();
            
            // Desenha esfera
            this.sphere.display();
            
            // Reativa face culling
            this.scene.gl.enable(this.scene.gl.CULL_FACE);
            this.scene.popMatrix();
        } catch (error) {
            console.error("Erro ao renderizar panorama:", error);
        }
    }
}
