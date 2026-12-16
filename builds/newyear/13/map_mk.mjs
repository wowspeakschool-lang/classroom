import fs from 'fs';
import {feature, mesh} from 'topojson-client';
import {geoEquirectangular, geoPath} from 'd3-geo';
const W=2000,H=1000;
const land=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));
const cn=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
// latitudes 84N..-58S mapped to full height
const proj=geoEquirectangular().scale(W/(2*Math.PI)).translate([W/2,H/2]);
// crop: keep y for lat 84..-58 -> compute later via viewBox
const p=geoPath(proj).digits(1);
const L=p(feature(land,land.objects.land));
const B=p(mesh(cn,cn.objects.countries,(a,b)=>a!==b));
const y1=proj([0,80])[1], y2=proj([0,-58])[1];
const C={Moscow:[37.62,55.75],Sydney:[151.21,-33.86],Tokyo:[139.69,35.69],Copenhagen:[12.57,55.68],Madrid:[-3.70,40.42],London:[-0.13,51.51],Rio:[-43.17,-22.97],"New York":[-74.0,40.71]};
const cities={};for(const k in C){const [x,y]=proj(C[k]);cities[k]=[+(x).toFixed(1),+(y-y1).toFixed(1)];}
const LIGHTS=[[116.4,39.9],[121.5,31.2],[77.2,28.6],[72.9,19.1],[88.4,22.6],[106.8,-6.2],[100.5,13.8],[103.8,1.35],[126.98,37.57],[135.5,34.7],[114.2,22.3],[120.98,14.6],[31.2,30.0],[3.4,6.5],[36.8,-1.3],[28.0,-26.2],[18.4,-33.9],[2.35,48.86],[13.4,52.5],[12.5,41.9],[16.37,48.2],[21.0,52.2],[30.5,50.45],[28.97,41.0],[30.3,59.9],[44.5,40.2],[51.4,35.7],[55.3,25.3],[46.7,24.7],[67.0,24.9],[90.4,23.8],[-99.1,19.4],[-58.4,-34.6],[-46.6,-23.5],[-77.0,-12.05],[-74.1,4.7],[-70.6,-33.45],[-87.6,41.9],[-118.2,34.05],[-122.4,37.8],[-79.4,43.65],[-73.6,45.5],[-80.2,25.8],[-95.4,29.8],[-84.4,33.75],[-77.0,38.9],[-122.3,47.6],[-104.99,39.7],[144.96,-37.8],[153.0,-27.5],[115.86,-31.95],[174.76,-36.85],[-9.14,38.7],[4.9,52.37],[18.07,59.33],[10.75,59.9],[24.94,60.17],[-6.26,53.35],[2.17,41.39],[9.19,45.46],[23.73,37.98],[60.6,56.8],[82.9,55.0],[104.3,52.3],[131.9,43.1],[49.1,55.8],[39.7,47.2],[73.4,54.98],[37.6,-0.0],[32.6,0.3],[-0.19,5.6],[-17.45,14.7],[-7.6,33.6],[10.18,36.8],[-66.9,10.5],[-79.5,9.0],[-90.5,14.6],[-82.4,23.1],[-69.9,18.5],[-157.86,21.3],[-149.9,61.2],[-114.07,51.05],[-123.1,49.3]];
const lights=LIGHTS.map(c=>{const [x,y]=proj(c);return [+(x).toFixed(1),+(y-y1).toFixed(1)];});
const out={W,H:+(y2-y1).toFixed(1),y1:+y1.toFixed(1),land:L,borders:B,cities,lights};
fs.writeFileSync('map.json',JSON.stringify(out));
console.log(L.length,B.length,out.H);
