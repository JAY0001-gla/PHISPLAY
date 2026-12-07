// Deterministic 1200 x 630 PNG artwork. No browser, native image library or network required.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";
import { ROOM_SEARCH, WING_SEARCH } from "../src/lib/search-metadata.ts";
import { SOCIAL_WIDTH as W, SOCIAL_HEIGHT as H } from "../src/lib/social-metadata.ts";

const glyphs = {
 A:"0E11111F111111", B:"1E11111E11111E", C:"0E11101010110E", D:"1E11111111111E",
 E:"1F10101E10101F", F:"1F10101E101010", G:"0E11101711110F", H:"1111111F111111",
 I:"1F04040404041F", J:"0702020212120C", K:"11121418141211", L:"1010101010101F",
 M:"111B1515111111", N:"11191915131311", O:"0E11111111110E", P:"1E11111E101010",
 Q:"0E11111115120D", R:"1E11111E141211", S:"0F10100E01011E", T:"1F040404040404",
 U:"1111111111110E", V:"11111111110A04", W:"1111111515150A", X:"11110A040A1111",
 Y:"11110A04040404", Z:"1F01020408101F",
 0:"0E11131519110E", 1:"040C040404040E", 2:"0E11010204081F", 3:"1E01010601011E",
 4:"02060A121F0202", 5:"1F10101E01011E", 6:"0E10101E11110E", 7:"1F010204080808",
 8:"0E11110E11110E", 9:"0E11110F01010E",
 "-":"0000001F000000", ".":"00000000000C0C", "/":"01010204081010",
 "&":"0C12140C15120D", ":":"000C0C000C0C00", " ":"00000000000000",
};
const palette = [[10,16,24],[16,25,35],[32,45,57],[245,247,250],[255,77,77],[151,168,184],[27,38,49],[76,95,110]];
const root = fileURLToPath(new URL("../", import.meta.url));
export const cards = [
 {key:"home", title:"Experience cyber attacks before they happen", type:"INTERACTIVE THREAT MUSEUM", footer:"28 CASES / 5 WINGS"},
 {key:"about", title:"Awareness begins before the click", type:"ABOUT PHISPLAY", footer:"CREATED BY JAY SHARMA"},
 {key:"resources", title:"Cyber awareness resources", type:"FIELD MANUAL", footer:"RECOGNIZE / VERIFY / RESPOND"},
 ...Object.entries(ROOM_SEARCH).map(([slug,[title]],i)=>({key:"room-"+slug,title,type:"CASE FILE / "+String(i+1).padStart(2,"0"),footer:"INTERACTIVE SECURITY AWARENESS"})),
 ...Object.entries(WING_SEARCH).map(([slug,[title]],i)=>({key:"wing-"+slug,title,type:"MUSEUM WING / "+String(i+1).padStart(2,"0"),footer:"EXPLORE THE CASE COLLECTION"})),
];

