"use client";

import * as React from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { ArrowUp, FileText, Plus, X } from "lucide-react";

export interface FileDropProps {
  limit?: number;
  maxMB?: number;
  lang?: string;
  onChange?: (files:File[])=>void;
}

const keyOf=(f:File)=>[f.name,f.size,f.lastModified].join("-");
function fileSize(bytes:number) {
  if(bytes<1024) return bytes+" B";
  if(bytes<1048576) return Math.ceil(bytes/1024)+" KB";
  return (bytes/1048576).toFixed(1)+" MB";
}

// Only file metadata is rendered. The caller owns storage and network requests.
export function FileDrop({limit=3,maxMB=10,lang="zh",onChange}:FileDropProps){
  const zh=lang==="zh";
  const cap=Math.max(1,Math.floor(limit));
  const [files,setFiles]=React.useState<File[]>([]);
  const [note,say]=React.useState("");
  const update=(next:File[])=>{setFiles(next);onChange?.(next);};
  React.useEffect(()=>{
    const valid=files.filter(f=>f.size<=maxMB*1048576).slice(0,cap);
    if(valid.length!==files.length){setFiles(valid);onChange?.(valid);}
  },[cap,maxMB,files,onChange]);
  React.useEffect(()=>say(""),[cap,maxMB]);
  const onDrop=(incoming:File[], rejected:FileRejection[])=>{
    const all=[...new Map([...files,...incoming].map(file=>[keyOf(file),file])).values()];
    const unique=all.slice(0,cap);
    say(rejected.length?(zh?"有文件超过大小限制":"Some files exceed the size limit"):
      all.length>cap?(zh?"最多选 "+cap+" 个文件":"Maximum "+cap+" files"):
      all.length<files.length+incoming.length?(zh?"已忽略重复文件":"Skipped duplicates"):"");
    update(unique);
  };
  const {getRootProps,getInputProps,isDragActive,isDragReject,open}=useDropzone({
    onDrop,maxSize:Math.max(0,maxMB)*1048576,noClick:true,noKeyboard:true,multiple:cap>1,
  });
  const add=zh?"选择文件":"Choose files";
  const message=note || (zh?"最多 "+cap+" 个，每个不超过 "+maxMB+" MB":"Up to "+cap+" files, "+maxMB+" MB each");
  return <section className="fd-root">
    <style>{`
      .fd-root { width:100%; height:100%; aspect-ratio:1.5; container-type:inline-size; display:grid; place-items:center; background:#dfedfc; color:#182e52; font:510 16px/1.3 "Inter Variable","Kiln SC",sans-serif; }
      .fd-root * { box-sizing:border-box; }
      .fd-root button { border:0; background:none; color:inherit; padding:0; margin:0; font:inherit; cursor:pointer; }
      .fd-root button:focus-visible { outline:2px solid #1f5fb1; outline-offset:3px; }
      .fd-root .fd-zone { position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; width:89%; height:55.5cqw; background:#f5faffbd; border:1.5px dashed #86a9ce; border-radius:4.25cqw; font-size:3.78cqw; transition:background .2s,border-color .2s; }
      .fd-root .fd-zone:has(.fd-open:hover),.fd-root [data-active=true] { background:#f6fbff; border-color:#2560ac; }
      .fd-root .fd-open { color:#2158ac; position:relative; width:100%; height:38cqw; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:2.5cqw; }
      .fd-root .fd-open strong { font:610 5.65cqw/1.22 "Inter Tight Variable",sans-serif; letter-spacing:-.028em; color:#142f55; }
      .fd-root .fd-papers { width:25cqw; height:23cqw; position:relative; }
      .fd-root .fd-papers i { width:16cqw; height:21cqw; position:absolute; top:1cqw; left:4.5cqw; border-radius:2cqw; box-shadow:inset 0 0 0 1px #13254014,0 1.7cqw 4cqw -1cqw #152e5b47; transition:transform .38s cubic-bezier(.18,.96,.25,1.25); transform-origin:50% 90%; }
      .fd-root .fd-papers i:first-child { background:#ffb749; transform:translateX(-4cqw) rotate(-24deg); }
      .fd-root .fd-papers i:nth-child(2) { background:linear-gradient(145deg,#69baff,#1459c3); transform:translateX(4cqw) rotate(23deg); }
      .fd-root .fd-papers i:last-child { display:grid; place-items:center; color:#165ace; background:linear-gradient(160deg,#fff,#f6f8fc); transform:translateY(-1.7cqw); }
      .fd-root .fd-papers svg { width:8cqw; height:8cqw; }
      .fd-root :is(.fd-open:hover,.fd-open:focus-visible,[data-active=true]) .fd-papers i:first-child { transform:translateX(-6cqw) rotate(-35deg); }
      .fd-root :is(.fd-open:hover,.fd-open:focus-visible,[data-active=true]) .fd-papers i:nth-child(2) { transform:translateX(6cqw) rotate(35deg); }
      .fd-root :is(.fd-open:hover,.fd-open:focus-visible,[data-active=true]) .fd-papers i:last-child { transform:translateY(-4cqw); }
      .fd-root .fd-help { margin-top:2cqw; font-size:3.48cqw; color:#4f6582; white-space:nowrap; }
      .fd-root .fd-help[data-error=true] { color:#af352c; }
      .fd-root .fd-files { width:88%; max-height:29.4cqw; margin:0; padding:0; list-style:none; overflow:auto; scrollbar-width:thin; }
      .fd-root .fd-files li,.fd-root .fd-title { display:flex; align-items:center; gap:1.7cqw; height:9.75cqw; }
      .fd-root .fd-title { width:88%; justify-content:space-between; font-size:4.6cqw; margin-bottom:1.3cqw; }
      .fd-root .fd-files li { border-bottom:1px solid #b1c8e5ad; }
      .fd-root .fd-files span { min-width:0; flex:1; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
      .fd-root .fd-files small { color:#4f6582; font-size:3.14cqw; }
      .fd-root .fd-files svg,.fd-root .fd-title svg { width:4.4cqw; height:4.4cqw; }
      .fd-root .fd-files button,.fd-root .fd-title button { display:grid; place-items:center; width:7.5cqw; height:7.5cqw; border-radius:50%; }
      .fd-root .fd-title button { background:#215fbc; color:white; }
      .fd-root .fd-files button:hover { background:#d7e6f8; }
      @media(prefers-reduced-motion:reduce){.fd-root .fd-papers i {transition:none}}
    `}</style>
    <div {...getRootProps({className:"fd-zone",role:"group","aria-label":add})} data-active={isDragActive}>
      <input {...getInputProps()} />
      {!files.length ? <button type="button" className="fd-open" aria-label={add} onClick={open}>
        <span className="fd-papers" aria-hidden="true"><i/><i/><i><ArrowUp strokeWidth={2.4}/></i></span>
        <strong>{isDragActive?"Drop here":"Drop or browse"}</strong>
      </button> : <>
        <div className="fd-title"><strong>Files · {files.length}</strong>
          {files.length<cap && <button type="button" onClick={open} aria-label={add}><Plus/></button>}
        </div>
        <ul className="fd-files">{files.map(f=><li key={keyOf(f)}><FileText/>
          <span title={f.name}>{f.name}</span><small>{fileSize(f.size)}</small>
          <button type="button" aria-label={(zh?"移除 ":"Remove ")+f.name} onClick={()=>{update(files.filter(file=>file!==f));say("");}}><X/></button>
        </li>)}</ul>
      </>}
      <span className="fd-help" role="status" data-error={isDragReject||!!note}>{isDragReject?(zh?"文件过大":"File too large"):message}</span>
    </div>
  </section>;
}

export default FileDrop;
