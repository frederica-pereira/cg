import { CGFappearance, CGFobject } from '../../lib/CGF.js';

/**
 * MyWindow - representa uma janela baseada em texturas
 */
export class MyWindow extends CGFobject {
    /**
     * @param {CGFscene} scene - A reference to MyScene object
     * @param {CGFtexture} texture - A textura da janela
     * @param {number} width - Largura da janela
     * @param {number} height - Altura da janela
     */
    constructor(scene, texture, width = 1, height = 1.5) {
        super(scene);
        this.scene = scene;
        this.width = width;
        this.height = height;

        // Create window material
        this.material = new CGFappearance(scene);
        this.material.setTexture(texture);
        this.material.setTextureWrap('REPEAT', 'REPEAT');
        this.material.setAmbient(0.8, 0.8, 0.8, 1);
        this.material.setDiffuse(0.9, 0.9, 0.9, 1);
        this.material.setSpecular(0.1, 0.1, 0.1, 1);
        this.material.setShininess(10.0);

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            -this.width/2, -this.height/2, 0,  // 0
             this.width/2, -this.height/2, 0,  // 1
            -this.width/2,  this.height/2, 0,  // 2
             this.width/2,  this.height/2, 0   // 3
        ];

        this.indices = [
            0, 1, 2,
            1, 3, 2
        ];

        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1
        ];

        this.texCoords = [
            0, 1,
            1, 1,
            0, 0,
            1, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * @method display
     * Displays the window
     */
    display() {
        this.material.apply();
        super.display();
    }
}
