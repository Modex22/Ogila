import fs from 'node:fs';
let s=fs.readFileSync('src/main.jsx','utf8');
const old="href={`https://afends.com/${col[0]==='CONNECT'?'pages/social':`pages/${t.toLowerCase().replaceAll(' ','-')}`}`}";
s=s.replace(old,"href={new URL(data.footerLinks.find(x=>x.text.toLowerCase()===t.toLowerCase())?.href||'/','https://afends.com').href}");
fs.writeFileSync('src/main.jsx',s);
