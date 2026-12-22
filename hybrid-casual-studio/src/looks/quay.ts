/** Look 1, "Sakin Rıhtım": the same lit city, but the board stands on a dark, matt wall. No water, no glass. */
import { Color, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { dropGeometry, dropMaterial, shells } from '../gfx/props';
import type { Look } from './look';
import { slotFill, slotRim } from './parts';
import './quay.css';

export function quay(): Look {
const wall = new MeshStandardMaterial({ color: '#2a2660', roughness: 0.95, envMapIntensity: 0.15 }), trim = new MeshStandardMaterial({ color: '#d79a4e', roughness: 0.55, metalness: 0.35, envMapIntensity: 0.6 });
const rimGeo = slotRim(0.1, 0.5), fillGeo = slotFill(1.2, 4.58, 0.4), waterGeo = slotFill(1.08, 4.0, 0.34), padGeo = slotFill(1.46, 4.84, 0.52);
const rest = new Color('#4b4592'), deep = new Color('#121036');
return {
  id: 'quay', shells, bead: trim,
  light: { key: ['#fff3e2', 2.1], hemi: ['#c3c8ff', '#4a3a66', 1.0], rim: ['#7f9bff', 0.5], env: 0.8, bloom: 0.2, flash: 0.35 },
  // The city keeps the top of the picture; below the shore everything is one quiet colour.
  ground: `void main(){vec3 c=texture2D(bg,v).rgb;for(int i=0;i<2;i++){float n=float(i),x=v.x*asp,h=wl+.050-n*.026+.034*fbm(vec2(x*7.+n*9.,n))+.012*abs(sin(x*34.+n*2.))*vn(vec2(x*9.,3.+n));c=mix(c,mix(vec3(.050,.030,.135),vec3(.022,.018,.080),n)+boom*.02,smoothstep(.0012,-.0012,v.y-h));}if(v.y<wl){float d=(wl-v.y)/wl;vec3 stone=mix(vec3(.030,.024,.095),vec3(.012,.010,.045),smoothstep(0.,.8,d));c=stone+vec3(1.,.55,.22)*.055*exp(-d*26.)+boom*.05*exp(-d*3.);}gl_FragColor=vec4(c,1.);}`,
  dress(back) { back.far.visible = back.near.visible = back.lamps.visible = false; if (back.mark) back.mark.visible = false; },
  tube(wet) {
    const group = new Group(), rimM = new MeshStandardMaterial({ color: rest, roughness: 0.6, envMapIntensity: 0.4 }), fillM = new MeshBasicMaterial({ color: deep }), padM = new MeshBasicMaterial({ transparent: true, opacity: 0 });
    const rim = new Mesh(rimGeo, rimM), fill = new Mesh(fillGeo, fillM), pad = new Mesh(padGeo, padM); fill.position.z = -0.5; pad.position.z = -0.52; rim.position.z = -0.27; rim.receiveShadow = true; pad.renderOrder = -1;
    const waterM = new MeshBasicMaterial({ color: '#2f86d8', transparent: true, opacity: 0.6, depthWrite: false }), water = new Mesh(waterGeo, waterM), drop = new Mesh(dropGeometry, dropMaterial); water.position.set(0, -0.22, 0.55); drop.position.set(0, 0.1, 0.8); water.visible = drop.visible = wet; group.add(pad, fill, rim, water, drop);
    return { group, update(f) {
      const g = Math.min(1, f.glow); rimM.color.copy(rest).lerp(f.tint, g); rimM.emissive.copy(f.tint).multiplyScalar(g * 0.75); padM.color.copy(f.tint); padM.opacity = g * 0.12; fillM.color.copy(deep).lerp(f.tint, g * 0.13);
      water.visible = drop.visible = f.wet > 0.001; waterM.opacity = 0.6 * f.wet; drop.scale.setScalar(Math.max(0.001, f.wet));
    } };
  },
  rack(c) {
    const { s, cx, top, rowH, gap } = c, rows = c.perRow.length, h = rows * rowH + (rows - 1) * gap, w = Math.min(c.vw - 8, c.wide + 0.5 * s), y0 = top - 0.5 * s, y1 = top + h + 0.42 * s;
    c.add(new RoundedBoxGeometry(w / s, (y1 - y0) / s, 0.4, 4, 0.18), wall, cx, (y0 + y1) / 2, -0.75);
    c.add(new RoundedBoxGeometry(w / s + 0.16, 0.16, 0.6, 3, 0.07), trim, cx, y0, -0.7); c.add(new RoundedBoxGeometry(w / s + 0.16, 0.16, 0.6, 3, 0.07), trim, cx, y1, -0.7);
    return { rope: { x0: cx - w / 2 + 0.2 * s, x1: cx + w / 2 - 0.2 * s, y: y0 - 0.5 * s } };
  },
};
}
