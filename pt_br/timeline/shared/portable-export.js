/** Create a truly portable activity without relying on the catalogue's directory structure. */
async function timelineDataURL(blob){
    return new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(String(reader.result));
        reader.onerror=()=>reject(reader.error||new Error("Unable to encode image"));
        reader.readAsDataURL(blob);
    });
}
async function timelineExportImage(blob){
    if(!blob.type.startsWith("image/")||!blob.size)throw new Error("Invalid timeline image");
    let image,objectURL;
    try{
        if(typeof createImageBitmap==="function"){
            try{image=await createImageBitmap(blob);}catch(_){/* Try the native HTML image decoder. */}
        }
        if(!image){
            objectURL=URL.createObjectURL(blob);image=new Image();
            await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=objectURL;});
        }
        const width=image.width||image.naturalWidth,height=image.height||image.naturalHeight;
        if(!width||!height)throw new Error("Invalid image dimensions");
        if(width<=800)return timelineDataURL(blob);
        const canvas=document.createElement("canvas");
        canvas.width=800;canvas.height=Math.round(height*800/width);
        const context=canvas.getContext("2d");
        if(!context)return timelineDataURL(blob);
        context.drawImage(image,0,0,canvas.width,canvas.height);
        const encoded=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",.82));
        return timelineDataURL(encoded&&encoded.size<blob.size?encoded:blob);
    }finally{
        if(image&&typeof image.close==="function")image.close();
        if(objectURL)URL.revokeObjectURL(objectURL);
    }
}
/** Retry the original when a responsive variant is missing, corrupt or unreachable. */
async function timelineFetchExportImage(assetRoot,id,optimized){
    const candidates=optimized?["_optimized/"+id+"-800.webp",id+".webp"]:[id+".webp"];
    let failure;
    for(const path of candidates){
        try{
            const response=await fetch(new URL(path,assetRoot));
            if(!response.ok)throw new Error("HTTP "+response.status);
            return await timelineExportImage(await response.blob());
        }catch(error){failure=error;}
    }
    throw new Error("Unable to export timeline image: "+id,{cause:failure});
}
async function makePortableTimeline(html,sourceURL){
    const config=html.match(/const timelineImageIds = new Set\((\[[^\n]+\])\);/);
    const root=html.match(/const timelineAssetRoot = ("[^"\n]+");/);
    if(!html.includes("const timelineEmbedded = null;"))return html;
    if(!config||!root)throw new Error("Incomplete timeline image configuration");
    const ids=JSON.parse(config[1]),relative=JSON.parse(root[1]);
    if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>typeof id!=="string"||!/^[a-z0-9-]+$/.test(id)))throw new Error("Invalid timeline image inventory");
    if(!/^(?:images\/|\.\.\/\.\.\/pt_br\/timeline\/images\/)[a-z0-9-]+\/$/.test(relative))throw new Error("Invalid timeline image root");
    const assetRoot=new URL(relative,sourceURL);
    if(assetRoot.origin!==new URL(sourceURL).origin)throw new Error("External timeline image root");
    const optimized=html.includes("const timelineOptimized = true;");
    const embedded=Object.create(null);let next=0;
    async function worker(){
        while(next<ids.length){
            const id=ids[next++];
            embedded[id]=await timelineFetchExportImage(assetRoot,id,optimized);
        }
    }
    await Promise.all(Array.from({length:Math.min(4,ids.length)},worker));
    if(Object.keys(embedded).length!==ids.length)throw new Error("Incomplete timeline export");
    // Each value is a data URL generated from a successfully decoded image.
    return html.replace("const timelineEmbedded = null;","const timelineEmbedded = "+JSON.stringify(Object.fromEntries(ids.map(id=>[id,embedded[id]])))+";")
        .replace("const timelineOptimized = true;","const timelineOptimized = false;");
}
