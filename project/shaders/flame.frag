#ifdef GL_ES
precision mediump float;
#endif

uniform float timeFactor;
uniform float flameIntensity;
uniform float randomOffset;

varying vec2 vTextureCoord;
varying vec3 vLightWeighting;

void main() {
    // Calculate animated time with random offset for variation
    float time = timeFactor + randomOffset;
    
    // Create animated flame colors
    float flameFactor = sin(time * 3.0 + vTextureCoord.y * 8.0) * 0.3 + 0.7;
    
    // Height-based color variation
    float heightFactor = vTextureCoord.y;
    
    // Base flame colors
    vec3 hotColor = vec3(1.0, 0.9, 0.3);     // Yellow-white
    vec3 mediumColor = vec3(1.0, 0.5, 0.1);  // Orange
    vec3 coolColor = vec3(0.8, 0.2, 0.05);   // Red-orange
    
    // Interpolate between colors based on height
    vec3 flameColor;
    if (heightFactor > 0.7) {
        float factor = (heightFactor - 0.7) / 0.3;
        flameColor = mix(mediumColor, hotColor, factor * flameFactor);
    } else if (heightFactor > 0.3) {
        float factor = (heightFactor - 0.3) / 0.4;
        flameColor = mix(coolColor, mediumColor, factor);
    } else {
        flameColor = coolColor;
    }
    
    // Apply intensity and lighting
    flameColor *= flameIntensity * vLightWeighting * flameFactor;
    
    // Add transparency for flame effect
    float alpha = flameIntensity * 0.8;
    
    gl_FragColor = vec4(flameColor, alpha);
}
