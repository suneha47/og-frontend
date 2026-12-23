/* OG Gift Hampers Assistant — added 2026-12-23 */
(function(){
  var WA='918146805002';
  var css='#ogAsstBtn{position:fixed;right:18px;bottom:18px;z-index:99999;background:#111;color:#f5c542;border:2px solid #f5c542;border-radius:999px;padding:13px 20px;font:600 15px system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}'
  +'#ogAsstBox{position:fixed;right:18px;bottom:80px;z-index:99999;width:min(360px,92vw);max-height:72vh;display:none;flex-direction:column;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.35);font-family:system-ui,sans-serif}'
  +'#ogAsstHead{background:#111;color:#f5c542;padding:14px 16px;font-weight:700}'
  +'#ogAsstHead small{display:block;color:#fff;font-weight:400;font-size:12px;margin-top:2px}'
  +'#ogAsstMsgs{padding:14px;overflow-y:auto;background:#faf7ef;flex:1}'
  +'.ogMsg{max-width:85%;padding:10px 12px;border-radius:14px;margin:0 0 10px;font-size:14px;line-height:1.45}'
  +'.ogBot{background:#fff;border:1px solid #eadfbe}'
  +'.ogUser{background:#111;color:#fff;margin-left:auto}'
  +'#ogAsstChips{padding:8px 12px;display:flex;flex-wrap:wrap;gap:6px;background:#fff}'
  +'.ogChip{border:1px solid #d9b64a;background:#fff8e1;border-radius:999px;padding:6px 10px;font-size:12.5px;cursor:pointer}'
  +'#ogAsstForm{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #eee}'
  +'#ogAsstInput{flex:1;border:1px solid #ddd;border-radius:999px;padding:10px 14px;font-size:14px}'
  +'#ogAsstSend{background:#111;color:#f5c542;border:0;border-radius:999px;padding:10px 16px;font-weight:700;cursor:pointer}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var btn=document.createElement('button');btn.id='ogAsstBtn';btn.textContent='💬 Assistant Support';
  var box=document.createElement('div');box.id='ogAsstBox';
  box.innerHTML='<div id="ogAsstHead">OG Gift Hampers Assistant<small>24×7 available · Zira, Punjab</small></div>'
    +'<div id="ogAsstMsgs"></div><div id="ogAsstChips"></div>'
    +'<form id="ogAsstForm"><input id="ogAsstInput" placeholder="Apna sawal likho…" autocomplete="off"><button id="ogAsstSend" type="submit">Send</button></form>';
  document.body.appendChild(btn);document.body.appendChild(box);
  var msgs=box.querySelector('#ogAsstMsgs');
  function add(text,user){var d=document.createElement('div');d.className='ogMsg '+(user?'ogUser':'ogBot');if(user){d.textContent=text;}else{d.innerHTML=text;}msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
  function waLink(text){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(text);}
  function answer(q){
    q=q.toLowerCase();
    if(/price|rate|cost|kinna|kitna|keemat/.test(q))return 'Price customization te depend karda hai, is layi exact price WhatsApp te confirm hunda hai. <a href="'+waLink('Sat Sri Akal, mainu hamper di price jaanni hai.')+'" target="_blank">WhatsApp te price puchho</a>.';
    if(/deliver|shipping|ship|bhej/.test(q))return 'Delivery worldwide available hai. Delivery charges tuhade shehar de hisaab naal WhatsApp te confirm hunde ne.';
    if(/cod|cash|payment|pay|upi|advance/.test(q))return 'Sirf prepaid orders hunde ne, full payment UPI naal. COD available nahi hai. Payment receive hon te order WhatsApp te confirm hunda hai te bill bhej ditta janda hai.';
    if(/custom|watch|wallet|shade|perfume|cloth|kapde|ki ki|kya|available|product/.test(q))return 'Hamper vich watch, wallet, shades, perfume, accessories te clothing — kujh vi tuhadi choice naal customize kar sakde haan. Daso kis layi gift hai te occasion ki hai?';
    if(/order|book|lena|chahida/.test(q))return 'Order WhatsApp te confirm hunda hai. <a href="'+waLink('Sat Sri Akal, mainu hamper order karna hai.')+'" target="_blank">Ethe tap karke order shuru karo</a>.';
    if(/location|address|kithe|kahan|shop|timing|time|open/.test(q))return 'Asi 24×7 available haan. Location: Zira 142047, opposite Aman Hospital, Malloke Road.';
    if(/hi|hello|sat sri|namaste/.test(q))return 'Sat Sri Akal! Main OG Gift Hampers assistant haan. Hamper, price, delivery ya order baare kujh vi puchho.';
    return 'Eh gal WhatsApp te saaf ho jayegi. <a href="'+waLink('Sat Sri Akal, mera sawal hai: '+q)+'" target="_blank">WhatsApp te puchho</a>, asi turant jawab daange.';
  }
  var chips=['Price kinna hai?','Delivery hundi hai?','COD hai? Payment kivein?','Ki ki customize hunda hai?','Order kivein karan?'];
  var chipBox=box.querySelector('#ogAsstChips');
  chips.forEach(function(c){var b=document.createElement('button');b.className='ogChip';b.type='button';b.textContent=c;b.onclick=function(){add(c,true);setTimeout(function(){add(answer(c));},350);};chipBox.appendChild(b);});
  box.querySelector('#ogAsstForm').addEventListener('submit',function(e){e.preventDefault();var inp=box.querySelector('#ogAsstInput');var v=inp.value.trim();if(!v)return;add(v,true);inp.value='';setTimeout(function(){add(answer(v));},350);});
  var greeted=false;
  btn.onclick=function(){var open=box.style.display==='flex';box.style.display=open?'none':'flex';if(!open&&!greeted){greeted=true;add('Sat Sri Akal! Main OG Gift Hampers assistant haan. Price, delivery, customization ya order baare puchho.');}};
})();
