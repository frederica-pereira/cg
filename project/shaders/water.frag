#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;  // Water texture
uniform sampler2D uSampler2; // Water height map
uniform float timeFactor;

void main() {
    // Sample water texture with animated coordinates
    vec4 color = texture2D(uSampler, vTextureCoord);
    
    // Add slight color variation based on time
    color.rgb += 0.03 * sin(timeFactor * 0.1 + vTextureCoord.s * 10.0);
    
    gl_FragColor = color;
}