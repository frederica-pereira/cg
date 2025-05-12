#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;
uniform sampler2D uSampler;

void main() {
    // Get texture color
    vec4 color = texture2D(uSampler, vTextureCoord);
    
    // Calculate grayscale using luminance formula
    // L = 0.299R + 0.587G + 0.114B
    float luminance = 0.299 * color.r + 0.587 * color.g + 0.114 * color.b;
    
    // Set grayscale color (all RGB components equal to luminance)
    gl_FragColor = vec4(luminance, luminance, luminance, color.a);
}