function timelineImagePath(id){
    if(!timelineImageIds.has(id))return "";
    return timelineEmbedded?.[id]||timelineAssetRoot+id+".webp";
}
function makeTimelineImage(id,alt,className){
    const path=timelineImagePath(id);
    if(!path)return null;
    const photo=document.createElement("img");
    photo.className=className;photo.alt=alt?(timelineAlt[id]||alt):"";photo.decoding="async";
    photo.dataset.timelineId=id;
    photo.width=1672;photo.height=941;
    photo.dataset.timelineSource=path;
    return photo;
}
function startTimelineImage(photo){
    const id=photo.dataset.timelineId;
    const source=photo.dataset.timelineSource;
    if(timelineOptimized&&!timelineEmbedded&&timelineImageIds.has(id)){
        const thumb=photo.classList.contains("timeline-thumb")||photo.classList.contains("history-thumb");
        photo.sizes=thumb?"(max-width: 700px) 180px, 220px":"(max-width: 700px) 100vw, 720px";
        const stem=timelineAssetRoot+"_optimized/"+id;
        photo.addEventListener("error",event=>{
            if(!photo.hasAttribute("srcset"))return;
            event.stopImmediatePropagation();
            photo.removeAttribute("srcset");photo.removeAttribute("sizes");
            photo.src=source;
        },{capture:true,once:true});
        photo.srcset=stem+"-400.webp 400w, "+stem+"-800.webp 800w"+(thumb?"":", "+source+" 1672w");
        photo.src=stem+(thumb?"-400.webp":"-800.webp");
    }else photo.src=source;
}
function replaceTimelineArtwork(svg,id,alt,extraClass){
    if(!svg)return;
    const previous=svg.previousElementSibling;
    if(previous&&previous.classList.contains("timeline-photo")){
        if(previous.dataset.timelineSource===timelineImagePath(id)&&previous.alt===(alt?(timelineAlt[id]||alt):""))return;
        previous.remove();
    }
    svg.classList.remove("timeline-artwork-replaced");svg.removeAttribute("aria-hidden");
    const photo=makeTimelineImage(id,alt,"timeline-photo"+(extraClass?" "+extraClass:""));
    if(!photo)return;
    photo.hidden=true;
    photo.addEventListener("load",()=>{
        if(!photo.isConnected)return;
        photo.hidden=false;svg.classList.add("timeline-artwork-replaced");svg.setAttribute("aria-hidden","true");
    },{once:true});
    photo.addEventListener("error",()=>{
        if(!photo.isConnected)return;
        photo.remove();svg.classList.remove("timeline-artwork-replaced");svg.removeAttribute("aria-hidden");
    },{once:true});
    svg.before(photo);startTimelineImage(photo);
}

