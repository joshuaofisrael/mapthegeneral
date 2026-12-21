/**
 * The static export already contains the full page. Next hydrates it from the
 * inline flight payload. If that payload is missing its root row, the client
 * throws "Connection closed" and replaces the document with an empty tree
 * (blank page, empty title). This script remembers the server HTML and puts
 * it back if that happens. It does not reinsert scripts, so the failed client
 * runtime cannot wipe the page again.
 */
const SOURCE = `(function(){
  if(!document.documentElement)return;
  var snap="",title="",armed=false,busy=false,timer=0;
  function text(id){var n=document.getElementById(id);return n&&n.innerText?n.innerText.replace(/\\s+/g," ").trim():"";}
  function healthy(){return text("main").length>40&&!!document.querySelector("header")&&!!document.querySelector("footer")&&!!document.title;}
  function grab(){
    if(busy)return;
    if(healthy()){snap=document.body.innerHTML;title=document.title;armed=true;}
  }
  function restore(){
    if(!armed||busy||healthy())return;
    busy=true;
    var t=document.createElement("template");
    t.innerHTML=snap;
    t.content.querySelectorAll("script").forEach(function(s){if(s.parentNode)s.parentNode.removeChild(s);});
    document.body.replaceChildren(t.content);
    if(title)document.title=title;
    busy=false;
  }
  function later(){
    if(timer)clearTimeout(timer);
    timer=setTimeout(function(){timer=0;if(armed&&!healthy())restore();},500);
  }
  new MutationObserver(function(){grab();if(armed&&!healthy())later();}).observe(document.documentElement,{childList:true,subtree:true});
  grab();
  window.addEventListener("load",function(){grab();later();});
})();`;

export function StaticShellGuard() {
  return <script dangerouslySetInnerHTML={{ __html: SOURCE }} />;
}
