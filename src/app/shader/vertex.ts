export const particleVertex = /* glsl */ `
  precision mediump float;

  attribute float aScale;
  uniform float uTime;
  uniform float uSize;

  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // ✨ Leichtes Wabern (Sinus)
    float offset = sin(pos.x * 3.0 + uTime * 0.5) * 0.02;
    pos += normalize(pos) * offset;

    // ✨ Alpha basierend auf Entfernung zur Kamera (optional)
    float dist = length(pos);
    vAlpha = 1.0 - smoothstep(2.0, 5.0, dist);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // ✨ Punktgröße
    gl_PointSize = uSize * aScale * (100.0 / -mvPosition.z);
  }
`;
