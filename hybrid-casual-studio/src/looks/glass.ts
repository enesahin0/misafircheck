/** The first 3D look: glass mortars over mirrored water. Kept for comparison. */
import { Color, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, type ShaderMaterial } from 'three';
import { BULBS, HALO, brass, brassGeometry, bulbGeometry, dropGeometry, dropMaterial, glassGeometry, glassMaterial, haloMaterial, knobGeometry, plank, shells, socketGeometry, waterGeometry, waterMaterial, wood } from '../gfx/props';
import type { Look } from './look';

const haloPlane = new PlaneGeometry(...HALO), boards = wood();
export const glass: Look = {
  id: 'glass', shells, bead: brass,
  light: { key: ['#fff0dc', 2], hemi: ['#a9b8ff', '#7a4a3a', 0.7], rim: ['#7f9bff', 1.1], env: 1, bloom: 0.28, flash: 1 },
  uniforms: { deep: { value: new Color('#0a1238') } },
  ground: `uniform vec3 deep;
void main(){if(v.y>wl){gl_FragColor=vec4(texture2D(bg,v).rgb,1.);return;}float d=(wl-v.y)/wl,z=1./(d+.09);vec2 p=vec2((v.x-.5)*asp*z*5.,z*4.2);float n1=vn(p+vec2(t*.35,t*.8))-.5,n2=vn(p*2.1+vec2(-t*.5,t*1.1))-.5,n=n1+n2*.6;
vec3 c=vec3(0.);float amp=.006+d*.055;for(int i=0;i<4;i++){float f=(float(i)-1.5)/1.5;vec2 q=vec2(v.x+n*amp*(.8+.5*f),wl+(wl-v.y)*.60+n*amp*2.4+f*d*.045);q.y=clamp(q.y,wl+.001,.999);c+=textureLod(bg,q,1.2+1.6*d).rgb;}c*=.25;
float fr=mix(.92,.34,smoothstep(0.,.75,d));c=c*fr*vec3(.86,.93,1.08)+deep*(.16+.55*d);c+=vec3(1.,.72,.42)*smoothstep(.40,.62,n)*(1.-d)*.16;c*=1.-.42*smoothstep(.35,1.,d);c+=vec3(1.,.45,.12)*aura*exp(-pow((v.x-.5)*2.4,2.))*smoothstep(0.,.5,d)*.30;gl_FragColor=vec4(c,1.);}`,
  tube(wet) {
    const group = new Group(), glassM = glassMaterial(), halo = haloMaterial(), wm = waterMaterial();
    const h = new Mesh(haloPlane, halo); h.position.z = -0.75; h.renderOrder = -1;
    const bm = glassM.clone(); bm.side = 1; bm.uniforms.glow = glassM.uniforms.glow; const back = new Mesh(glassGeometry, bm); back.renderOrder = 1;
    const metal = new Mesh(brassGeometry, brass); metal.castShadow = metal.receiveShadow = true;
    const water = new Mesh(waterGeometry, wm), drop = new Mesh(dropGeometry, dropMaterial), front = new Mesh(glassGeometry, glassM); water.renderOrder = 3; front.renderOrder = 4; drop.position.set(0, 0.15, 0.72); drop.renderOrder = 5;
    water.visible = drop.visible = wet; group.add(h, back, metal, water, drop, front);
    return { group, update(f) {
      halo.uniforms.alpha.value = f.glow; (halo.uniforms.tint.value as Color).copy(f.tint); (glassM.uniforms.glow.value as Color).copy(f.tint).multiplyScalar(f.glow * 0.55); (glassM.uniforms.boom.value as Color).copy(f.boom);
      water.visible = drop.visible = f.wet > 0.001;
      if (water.visible) { (wm as ShaderMaterial).uniforms.t.value = f.time + f.index; wm.uniforms.alpha.value = f.wet; const g = 1 + (1 - f.wet) * 0.2; water.scale.set(g, 1, g); drop.scale.setScalar(Math.max(0.001, f.wet * (1 + Math.sin(f.time * 3 + f.index) * 0.05))); drop.rotation.y = f.time; }
    } };
  },
  rack(c) {
    const { s, cx, wide } = c, spots: [number, number][] = [], th = 0.3;
    c.perRow.forEach((n, r) => {
      const y = c.top + r * (c.rowH + c.gap) + c.rowH; c.add(plank(wide / s, th, 1.7), boards, cx, y + (th / 2 + 0.01) * s, 0);
      const k = Math.max(5, Math.round(wide / s / 0.62)); for (let i = 0; i < k; i++) spots.push([cx - wide / 2 + ((i + 0.5) / k) * wide, y + (th + 0.1 + 0.05 * Math.sin((i / (k - 1)) * Math.PI * Math.max(2, n))) * s]);
    });
    const px = wide / 2 - 0.02 * s, yTop = Math.max(c.areaTop - 6, c.top - 0.75 * s), yBot = c.top + c.perRow.length * (c.rowH + c.gap) + 3.2 * s;
    for (const q of [-1, 1]) { c.add(plank(0.24, (yBot - yTop) / s, 0.24, 0.05), boards, cx + q * px, (yTop + yBot) / 2, -0.82); c.add(knobGeometry, brass, cx + q * px, yTop - 0.08 * s, -0.82).userData.own = false; }
    const m = new Matrix4(), n = spots.length, bulbs = new InstancedMesh(bulbGeometry, new MeshBasicMaterial(), n), sockets = new InstancedMesh(socketGeometry, brass, n), col = new Color();
    spots.forEach(([x, y], i) => { const [wx, wy] = c.world(x, y); m.makeScale(s, s, s).setPosition(wx, wy, 0.86 * s); bulbs.setMatrixAt(i, m); bulbs.setColorAt(i, BULBS[i % 4]); m.setPosition(wx, wy + 0.1 * s, 0.86 * s); sockets.setMatrixAt(i, m); });
    bulbs.frustumCulled = sockets.frustumCulled = false; c.group.add(bulbs, sockets);
    return { rope: { x0: cx - px, x1: cx + px, y: yTop + 0.16 * s }, dispose() { bulbs.dispose(); sockets.dispose(); },
      update(time, party) { for (let i = 0; i < n; i++) { const wave = 0.5 + 0.5 * Math.sin(time * (party > 0.5 ? 9 : 1.6) - i * 0.9); bulbs.setColorAt(i, col.copy(BULBS[i % 4]).multiplyScalar(1.15 + wave * (0.45 + 2.2 * party))); } bulbs.instanceColor!.needsUpdate = true; } };
  },
};
