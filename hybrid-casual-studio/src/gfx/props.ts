/** Small moving models: the rocket, the fuse rope and its beads. Sizes in shells. */
import { BoxGeometry, BufferAttribute, CapsuleGeometry, Color, ConeGeometry, MeshStandardMaterial, ShaderMaterial, SphereGeometry, type BufferGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const paint = (g: BufferGeometry, css: string): BufferGeometry => {
  const q = g.index ? g.toNonIndexed() : g, c = new Color(css), n = q.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  q.setAttribute('color', new BufferAttribute(a, 3)); q.deleteAttribute('uv'); return q;
};
export const beadMaterial = new MeshStandardMaterial({ color: '#ffb52e', roughness: 0.35, transparent: true });
export const beadGeometry = new SphereGeometry(0.2, 20, 14);
/** rope that burns from right to left; `shown` is the part that is left */
export function ropeMaterial(): ShaderMaterial {
  return new ShaderMaterial({ transparent: true, uniforms: { lit: { value: 0 }, shown: { value: 0 } }, vertexShader: 'varying vec2 u;varying vec3 n;void main(){u=uv;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;varying vec3 n;uniform float shown,lit;void main(){float tw=.5+.5*sin(u.x*190.+u.y*6.283);float l=.55+.6*max(0.,dot(n,normalize(vec3(-.4,.8,.5))));vec3 raw=mix(vec3(.55,.30,.12),vec3(1.,.78,.44),tw)*l,ash=mix(vec3(.045,.04,.07),vec3(.10,.09,.15),tw)*l;float k=smoothstep(.0,.004,shown-u.x);vec3 c=mix(raw,mix(ash,raw*1.1,k),lit);c+=vec3(1.,.35,.06)*exp(-abs(u.x-shown)*60.)*2.4*step(.004,shown);gl_FragColor=vec4(c,1.);}' });
}
export const rocketGeometry = mergeGeometries([paint(new CapsuleGeometry(0.2, 0.62, 6, 18), '#ffffff'), paint(new ConeGeometry(0.235, 0.42, 20).translate(0, 0.62, 0), '#ffd98a'), paint(new BoxGeometry(0.66, 0.24, 0.05).translate(0, -0.36, 0), '#ffd98a'), paint(new BoxGeometry(0.05, 0.24, 0.66).translate(0, -0.36, 0), '#ffd98a')]);