function chunk(type,data) {
  const name=Buffer.from(type); let crc=0xffffffff;
  for(const byte of Buffer.concat([name,data])) {
    crc^=byte;
    for(let i=0;i<8;i++) crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  }
  const size=Buffer.alloc(4); size.writeUInt32BE(data.length);
  const sum=Buffer.alloc(4); sum.writeUInt32BE((crc^0xffffffff)>>>0);
  return Buffer.concat([size,name,data,sum]);
}
export function renderCard(card) {
  const p=Buffer.alloc(W*H);
  function rect(x,y,w,h,color) {
    x=Math.max(0,Math.floor(x)); y=Math.max(0,Math.floor(y));
    for(let row=y;row<Math.min(H,y+h);row++) p.fill(color,row*W+x,row*W+Math.min(W,x+w));
  }
  function line(x,y,x2,y2,color) {
    const n=Math.max(Math.abs(x2-x),Math.abs(y2-y),1);
    for(let i=0;i<=n;i++) rect(Math.round(x+(x2-x)*i/n),Math.round(y+(y2-y)*i/n),2,2,color);
  }
  function txt(str,x,y,scale,color) {
    for(const c of str.toUpperCase()) {
      const glyph=glyphs[c]??glyphs[" "];
      for(let row=0;row<7;row++) {
        const bits=parseInt(glyph.slice(row*2,row*2+2),16);
        for(let col=0;col<5;col++) if(bits&(1<<(4-col))) rect(x+col*scale,y+row*scale,scale,scale,color);
      }
      x+=scale*6;
    }
  }
  function wrap(str,max) {
    const lines=[]; let current="";
    for(const word of str.toUpperCase().split(/\s+/)) {
      if(current && current.length+1+word.length>max) { lines.push(current);current=word; }
      else current+=(current?" ":"")+word;
    }
    if(current)lines.push(current);return lines;
  }
  // Museum dossier: dark slate grid, red accent, cream lettering, right-side radar motif.
  for(let x=0;x<W;x+=40) rect(x,0,1,H,1);
  for(let y=0;y<H;y+=40) rect(0,y,W,1,1);
  rect(0,0,W,12,4);rect(0,H-8,W,8,4);
  rect(36,36,1128,2,2);rect(36,592,1128,2,2);
  rect(36,36,2,558,2);rect(1162,36,2,558,2);
  rect(66,67,14,14,4);txt("PHISPLAY",94,58,5,3);
  txt(card.type,66,133,3,5);
  rect(66,163,734,2,2);
  // Geometric evidence scanner on the right.
  const cx=1004,cy=317;
  for(const r of [54,92,132]) {
    for(let a=0;a<360;a+=1) {
      const rad=a*Math.PI/180;
      rect(Math.round(cx+Math.cos(rad)*r),Math.round(cy+Math.sin(rad)*r),2,2,r===92?7:2);
    }
  }
  line(cx-142,cy,cx+142,cy,2);line(cx,cy-142,cx,cy+142,2);
  line(cx,cy,cx+94,cy-94,4);
  rect(cx-6,cy-6,12,12,4);
  for(const [x,y] of [[cx+74,cy+56],[cx-50,cy-66],[cx+29,cy-113]]) rect(x,y,8,8,5);
  rect(839,145,2,343,2);
  let scale=6, lines=wrap(card.title,20);
  if(lines.length>4 || lines.some(l=>l.length>20)){scale=5;lines=wrap(card.title,24);}
  const height=lines.length*scale*9;
  const start=Math.max(187,Math.round(333-height/2));
  for(let i=0;i<lines.length;i++)txt(lines[i],66,start+i*scale*9,scale,3);
  rect(66,500,734,2,2);
  txt(card.footer,66,528,3,5);
  txt("PHISPLAY.VERCEL.APP",66,560,2,5);
  txt("SCAN / 01",931,516,3,4);
  const raw=Buffer.alloc((W+1)*H);
  for(let y=0;y<H;y++) p.copy(raw,y*(W+1)+1,y*W,(y+1)*W);
  const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(W);ihdr.writeUInt32BE(H,4);ihdr[8]=8;ihdr[9]=3;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ihdr),chunk("PLTE",Buffer.from(palette.flat())),chunk("IDAT",deflateSync(raw,{level:9})),chunk("IEND",Buffer.alloc(0))]);
}
// 96px raster export of the existing favicon.svg, for search crawler compatibility.
export const faviconPng = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAMAAADVRocKAAAASFBMVEUfHycKDxhrb3XMz9OjpqsJDxd3Ky+bNDc1OkG6vMC+wsYAACsKEBj09vn9TEwAAACDh4x2e4Hn6ewJEhgJEBgKEBhNU1lZIyj3qP04AAAAGHRSTlP4qf///2L//////wb+//8A////GdZR//9gqtmNAAABj0lEQVR42u3a626EIBAF4AFBt+3gBUTf/02rdWskzVZFThoaz183fusgCAFqljgtek6WXviP541pub3g5PEbwDMiYgU0Y9K7BfDMQIEax7iIGRBAYGppQj4AMzWkoQBrElhAUI8FemJwbuAGMge63yKHx2XA7KVQAxaYYlvCArvEdWCq1AMMGDuAAWMGNGAJDJgCDZgODbwqUjLAyIvAextEKXusFQ4D7Y/LgwoFSg0wywM1ugSEggIAXGx+8YYA5G4rXwRo2xPQgMkesFk2Mvo1RXc08FCReLBTwcQRMFzDPzh//smUmU9b4BMv8NQRPfkFT99tm/ESKukiMJw6djL5MrYFLMRv4Ab+HTCW5QgEqvorFQigeg1BgHoTBFBtgQoA1PXrR0gBjCEwJgfKECjzA+Alim7kw4l9TY8nsqOdGDLjhoqIKp0b7M4lYrjOZAcEvNVI+M1S+HZvg62RI+CZgblC86kEZCu4GXC4Ivnl4AZM0OvZFoH6/99A49P3aOE2p3NmQiTc3yeh3fO+nynYuPA/AorWAAAAAElFTkSuQmCC", "base64");
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  writeFileSync(resolve(root,"public/favicon.png"),faviconPng);
  const dir=resolve(root,"public/social");mkdirSync(dir,{recursive:true});
  for(const card of cards)writeFileSync(resolve(dir,card.key+".png"),renderCard(card));
  console.log("Generated "+cards.length+" static social preview PNGs.");
}