function showTimelineArtwork(useId,item){
    const use=document.getElementById(useId);
    const id=item.art&&timelineImageIds.has(item.art)?item.art:item.id;
    replaceTimelineArtwork(use&&use.closest("svg"),id,timelineAlt[id]||item.name||item.short||item.title||id,
        useId==="type-art-use"?"timeline-photo--type":"");
}
function decorate(button,item,symbolId,context,index){
    const ns="http://www.w3.org/2000/svg";
    const symbol=document.getElementById(symbolId);
    if(!symbol){throw new Error("Missing timeline artwork: "+symbolId);}
    const thumb=document.createElementNS(ns,"svg");
    thumb.setAttribute("viewBox",symbol.getAttribute("viewBox")||"0 0 420 300");
    thumb.setAttribute("aria-hidden","true");thumb.setAttribute("focusable","false");
    thumb.classList.add("timeline-thumb");
    const use=document.createElementNS(ns,"use");
    use.setAttribute("href","#"+symbolId);thumb.append(use);
    button.classList.add("timeline-event");button.dataset.ordinal=String(index+1);
    const id=item.art&&timelineImageIds.has(item.art)?item.art:item.id;button.dataset.timelineKey=id;
    button.prepend(thumb);
    const photo=makeTimelineImage(id,"","timeline-thumb");
    if(photo){
        photo.setAttribute("aria-hidden","true");photo.loading="lazy";
        photo.addEventListener("error",()=>{if(photo.isConnected)photo.replaceWith(thumb);},{once:true});
        thumb.replaceWith(photo);startTimelineImage(photo);
    }
    if(context){
        const meta=document.createElement("span");meta.className="timeline-context";
        meta.textContent=context;button.append(meta);
    }
}
function centerTimeline(host,card,behavior){
    const frame=host.getBoundingClientRect(),target=card.getBoundingClientRect();
    host.scrollTo({left:Math.max(0,host.scrollLeft+target.left-frame.left-(host.clientWidth-target.width)/2),top:Math.max(0,host.scrollTop+target.top-frame.top-(host.clientHeight-target.height)/2),behavior});
}
function setupGallery(id,label,note,vertical){
    const host=document.getElementById(id);if(!host||host.dataset.timelineReady)return;
    host.dataset.timelineReady="true";const toolbar=document.createElement("div");
    toolbar.className="timeline-toolbar";
    const text=document.createElement("div"),heading=document.createElement("h2"),hint=document.createElement("p");
    heading.textContent=label;hint.textContent=note;text.append(heading,hint);toolbar.append(text);
    if(id!=="sign-list"){
        const controls=document.createElement("div");controls.className="timeline-arrows";
        for(const direction of [-1,1]){
            const button=document.createElement("button");button.type="button";
            button.textContent=vertical?(direction<0?"↑":"↓"):(direction<0?"←":"→");
            button.setAttribute("aria-label",direction<0?timelineLabels.previous:timelineLabels.next);button.setAttribute("aria-controls",id);
            button.addEventListener("click",()=>{
                const distance=Math.max(100,(vertical?host.clientHeight:host.clientWidth)*.8);
                const behavior=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";
                host.scrollBy(vertical?{top:direction*distance,behavior}:{left:direction*distance,behavior});
            });
            controls.append(button);
        }
        toolbar.append(controls);
        let drag=null,suppress=false;
        host.addEventListener("pointerdown",e=>{
            if(e.pointerType!=="mouse"||e.button!==0){return;}
            suppress=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:host.scrollLeft,top:host.scrollTop,moved:false};
        });
        host.addEventListener("pointermove",e=>{
            if(!drag||drag.id!==e.pointerId||!(e.buttons&1)){return;}
            const delta=vertical?e.clientY-drag.y:e.clientX-drag.x;
            if(!drag.moved&&Math.abs(delta)<7){return;}
            if(!drag.moved){drag.moved=true;host.setPointerCapture(e.pointerId);host.classList.add("timeline-dragging");}
            if(vertical){host.scrollTop=drag.top-delta;}else{host.scrollLeft=drag.left-delta;}
            e.preventDefault();
        });
        const finish=e=>{
            if(!drag||drag.id!==e.pointerId){return;}
            suppress=drag.moved;drag=null;host.classList.remove("timeline-dragging");
            if(host.hasPointerCapture(e.pointerId)){host.releasePointerCapture(e.pointerId);}
        };
        host.addEventListener("pointerup",finish);host.addEventListener("pointercancel",finish);host.addEventListener("lostpointercapture",finish);
        host.addEventListener("click",e=>{if(suppress&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();suppress=false;}},true);
    }
    host.parentNode.insertBefore(toolbar,host);
}
function moveBefore(target,selectors){
    const detail=document.querySelector(target);
    for(const selector of selectors){detail.parentNode.insertBefore(document.querySelector(selector),detail);}
}
/** Keep the actual buttons alive when only the active/visited state changes. */
function syncTimelineCards(host,items,active,visited,visitedClass="visited",attribute="aria-current"){
    const cards=Array.from(host.children);
    if(cards.length!==items.length||cards.some((card,i)=>card.dataset.timelineKey!==items[i].id))return false;
    cards.forEach((card,i)=>{
        const id=items[i].id;card.setAttribute(attribute,String(id===active));
        if(visited)card.classList.toggle(visitedClass,visited.has(id));
    });
    return true;
}

/** Stable controls for immutable filter, comparison and model lists. */
function syncTimelinePressed(host,items,active){
    const controls=Array.from(host.children);
    if(controls.length!==items.length||controls.some(node=>node.tagName!=="BUTTON"))return false;
    controls.forEach((node,i)=>node.setAttribute("aria-pressed",String((Array.isArray(items[i])?items[i][0]:items[i].id)===active)));
    return true;
}
