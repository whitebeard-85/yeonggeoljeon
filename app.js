"use strict";
const releases = window.RELEASES || [];
const create = (tag, className, text) => { const el=document.createElement(tag); if(className)el.className=className; if(text!==undefined)el.textContent=text; return el; };
const isSafeUrl = value => {try{return new URL(value).protocol==="https:";}catch{return false;}};
const timeline = document.querySelector("#timeline");
const cards = document.querySelector("#release-cards");
for (const r of releases) {
  const row=create("article","timeline-row");
  const info=create("div");
  info.append(create("h3","",r.title),create("p","",r.notes));
  row.append(create("div","version-label",r.version),info,create("span","status",r.status));
  timeline.append(row);
  const card=create("article","release-card");
  card.append(create("span","status",r.status),create("h3","",r.title),create("p","",r.description));
  if (isSafeUrl(r.url)) {
    const link=create("a","button primary","공식 배포처 열기 ↗");
    link.href=r.url;link.target="_blank";link.rel="noopener noreferrer";card.append(link);
  } else {
    const button=create("button","button", "다운로드 링크 미등록");button.disabled=true;card.append(button);
  }
  if (/^[a-f0-9]{64}$/i.test(r.sha256)) {
    const b=create("button","copy-button","공식 SHA-256 입력");b.addEventListener("click",()=>{document.querySelector("#hash-input").value=r.sha256;document.querySelector("#hash-input").focus();});card.append(b);
  }
  cards.append(card);
}
const toggle=document.querySelector(".nav-toggle"),nav=document.querySelector("#navigation");
const closeMenu=()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","메뉴 열기");};
toggle.addEventListener("click",()=>{const expanded=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(expanded));toggle.setAttribute("aria-label",expanded?"메뉴 닫기":"메뉴 열기");});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
const sections=[...document.querySelectorAll("section[id]")];
const links=[...nav.querySelectorAll("a")];
if("IntersectionObserver" in window){
 const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){links.forEach(a=>{const active=a.hash==="#"+e.target.id;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}},{rootMargin:"-20% 0px -60% 0px"});sections.forEach(s=>observer.observe(s));
}
const fileInput=document.querySelector("#file-input"),drop=document.querySelector("#drop-zone"),filename=document.querySelector("#file-name"),hashInput=document.querySelector("#hash-input"),verify=document.querySelector("#verify-button"),result=document.querySelector("#verify-result"),copy=document.querySelector("#copy-button");
let file=null,computed="",busy=false,revision=0;
function pick(f){revision++;file=f||null;computed="";result.textContent="";copy.hidden=true;filename.textContent=file?file.name+" · "+(file.size/1024/1024).toFixed(2)+" MB":"검사할 압축 파일을 선택하세요.";verify.disabled=!file||busy;}
fileInput.addEventListener("change",()=>pick(fileInput.files[0]));
["dragover","dragenter"].forEach(name=>drop.addEventListener(name,e=>{e.preventDefault();drop.classList.add("drag");}));
["dragleave","drop"].forEach(name=>drop.addEventListener(name,e=>{e.preventDefault();drop.classList.remove("drag");}));
drop.addEventListener("drop",e=>pick(e.dataTransfer.files[0]));
verify.addEventListener("click",async()=>{
 if(!file||busy)return;
 const expected=hashInput.value.trim().toLowerCase();
 if(expected&&!/^[a-f0-9]{64}$/.test(expected)){result.textContent="공식 해시는 64자리 16진수로 입력해 주세요.";return;}
 if(!crypto.subtle){result.textContent="HTTPS 또는 localhost에서 파일 검사 기능을 사용할 수 있습니다.";return;}
 const selected=file,id=revision;busy=true;verify.disabled=true;copy.hidden=true;result.textContent="해시를 계산하고 있습니다… 큰 파일은 잠시 기다려 주세요.";
 try{const bytes=await selected.arrayBuffer();const digest=await crypto.subtle.digest("SHA-256",bytes);const hash=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,"0")).join("");if(id!==revision)return;computed=hash;result.textContent=(expected?(expected===hash?"일치: 공식 해시와 동일합니다.":"불일치: 공식 배포처와 파일을 다시 확인하세요."):"계산된 SHA-256")+"\n"+hash;copy.hidden=false;}
 catch(e){if(id===revision)result.textContent="파일을 읽지 못했습니다. 큰 파일은 운영체제의 해시 도구를 이용해 주세요.";}
 finally{busy=false;verify.disabled=!file;}
});
copy.addEventListener("click",async()=>{if(!computed)return;try{await navigator.clipboard.writeText(computed);copy.textContent="복사됨";setTimeout(()=>copy.textContent="해시 복사",1500);}catch{copy.textContent="직접 선택하여 복사해 주세요";}});
