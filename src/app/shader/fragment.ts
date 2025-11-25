export const particleFragment = /* glsl */ `
  precision mediump float;

  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    // gl_PointCoord: von (0,0) bis (1,1) innerhalb eines Punktes
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);

    // weicher, runder Glow
    float alpha = 0.6 * smoothstep(0.5, 0.0, dist) * vAlpha;

    gl_FragColor = vec4(uColor, alpha);
  }
`;
