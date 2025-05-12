#ifdef GL_ES
precision highp float;
#endif

varying vec4 vPosition;

void main() {
    // Normalize position to [0,1] range
    // We divide by w to account for perspective projection
    float normalizedY = (vPosition.y/vPosition.w + 1.0) * 0.5;
    
    // Color based on y position
    if (normalizedY > 0.5) {
        // Yellow for upper half
        gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0);
    } else {
        // Blue for lower half
        gl_FragColor = vec4(0.0, 0.0, 1.0, 1.0);
    }
}