import { useState, useEffect } from "react";

const C = {
  bg:     '#080514',
  card:   '#120D24',
  border: '#251848',
  gold:   '#FFB800',
  amber:  '#FF8C00',
  rose:   '#FF6B9D',
  teal:   '#4ECDC4',
  purple: '#9B6DFF',
  blue:   '#6B9FFF',
  cream:  '#FFF8F0',
  muted:  '#7A6A9A',
  dim:    '#3D2F6A',
};

const BOOKS = [
  { id:1, emoji:'🪐', color:'#FFB800', available:true,  title:'The Mystery of the Moving Star',    mystery:'Why does Mars glow steady while stars twinkle?',  stem:'Light reflection · Parallel circuits · Scale',   kit:'Glowing Solar System' },
  { id:2, emoji:'🪔', color:'#FF6B9D', available:true,  title:'The Festival of Floating Lights',   mystery:'Why do all lights go out when one fails?',        stem:'Series vs parallel circuits',                    kit:'Festival Circuit Card' },
  { id:3, emoji:'🌉', color:'#4ECDC4', available:false, title:"The Bridge That Wouldn't Break",    mystery:'What shape is the strongest?',                    stem:'Structural engineering',                         kit:'Paper Bridge Challenge' },
  { id:4, emoji:'🌈', color:'#9B6DFF', available:false, title:'The Color Thief',                   mystery:'Where did the rainbow go?',                       stem:'Light and prisms',                               kit:'Rainbow Maker' },
  { id:5, emoji:'🌲', color:'#4ECDC4', available:false, title:'The Silent Forest',                 mystery:'How do trees talk to each other?',                stem:'Biology and networks',                           kit:'Fungi Network Model' },
  { id:6, emoji:'🏔️', color:'#FFB800', available:false, title:'The Spinning Mountain',             mystery:'Why does the top stay standing?',                 stem:'Physics and gyroscopes',                         kit:'Cardboard Gyroscope' },
  { id:7, emoji:'❄️', color:'#6B9FFF', available:false, title:'The Frozen Star',                   mystery:'Why do snowflakes always have 6 sides?',          stem:'Crystallization',                                kit:'Crystal Growing Lab' },
  { id:8, emoji:'🛡️', color:'#4ECDC4', available:false, title:'The Invisible Shield',              mystery:'What is air actually made of?',                   stem:'Air pressure and atmosphere',                    kit:'Balloon Pressure Kit' },
  { id:9, emoji:'🔊', color:'#FF6B9D', available:false, title:'The Echo Cave',                     mystery:'How does sound find its way home?',               stem:'Sound waves',                                    kit:'Rice Wave Visualizer' },
  { id:10,emoji:'📷', color:'#FFB800', available:false, title:'The Light That Remembers',          mystery:'How does a camera see?',                          stem:'Light and optics',                               kit:'Pinhole Camera' },
];

const BADGES = [
  { id:'star-maker', name:'Star-Maker',    emoji:'⭐', earned:true  },
  { id:'builder',    name:'Builder',       emoji:'🔧', earned:false },
  { id:'sharer',     name:'Sharer',        emoji:'📸', earned:false },
  { id:'explorer',   name:'Explorer',      emoji:'🔭', earned:false },
  { id:'scientist',  name:'Scientist',     emoji:'🔬', earned:false },
  { id:'kindness',   name:'Kindness Star', emoji:'💝', earned:false },
];

const COMMUNITY = [
  { id:1, name:'Priya',  location:'Kathmandu, Nepal',   color:'#FF6B9D', stars:47, planets:['#FF6B9D','#4ECDC4','#FFB800','#9B6DFF'] },
  { id:2, name:'Maya',   location:'San Francisco, USA', color:'#4ECDC4', stars:38, planets:['#4ECDC4','#FFB800','#FF6B9D','#6B9FFF'] },
  { id:3, name:'Sita',   location:'London, UK',         color:'#FFB800', stars:52, planets:['#FFB800','#FF6B9D','#4ECDC4','#9B6DFF'] },
  { id:4, name:'Anisha', location:'Delhi, India',       color:'#9B6DFF', stars:29, planets:['#9B6DFF','#4ECDC4','#FFB800','#FF6B9D'] },
  { id:5, name:'Zara',   location:'Nairobi, Kenya',     color:'#4ECDC4', stars:41, planets:['#4ECDC4','#9B6DFF','#FFB800','#FF6B9D'] },
  { id:6, name:'Fatima', location:'Cairo, Egypt',       color:'#FF6B9D', stars:33, planets:['#FF6B9D','#6B9FFF','#4ECDC4','#FFB800'] },
];

const STORY_PAGES = [
  { title:'The Mystery Begins', emoji:'🌟',
    text:`It was a clear Wednesday night in Kathmandu.\n\nSARALA was lying on the rooftop of her grandmother's house, wrapped in a warm dhaka blanket, staring up at the Himalayan sky. The mountains were dark silhouettes against an ocean of stars. Everything was peaceful and quiet.\n\nThen she saw it. One star was moving.\n\nNot falling like a shooting star. Not flickering like the others. Just slowly, steadily drifting — and glowing a deep, steady red that none of the other stars had.\n\nSARALA sat up straight.\n\n"Stars don't move like that," she whispered.\n\nShe grabbed her sketchbook and drew exactly what she saw. Then she called her best friend PARI.` },
  { title:'The Midnight Video Call', emoji:'📱',
    text:`PARI: "SARALA! Perfect timing — I was literally just reading about planets. What's up?"\n\nSARALA: "PARI. I saw something weird in the sky. A moving star. Red. Steady glow. Not twinkling at all."\n\nPARI: "Okay wait wait wait — tell me EVERYTHING."\n\nSARALA read from her sketchbook. Every observation. Every line. PARI listened, flipping through The Young Astronomer's Guide to Our Solar System. Then she stopped.\n\nPARI: "SARALA. That is not a star."\n\nSARALA: "Then what IS it?!"\n\nPARI: "I am pretty sure... that is MARS."\n\nSilence. Then both girls screamed at exactly the same time.\n\nSARALA: "Do you want the list of times you've been wrong alphabetically or by month?"\n\nBoth laughed loudly.` },
  { title:"PARI's Mystery Card", emoji:'🃏',
    text:`PARI: "We are going to BUILD the answer. Open your PARI STEAM World box."\n\nSARALA found a small golden envelope inside the kit and read the card out loud:\n\n★ PARI'S MYSTERY CARD ★\n\n"The Sun does not give planets their glow.\nPlanets borrow light — and send it below.\nBuild the system. Light it right.\nSolve the mystery of the traveling light."\n\n— PARI, San Francisco 🔬\n\nSARALA: "I read this four times. I kind of get it but also I don't get it at all."\n\nPARI: "That is exactly the right feeling. By the last step you are going to read that card again and go: OH. OH WOW."` },
  { title:'The Mystery Solved', emoji:'💡',
    text:`SARALA looked at the LED inside her clay Mars. She looked at the Sun in the centre of her board.\n\nSARALA: "Wait. Mars is not making its own light. It is bouncing the Sun's light back toward us. Like a mirror. Our LED is pretending to be that bounced light."\n\nPARI: "Keep going."\n\nSARALA: "And it glows steady — not twinkly — because Mars is close enough that the reflected light arrives cleanly. Stars are so far away their light gets jumbled by our atmosphere. But Mars is close. Its light arrives smooth and clear."\n\nPARI: "SARALA. You just explained one of the core principles of observational astronomy. From a rooftop in Kathmandu with a sketchbook and some clay."\n\nSARALA looked back out at the real night sky. Mars was still there. Still red. Still steady. She knows exactly why now.` },
];

const KIT_MATERIALS = [
  { item:'Air-dry clay', qty:'1 set (10 colors)' },
  { item:'Acrylic paints + plate', qty:'1 set' },
  { item:'Acrylic brushes', qty:'2 sizes' },
  { item:'Black poster board', qty:'2 sheets' },
  { item:'Copper tape', qty:'2 rolls' },
  { item:'LEDs — mixed colors', qty:'1 pack' },
  { item:'AA Batteries', qty:'6' },
  { item:'AA Battery holders', qty:'3 packs' },
  { item:'Red + black wire', qty:'1 pack each' },
  { item:'Clear tape + glue stick', qty:'1 each' },
  { item:'Glue gun', qty:'1 (adults only)' },
  { item:'Measuring scale', qty:'1' },
  { item:'Scissors', qty:'1' },
  { item:"PARI's Mystery Card", qty:'1 golden envelope' },
];

function MiniSolarSystem({ planets, size = 160 }) {
  const cx = size / 2;
  const radii = [22, 38, 52, 68];
  const angles = [45, 130, 220, 310];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {radii.map((r,i) => <circle key={i} cx={cx} cy={cx} r={r} fill="none" stroke="#251848" strokeWidth="1" opacity="0.6"/>)}
      <circle cx={cx} cy={cx} r={12} fill="url(#sun2)"/>
      {planets.map((col, i) => {
        const a = (angles[i]*Math.PI)/180;
        return <circle key={i} cx={cx+radii[i]*Math.cos(a)} cy={cx+radii[i]*Math.sin(a)} r={i===2?7:5} fill={col} opacity="0.9"/>;
      })}
      <defs>
        <radialGradient id="sun2"><stop offset="0%" stopColor="#FFE066"/><stop offset="100%" stopColor="#FFB800"/></radialGradient>
      </defs>
    </svg>
  );
}

function StarField() {
  const stars = Array.from({length:80},(_,i)=>({
    id:i, left:`${(i*17.3+i*i*0.07)%100}%`, top:`${(i*11.7+i*0.13*i)%100}%`,
    size:i%7===0?2.5:i%4===0?1.8:1, dur:`${2+(i%4)*0.8}s`, delay:`${(i*0.37)%3}s`,
    col:i%8===0?'#FFB800':i%8===1?'#4ECDC4':i%8===2?'#FF6B9D':'#FFFFFF',
  }));
  return (
    <div style={{position:'fixed',inset:0,overflow:'hidden',pointerEvents:'none',zIndex:0}}>
      {stars.map(s=>(
        <div key={s.id} style={{position:'absolute',left:s.left,top:s.top,width:s.size,height:s.size,borderRadius:'50%',background:s.col,animation:`twinkle ${s.dur} ${s.delay} ease-in-out infinite`}}/>
      ))}
    </div>
  );
}

export default function PariSteamWorld() {
  const [page, setPage] = useState('home');
  const [selectedBook, setSelectedBook] = useState(BOOKS[0]);
  const [storyPage, setStoryPage] = useState(0);
  const [liked, setLiked] = useState(new Set());
  const [showModal, setShowModal] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [notifyInput, setNotifyInput] = useState({});
  const [submitted, setSubmitted] = useState({});

  useEffect(()=>{
    const s = document.createElement('style');
    s.textContent=`
      @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap');
      @keyframes twinkle{0%,100%{opacity:.2}50%{opacity:1}}
      @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
      @keyframes pulseGold{0%,100%{box-shadow:0 0 20px #FFB80033}50%{box-shadow:0 0 40px #FFB80077}}
      .float{animation:float 3.5s ease-in-out infinite}
      .float2{animation:float 4s 1.5s ease-in-out infinite}
      .pulsegold{animation:pulseGold 2s ease-in-out infinite}
      *{box-sizing:border-box;margin:0;padding:0}
      input,button{font-family:inherit}
      ::-webkit-scrollbar{width:4px}
      ::-webkit-scrollbar-track{background:#080514}
      ::-webkit-scrollbar-thumb{background:#3D2F6A;border-radius:2px}
    `;
    document.head.appendChild(s);
    return ()=>document.head.removeChild(s);
  },[]);

  const go=(p,book=null)=>{
    if(book){setSelectedBook(book);setStoryPage(0);}
    setPage(p);window.scrollTo(0,0);
  };

  const t=(text,o={})=>({fontFamily:'Nunito,sans-serif',color:o.color||C.cream,...o});
  const ft=(text,o={})=>({fontFamily:'Fredoka One,cursive',color:o.color||C.cream,...o});

  // NAV
  const Nav=()=>(
    <nav style={{position:'sticky',top:0,zIndex:200,background:'rgba(8,5,20,.96)',backdropFilter:'blur(24px)',borderBottom:`1px solid ${C.border}`,padding:'12px 24px'}}>
      <div style={{maxWidth:1200,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',gap:16,flexWrap:'wrap'}}>
        <button onClick={()=>go('home')} style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:38,height:38,borderRadius:'50%',background:`linear-gradient(135deg,${C.gold},${C.rose})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20}}>🌟</div>
          <span style={{fontFamily:'Fredoka One,cursive',fontSize:21,color:C.cream}}>PARI <span style={{color:C.gold}}>STEAM</span> WORLD</span>
        </button>
        <div style={{display:'flex',gap:6,alignItems:'center',flexWrap:'wrap'}}>
          {[{id:'home',label:'🏠 Home'},{id:'adventures',label:'📚 Books'},{id:'shop',label:'🛍️ Shop'},{id:'dashboard',label:'⭐ My Learning'},{id:'community',label:'🌍 Community'}].map(n=>(
            <button key={n.id} onClick={()=>go(n.id)} style={{background:page===n.id?`${C.gold}18`:'transparent',border:`1px solid ${page===n.id?C.gold+'44':'transparent'}`,borderRadius:20,padding:'6px 14px',color:page===n.id?C.gold:C.muted,fontFamily:'Nunito,sans-serif',fontWeight:700,fontSize:13,cursor:'pointer'}}>{n.label}</button>
          ))}
          <button onClick={()=>setShowModal(true)} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:20,padding:'7px 18px',color:'#000',fontFamily:'Nunito,sans-serif',fontWeight:800,fontSize:13,cursor:'pointer'}}>Sign Up Free ✨</button>
        </div>
      </div>
    </nav>
  );

  // SHOP PAGE
  const ShopPage=()=>{
    const handleNotify=(id)=>{
      if(notifyInput[id]&&notifyInput[id].includes('@'))setSubmitted(p=>({...p,[id]:true}));
    };
    const NotifyForm=({id})=>submitted[id]?(
      <div style={{background:`${C.teal}18`,border:`1px solid ${C.teal}33`,borderRadius:12,padding:'10px 16px',fontFamily:'Nunito,sans-serif',fontSize:13,color:C.teal,fontWeight:700,textAlign:'center'}}>✅ You're on the list! We'll email you first.</div>
    ):(
      <div style={{display:'flex',gap:8}}>
        <input placeholder="your@email.com" value={notifyInput[id]||''} onChange={e=>setNotifyInput(p=>({...p,[id]:e.target.value}))} style={{flex:1,background:C.bg,border:`1px solid ${C.border}`,borderRadius:10,padding:'8px 12px',color:C.cream,fontFamily:'Nunito,sans-serif',fontSize:13,outline:'none'}}/>
        <button onClick={()=>handleNotify(id)} style={{background:`linear-gradient(135deg,${C.teal},${C.blue})`,border:'none',borderRadius:10,padding:'8px 14px',color:'#000',fontFamily:'Nunito,sans-serif',fontWeight:800,fontSize:13,cursor:'pointer',whiteSpace:'nowrap'}}>Notify Me</button>
      </div>
    );

    const products=[
      { id:'book1',emoji:'📖',badge:'✅ Available Now',badgeCol:C.teal,name:'Digital Storybook — Book 1',sub:'The Mystery of the Moving Star',price:'$18',note:'Instant PDF download',col:C.gold,tag:'GREAT FOR FIRST-TIMERS',tagCol:C.gold,
        desc:"The full Book 1 story in beautiful full-colour PDF. 15 illustrated pages, PARI's Mystery Card, complete experiment guide, and the Star-Maker challenge.",
        includes:['📄 15-page full colour PDF','🃏 PARI\'s Mystery Card','🔬 Complete experiment guide','🎯 Star-Maker challenge','⭐ Digital badge code','📧 Instant delivery to inbox'],
        available:true,cta:'Buy Now — $18',ctaFn:()=>window.open('https://paristeamworld.myshopify.com','_blank') },
      { id:'kit1',emoji:'🛠️',badge:'🔒 Coming Soon',badgeCol:C.muted,name:'DIY Science Kit — Book 1',sub:'Glowing Solar System',price:'$30',note:'Ships to US addresses',col:C.rose,tag:'HANDS-ON BUILDERS',tagCol:C.rose,
        desc:'Every material you need to build a real glowing solar system — all in one box, matched exactly to Book 1.',
        includes:['🪨 Air-dry clay — 10 colours','🎨 Acrylic paints + mixing plate','💡 LEDs — mixed colours','🪙 Copper tape — 2 rolls','🔋 AA Batteries — 6','🔌 Battery holders + wires','⬛ Black poster boards — 2','🃏 PARI\'s Mystery Card — gold foil'],
        available:false },
      { id:'bundle1',emoji:'⭐',badge:'🔒 Coming Soon',badgeCol:C.muted,name:'Bundle — Book + Kit',sub:'Best Value · Save $3',price:'$45',note:'Digital book + physical kit',col:C.purple,tag:'MOST POPULAR',tagCol:C.purple,
        desc:'The complete Book 1 experience. Digital storybook instantly, physical kit shipped to your door.',
        includes:['📖 Digital Storybook — instant','🛠️ Physical DIY Kit — shipped','🃏 Mystery Card — gold foil','⭐ Star-Maker Badge','🔓 Book 2 clue — unlocked','💰 Save $3 vs buying separately'],
        available:false },
      { id:'ecosystem',emoji:'🚀',badge:'🔒 Coming Soon',badgeCol:C.muted,name:'Full Ecosystem',sub:'Book + Kit + LMS',price:'$55',note:'then $12/month for LMS',col:C.teal,tag:'FULL STAR-MAKER JOURNEY',tagCol:C.teal,
        desc:'The entire PARI STEAM World experience — book, kit, AI learning companion, progress tracking, and early access to every new Book.',
        includes:['📖 Digital Storybook — instant','🛠️ Physical DIY Kit — shipped','🤖 PARI AI Learning Companion','📊 Progress tracking + dashboard','⭐ All 6 Star-Maker Badges','🌍 Global community access','🔓 Early access to all new Books','👨‍👩‍👧 Parent dashboard included'],
        available:false },
    ];

    return (
      <div style={{maxWidth:1200,margin:'0 auto',padding:'40px 24px'}}>
        <div style={{textAlign:'center',marginBottom:48}}>
          <h1 style={{fontFamily:'Fredoka One,cursive',fontSize:48,color:C.cream,marginBottom:8}}>🛍️ PARI STEAM Shop</h1>
          <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,fontSize:16,maxWidth:520,margin:'0 auto'}}>Everything you need to solve a mystery. Digital book available now — kits shipping soon.</p>
        </div>

        <div style={{background:`linear-gradient(135deg,${C.gold}18,${C.rose}18)`,border:`1px solid ${C.gold}33`,borderRadius:16,padding:'16px 24px',marginBottom:44,display:'flex',alignItems:'center',gap:16,flexWrap:'wrap'}}>
          <div style={{fontSize:28}}>🎉</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:'Fredoka One,cursive',fontSize:18,color:C.gold,marginBottom:2}}>Digital Launch — Available Now!</div>
            <div style={{fontFamily:'Nunito,sans-serif',fontSize:14,color:C.muted}}>Book 1 digital storybook is live. Physical kits and bundles are in production — sign up below to be first when they ship.</div>
          </div>
          <button onClick={()=>go('book',BOOKS[0])} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:20,padding:'10px 22px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:15,cursor:'pointer',flexShrink:0}}>Read Book 1 Free →</button>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))',gap:24,marginBottom:56}}>
          {products.map(p=>(
            <div key={p.id} style={{background:C.card,border:`1px solid ${p.available?p.col+'44':C.border}`,borderRadius:24,overflow:'hidden',display:'flex',flexDirection:'column'}}>
              <div style={{background:`linear-gradient(145deg,${p.col}18,${p.col}08)`,padding:'28px 24px 20px',position:'relative'}}>
                <div style={{position:'absolute',top:16,right:16,background:p.available?`${p.badgeCol}22`:`${C.dim}44`,border:`1px solid ${p.available?p.badgeCol+'44':C.dim}`,borderRadius:20,padding:'3px 12px',fontFamily:'Nunito,sans-serif',fontSize:11,color:p.badgeCol,fontWeight:800}}>{p.badge}</div>
                <div style={{fontSize:46,marginBottom:10}}>{p.emoji}</div>
                <div style={{display:'inline-block',background:`${p.tagCol}18`,borderRadius:20,padding:'2px 10px',fontFamily:'Nunito,sans-serif',fontSize:10,color:p.tagCol,fontWeight:800,letterSpacing:.5,textTransform:'uppercase',marginBottom:8}}>{p.tag}</div>
                <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:20,color:C.cream,marginBottom:2,lineHeight:1.2}}>{p.name}</h3>
                <p style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:p.col,fontWeight:700,marginBottom:10}}>{p.sub}</p>
                <div style={{display:'flex',alignItems:'baseline',gap:8}}>
                  <span style={{fontFamily:'Fredoka One,cursive',fontSize:30,color:C.cream}}>{p.price}</span>
                  <span style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>{p.note}</span>
                </div>
              </div>
              <div style={{padding:'18px 22px',flex:1,display:'flex',flexDirection:'column',gap:14}}>
                <p style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,lineHeight:1.7}}>{p.desc}</p>
                <div>
                  <div style={{fontFamily:'Nunito,sans-serif',fontSize:11,color:p.col,fontWeight:800,letterSpacing:.8,textTransform:'uppercase',marginBottom:8}}>What's included</div>
                  {p.includes.map((item,i)=>(
                    <div key={i} style={{fontFamily:'Nunito,sans-serif',fontSize:12.5,color:C.cream,lineHeight:1.5,marginBottom:5}}>{item}</div>
                  ))}
                </div>
                <div style={{marginTop:'auto',paddingTop:8}}>
                  {p.available?(
                    <button onClick={p.ctaFn} className="pulsegold" style={{width:'100%',background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:14,padding:'13px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:17,cursor:'pointer'}}>{p.cta}</button>
                  ):(
                    <div>
                      <div style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted,marginBottom:8,textAlign:'center'}}>Get notified when this launches:</div>
                      <NotifyForm id={p.id}/>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:32,marginBottom:44}}>
          <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:28,color:C.cream,marginBottom:6}}>🛠️ What's Inside the Book 1 Kit</h2>
          <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,marginBottom:24,fontSize:14}}>Every item has been chosen specifically for this experiment. Nothing is filler.</p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:10}}>
            {KIT_MATERIALS.map((m,i)=>(
              <div key={i} style={{display:'flex',gap:10,alignItems:'flex-start',background:C.border+'22',borderRadius:10,padding:'10px 12px'}}>
                <div style={{width:7,height:7,borderRadius:'50%',background:C.gold,marginTop:5,flexShrink:0}}/>
                <div>
                  <span style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.cream,fontWeight:700}}>{m.item}</span>
                  <span style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}> × {m.qty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{marginBottom:44}}>
          <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:28,color:C.cream,marginBottom:20,textAlign:'center'}}>Frequently Asked Questions</h2>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
            {[
              {q:'What age is this for?',a:'Ages 5 to 14. The storybook is designed for ages 5 to 10. The experiment works for everyone.'},
              {q:'Is the digital book a PDF?',a:'Yes. Instant PDF download to your email after purchase. Print at home or read on any device.'},
              {q:'When will physical kits ship?',a:'We are in production now. Sign up on the kit card above and you will be first to know — estimated Q4 2026.'},
              {q:'Do I need the kit to do the experiment?',a:'No. The storybook includes a full materials list. You can source most items from a craft store.'},
              {q:'What if I have a question mid-experiment?',a:'Email hello@paristeamworld.com — PARI and SARALA\'s team responds within 48 hours.'},
              {q:'Is the LMS safe for children?',a:'Yes. Fully COPPA compliant. Parent-governed AI. No ads. No open-ended chat. All content is vetted.'},
            ].map((f,i)=>(
              <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:18}}>
                <div style={{fontFamily:'Fredoka One,cursive',fontSize:15,color:C.gold,marginBottom:7}}>Q: {f.q}</div>
                <div style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,lineHeight:1.7}}>{f.a}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap',marginBottom:44}}>
          {['🔒 Secure Checkout','📧 Instant Digital Delivery','🌍 Ships Worldwide (kits)','💝 Supports STEM equity','📞 Email support 48hrs'].map((b,i)=>(
            <div key={i} style={{display:'flex',alignItems:'center',gap:6,background:C.card,border:`1px solid ${C.border}`,borderRadius:20,padding:'7px 14px',fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>{b}</div>
          ))}
        </div>

        <div style={{background:`linear-gradient(135deg,${C.gold}12,${C.rose}12)`,border:`1px solid ${C.gold}22`,borderRadius:24,padding:40,textAlign:'center'}}>
          <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:30,color:C.cream,marginBottom:8}}>Start the mystery today 🪐</h2>
          <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,marginBottom:24,fontSize:15}}>The digital storybook is $18 and available right now.</p>
          <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
            <button onClick={()=>window.open('https://paristeamworld.myshopify.com','_blank')} className="pulsegold" style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:20,padding:'13px 32px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:18,cursor:'pointer'}}>Buy Digital Book — $18</button>
            <button onClick={()=>go('book',BOOKS[0])} style={{background:'transparent',border:`1px solid ${C.border}`,borderRadius:20,padding:'13px 32px',color:C.cream,fontFamily:'Fredoka One,cursive',fontSize:18,cursor:'pointer'}}>Read a Preview First →</button>
          </div>
        </div>
      </div>
    );
  };

  // HOME PAGE
  const HomePage=()=>(
    <div style={{maxWidth:1200,margin:'0 auto',padding:'0 24px'}}>
      <div style={{textAlign:'center',padding:'80px 0 60px'}}>
        <div style={{display:'inline-flex',alignItems:'center',gap:8,background:`${C.gold}18`,border:`1px solid ${C.gold}33`,borderRadius:30,padding:'6px 18px',marginBottom:28,fontFamily:'Nunito,sans-serif',fontWeight:700,fontSize:13,color:C.gold}}>🌟 Books 1 & 2 Now Available — Mystery Awaits!</div>
        <h1 style={{fontFamily:'Fredoka One,cursive',fontSize:'clamp(38px,7vw,78px)',lineHeight:1.08,marginBottom:22,background:`linear-gradient(135deg,${C.cream} 0%,${C.gold} 50%,${C.rose} 100%)`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Science Becomes<br/>Something You Do</h1>
        <p style={{fontFamily:'Nunito,sans-serif',fontSize:18,color:C.muted,maxWidth:520,margin:'0 auto 36px',lineHeight:1.75}}>Join <strong style={{color:C.rose}}>PARI</strong> and <strong style={{color:C.teal}}>SARALA</strong> on science adventures. Solve mysteries. Build experiments. Discover how the universe works — one story at a time.</p>
        <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
          <button onClick={()=>go('book',BOOKS[0])} className="pulsegold" style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:30,padding:'14px 34px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:18,cursor:'pointer'}}>🚀 Start Book 1 — Free</button>
          <button onClick={()=>go('shop')} style={{background:'transparent',border:`1px solid ${C.border}`,borderRadius:30,padding:'14px 34px',color:C.cream,fontFamily:'Fredoka One,cursive',fontSize:18,cursor:'pointer'}}>🛍️ Visit the Shop</button>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20,marginBottom:56}}>
        {[
          {name:'PARI',color:C.rose,emoji:'🔬',age:'10 · San Francisco, California 🇺🇸',anim:'float',desc:"Reads science books for fun. Knows every planet and half the craters on Mars. Will explain something three different ways until you get it. Her room looks like a library that had a baby with a laboratory.",quote:'"Namaste, Star-Maker! Come build it with us." 🔬'},
          {name:'SARALA',color:C.teal,emoji:'🎨',age:'10 · Kathmandu, Nepal 🇳🇵',anim:'float2',desc:"Notices the colour of morning light on the Himalayas. Keeps a sketchbook of beautiful confusing things. Asks questions so good that PARI has to actually think. Terrible at waiting for clay to dry.",quote:'"I have no idea what is happening yet but I am very excited about it." 🎨'},
        ].map(ch=>(
          <div key={ch.name} className={ch.anim} style={{background:`linear-gradient(145deg,${C.card},${ch.color}0D)`,border:`1px solid ${ch.color}33`,borderRadius:24,padding:32,textAlign:'center'}}>
            <div style={{width:76,height:76,borderRadius:'50%',background:`linear-gradient(135deg,${ch.color},${ch.color}88)`,margin:'0 auto 16px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:34,boxShadow:`0 0 28px ${ch.color}44`}}>{ch.emoji}</div>
            <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:28,color:ch.color,marginBottom:4}}>{ch.name}</h3>
            <p style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted,marginBottom:14}}>{ch.age}</p>
            <p style={{fontFamily:'Nunito,sans-serif',fontSize:14,color:C.cream,lineHeight:1.7,marginBottom:16}}>{ch.desc}</p>
            <div style={{background:`${ch.color}18`,borderRadius:20,padding:'6px 16px',display:'inline-block',fontFamily:'Nunito,sans-serif',fontSize:12,color:ch.color,fontWeight:700}}>{ch.quote}</div>
          </div>
        ))}
      </div>

      <div style={{marginBottom:56}}>
        <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:36,color:C.cream,textAlign:'center',marginBottom:6}}>How It Works</h2>
        <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,textAlign:'center',marginBottom:36,fontSize:15}}>One connected loop. Science becomes something you do.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14}}>
          {[{emoji:'📖',title:'Read',desc:'PARI and SARALA face a mystery. The only way forward is a real experiment.',col:C.rose},{emoji:'🔬',title:'Experiment',desc:"Open your DIY kit. Follow PARI's guide. Do real science at home.",col:C.gold},{emoji:'💡',title:'Discover',desc:'Figure out the answer. Log what you learned on the PARI platform.',col:C.teal},{emoji:'🌍',title:'Share',desc:'Upload your creation. Join Star-Makers from Kathmandu to California.',col:C.purple}].map((s,i)=>(
            <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:20,padding:24,textAlign:'center',position:'relative'}}>
              {i<3&&<div style={{position:'absolute',right:-9,top:'44%',color:C.muted,fontSize:18,zIndex:1}}>→</div>}
              <div style={{fontSize:38,marginBottom:12}}>{s.emoji}</div>
              <h4 style={{fontFamily:'Fredoka One,cursive',fontSize:22,color:s.col,marginBottom:8}}>{s.title}</h4>
              <p style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,lineHeight:1.65}}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{background:`linear-gradient(135deg,${C.gold}0D,${C.rose}0D)`,border:`1px solid ${C.gold}22`,borderRadius:24,padding:'36px 32px',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20,textAlign:'center',marginBottom:56}}>
        {[{n:'1,100+',l:'Students Reached',e:'👩‍🔬'},{n:'10',l:'Science Mysteries',e:'🔍'},{n:'6 yrs',l:'Proven Curriculum',e:'📅'},{n:'🌍',l:'Nepal → California',e:''}].map((s,i)=>(
          <div key={i}><div style={{fontFamily:'Fredoka One,cursive',fontSize:34,color:C.gold,marginBottom:4}}>{s.e&&s.n!=='🌍'?s.e+' ':''}{s.n}</div><div style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted}}>{s.l}</div></div>
        ))}
      </div>

      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:48,textAlign:'center',marginBottom:60,display:'flex',flexDirection:'column',alignItems:'center',gap:16}}>
        <div style={{fontSize:60}}>🪐</div>
        <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:36,color:C.cream}}>Ready to solve your first mystery?</h2>
        <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,maxWidth:480,fontSize:16,lineHeight:1.7}}>Book 1 is live now. One rooftop. One moving star. One mystery waiting for you.</p>
        <div style={{display:'flex',gap:12,flexWrap:'wrap',justifyContent:'center'}}>
          <button onClick={()=>go('book',BOOKS[0])} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:30,padding:'14px 40px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:20,cursor:'pointer'}}>🪐 Start the Mystery — Free</button>
          <button onClick={()=>go('shop')} style={{background:'transparent',border:`1px solid ${C.border}`,borderRadius:30,padding:'14px 40px',color:C.cream,fontFamily:'Fredoka One,cursive',fontSize:20,cursor:'pointer'}}>🛍️ Shop Kits & Books</button>
        </div>
      </div>
    </div>
  );

  const AdventuresPage=()=>(
    <div style={{maxWidth:1200,margin:'0 auto',padding:'40px 24px'}}>
      <h1 style={{fontFamily:'Fredoka One,cursive',fontSize:48,color:C.cream,marginBottom:6}}>📚 The Mystery Series</h1>
      <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,marginBottom:40,fontSize:16}}>10 science mysteries. 10 DIY experiments. One connected world.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:20}}>
        {BOOKS.map(b=>(
          <div key={b.id} onClick={()=>b.available&&go('book',b)} style={{background:C.card,border:`1px solid ${b.available?b.color+'44':C.border}`,borderRadius:20,padding:24,cursor:b.available?'pointer':'default',opacity:b.available?1:.55,transition:'transform .18s',position:'relative'}}
            onMouseEnter={e=>b.available&&(e.currentTarget.style.transform='translateY(-3px)')} onMouseLeave={e=>(e.currentTarget.style.transform='none')}>
            <div style={{position:'absolute',top:14,right:14,background:b.available?`${b.color}22`:C.dim+'44',borderRadius:20,padding:'2px 10px',fontFamily:'Nunito,sans-serif',fontSize:11,color:b.available?b.color:C.muted,fontWeight:800}}>{b.available?'✅ Available':'🔒 Coming Soon'}</div>
            <div style={{fontSize:46,marginBottom:14}}>{b.emoji}</div>
            <div style={{fontFamily:'Nunito,sans-serif',fontSize:11,color:b.color,fontWeight:800,letterSpacing:1,textTransform:'uppercase',marginBottom:6}}>Book {b.id}</div>
            <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:19,color:C.cream,marginBottom:10,lineHeight:1.25}}>{b.title}</h3>
            <p style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,marginBottom:14,lineHeight:1.55}}>🔍 {b.mystery}</p>
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              <div style={{background:C.border+'44',borderRadius:8,padding:'5px 10px',fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>🔬 {b.stem}</div>
              <div style={{background:C.border+'44',borderRadius:8,padding:'5px 10px',fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>🛠️ Kit: {b.kit}</div>
            </div>
            {b.available&&<button onClick={e=>{e.stopPropagation();go('book',b);}} style={{width:'100%',marginTop:16,background:`linear-gradient(135deg,${b.color}99,${b.color})`,border:'none',borderRadius:12,padding:'10px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:15,cursor:'pointer'}}>Start Adventure →</button>}
          </div>
        ))}
      </div>
    </div>
  );

  const BookPage=()=>{
    const b=selectedBook||BOOKS[0];
    const sp=STORY_PAGES[storyPage];
    return (
      <div style={{maxWidth:860,margin:'0 auto',padding:'40px 24px'}}>
        <button onClick={()=>go('adventures')} style={{background:'transparent',border:`1px solid ${C.border}`,borderRadius:20,padding:'6px 16px',color:C.muted,fontFamily:'Nunito,sans-serif',fontSize:13,cursor:'pointer',marginBottom:28}}>← Back to Books</button>
        <div style={{background:`linear-gradient(145deg,${C.card},${b.color}0F)`,border:`1px solid ${b.color}44`,borderRadius:24,padding:36,marginBottom:28,display:'flex',gap:28,alignItems:'center',flexWrap:'wrap'}}>
          <div style={{fontSize:72}}>{b.emoji}</div>
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontFamily:'Nunito,sans-serif',fontSize:11,color:b.color,fontWeight:800,letterSpacing:1,textTransform:'uppercase',marginBottom:6}}>Book {b.id} · Available Now</div>
            <h1 style={{fontFamily:'Fredoka One,cursive',fontSize:'clamp(22px,4vw,34px)',color:C.cream,marginBottom:10,lineHeight:1.2}}>{b.title}</h1>
            <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,fontSize:14,lineHeight:1.8}}>🔍 {b.mystery}<br/>🔬 {b.stem}<br/>🛠️ Kit: {b.kit}</p>
          </div>
        </div>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:36,marginBottom:20}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20,flexWrap:'wrap',gap:8}}>
            <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:22,color:b.color}}>{sp.emoji} {sp.title}</h2>
            <span style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted}}>Page {storyPage+1} of {STORY_PAGES.length}</span>
          </div>
          <div style={{background:C.border,borderRadius:4,height:5,marginBottom:24}}>
            <div style={{background:`linear-gradient(90deg,${b.color},${C.rose})`,height:5,borderRadius:4,width:`${((storyPage+1)/STORY_PAGES.length)*100}%`,transition:'width .3s'}}/>
          </div>
          <div style={{fontFamily:'Nunito,sans-serif',fontSize:15.5,color:C.cream,lineHeight:2.1,whiteSpace:'pre-line',marginBottom:28}}>{sp.text}</div>
          <div style={{display:'flex',gap:12,justifyContent:'space-between',flexWrap:'wrap'}}>
            <button onClick={()=>setStoryPage(p=>Math.max(0,p-1))} disabled={storyPage===0} style={{background:'transparent',border:`1px solid ${C.border}`,borderRadius:12,padding:'10px 24px',color:storyPage===0?C.muted:C.cream,fontFamily:'Nunito,sans-serif',fontWeight:700,cursor:storyPage===0?'default':'pointer',opacity:storyPage===0?.4:1}}>← Previous</button>
            {storyPage<STORY_PAGES.length-1
              ?<button onClick={()=>setStoryPage(p=>p+1)} style={{background:`linear-gradient(135deg,${b.color},${C.rose})`,border:'none',borderRadius:12,padding:'10px 28px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:16,cursor:'pointer'}}>Next Page →</button>
              :<button onClick={()=>go('shop')} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:12,padding:'10px 28px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:16,cursor:'pointer'}}>📦 Get the Kit! →</button>
            }
          </div>
        </div>
        <div style={{background:`linear-gradient(135deg,${C.gold}18,${C.rose}18)`,border:`1px solid ${C.gold}44`,borderRadius:24,padding:32,textAlign:'center',marginBottom:20}}>
          <div style={{fontSize:32,marginBottom:10}}>🌟</div>
          <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:22,color:C.gold,marginBottom:14}}>PARI's Mystery Card</h3>
          <p style={{fontFamily:'Nunito,sans-serif',fontSize:16,color:C.cream,lineHeight:2.1,fontStyle:'italic'}}>"The Sun does not give planets their glow.<br/>Planets borrow light — and send it below.<br/>Build the system. Light it right.<br/>Solve the mystery of the traveling light."</p>
          <p style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,marginTop:10}}>— PARI, San Francisco 🔬</p>
        </div>
        <div style={{textAlign:'center'}}>
          <button onClick={()=>go('shop')} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:20,padding:'12px 28px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:17,cursor:'pointer'}}>🛍️ Get the Full Book + Kit →</button>
        </div>
      </div>
    );
  };

  const DashboardPage=()=>(
    <div style={{maxWidth:1000,margin:'0 auto',padding:'40px 24px'}}>
      <h1 style={{fontFamily:'Fredoka One,cursive',fontSize:48,color:C.cream,marginBottom:6}}>⭐ My Learning</h1>
      <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,marginBottom:36}}>Your Star-Maker journey so far.</p>
      <div style={{display:'grid',gridTemplateColumns:'300px 1fr',gap:24,alignItems:'start'}}>
        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:28,textAlign:'center'}}>
            <div style={{width:76,height:76,borderRadius:'50%',background:`linear-gradient(135deg,${C.gold},${C.rose})`,margin:'0 auto 14px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:34,boxShadow:`0 0 24px ${C.gold}44`}}>⭐</div>
            <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:22,color:C.cream,marginBottom:4}}>Star-Maker</h3>
            <p style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted,marginBottom:14}}>📍 Wherever you are in the world</p>
            <div style={{background:`${C.gold}18`,borderRadius:12,padding:'8px 16px',fontFamily:'Nunito,sans-serif',fontSize:13,color:C.gold,fontWeight:700}}>🌟 1 Book Completed</div>
          </div>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:24}}>
            <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:19,color:C.cream,marginBottom:16}}>My Badges</h3>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
              {BADGES.map(b=>(
                <div key={b.id} style={{textAlign:'center',padding:'10px 8px',background:b.earned?`${C.gold}0F`:C.border+'22',border:`1px solid ${b.earned?C.gold+'44':C.border}`,borderRadius:12,opacity:b.earned?1:.5,position:'relative'}}>
                  <div style={{fontSize:22,marginBottom:3}}>{b.emoji}</div>
                  <div style={{fontFamily:'Nunito,sans-serif',fontSize:10,color:b.earned?C.gold:C.muted,fontWeight:700,lineHeight:1.2}}>{b.name}</div>
                  {!b.earned&&<div style={{position:'absolute',top:4,right:4,fontSize:10}}>🔒</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:28}}>
            <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:19,color:C.cream,marginBottom:20}}>📚 Book Progress</h3>
            {BOOKS.slice(0,5).map((b,i)=>(
              <div key={b.id} style={{marginBottom:16}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                  <span style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:i===0?C.cream:C.muted}}>{b.emoji} {b.title}</span>
                  <span style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:i===0?C.gold:i===1?C.rose:C.muted,fontWeight:700}}>{i===0?'✅ Complete':i===1?'📖 Available':'🔒 Locked'}</span>
                </div>
                <div style={{background:C.border,borderRadius:4,height:7}}>
                  <div style={{background:i===0?`linear-gradient(90deg,${C.gold},${C.rose})`:C.border,height:7,borderRadius:4,width:i===0?'100%':'0%'}}/>
                </div>
              </div>
            ))}
          </div>
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:28}}>
            <h3 style={{fontFamily:'Fredoka One,cursive',fontSize:19,color:C.cream,marginBottom:20}}>🎯 Star-Maker Challenges</h3>
            {[{title:'Name Your Solar System',desc:'Give your creation a personal name',done:true},{title:'Three-Night Sky Challenge',desc:'Find a non-twinkling planet on 3 nights',done:false},{title:'Upload Your Creation',desc:'Share your solar system with the world',done:false},{title:'Teach the Mystery',desc:'Explain why Mars glows steady to someone else',done:false}].map((ch,i)=>(
              <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start',padding:'12px 0',borderBottom:i<3?`1px solid ${C.border}`:'none'}}>
                <div style={{fontSize:22}}>{ch.done?'✅':'⭕'}</div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:'Nunito,sans-serif',fontSize:14,color:ch.done?C.gold:C.cream,fontWeight:700,marginBottom:2}}>{ch.title}</div>
                  <div style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>{ch.desc}</div>
                </div>
                {ch.done&&<div style={{background:`${C.gold}18`,borderRadius:20,padding:'2px 10px',fontFamily:'Nunito,sans-serif',fontSize:11,color:C.gold,fontWeight:700,flexShrink:0}}>Done! 🌟</div>}
              </div>
            ))}
          </div>
          <div style={{background:`linear-gradient(135deg,${C.gold}0D,${C.rose}0D)`,border:`1px solid ${C.gold}22`,borderRadius:24,padding:24,textAlign:'center'}}>
            <h4 style={{fontFamily:'Fredoka One,cursive',fontSize:20,color:C.cream,marginBottom:6}}>📸 Share your solar system!</h4>
            <p style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,marginBottom:16}}>Upload your creation and earn your Sharer badge + Book 2 mystery clue.</p>
            <button onClick={()=>setShowUpload(true)} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:20,padding:'10px 24px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:15,cursor:'pointer'}}>Upload My Solar System 🚀</button>
          </div>
        </div>
      </div>
    </div>
  );

  const CommunityPage=()=>(
    <div style={{maxWidth:1200,margin:'0 auto',padding:'40px 24px'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:36,flexWrap:'wrap',gap:16}}>
        <div>
          <h1 style={{fontFamily:'Fredoka One,cursive',fontSize:48,color:C.cream,marginBottom:6}}>🌍 Star-Maker Community</h1>
          <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,fontSize:15}}>From Kathmandu to California — all solving the same mysteries.</p>
        </div>
        <button onClick={()=>setShowUpload(true)} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:20,padding:'12px 24px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:16,cursor:'pointer',flexShrink:0}}>📸 Upload My Creation</button>
      </div>
      <div style={{display:'flex',gap:14,marginBottom:32,flexWrap:'wrap'}}>
        {[{e:'⭐',n:'247',l:'Star-Makers worldwide'},{e:'🌍',n:'23',l:'Countries represented'},{e:'🪐',n:'247',l:'Solar systems built'},{e:'🔴',n:'Mars',l:'Most painted planet'}].map((s,i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:'14px 22px',flex:'1 1 150px'}}>
            <div style={{fontFamily:'Fredoka One,cursive',fontSize:22,color:C.gold,marginBottom:2}}>{s.e} {s.n}</div>
            <div style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:20,marginBottom:40}}>
        {COMMUNITY.map(post=>(
          <div key={post.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:20,overflow:'hidden'}}>
            <div style={{height:180,background:`radial-gradient(ellipse at 50% 50%,${post.color}22 0%,${C.bg} 75%)`,display:'flex',alignItems:'center',justifyContent:'center'}}>
              <MiniSolarSystem planets={post.planets} size={160}/>
            </div>
            <div style={{padding:18}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
                <div>
                  <h4 style={{fontFamily:'Fredoka One,cursive',fontSize:17,color:C.cream,marginBottom:2}}>{post.name}'s Solar System</h4>
                  <p style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>📍 {post.location}</p>
                </div>
                <div style={{background:`${post.color}22`,borderRadius:20,padding:'3px 10px',fontFamily:'Nunito,sans-serif',fontSize:11,color:post.color,fontWeight:800,flexShrink:0}}>⭐ Star-Maker</div>
              </div>
              <button onClick={()=>setLiked(prev=>{const n=new Set(prev);n.has(post.id)?n.delete(post.id):n.add(post.id);return n;})} style={{background:liked.has(post.id)?`${C.rose}22`:'transparent',border:`1px solid ${liked.has(post.id)?C.rose:C.border}`,borderRadius:20,padding:'5px 14px',color:liked.has(post.id)?C.rose:C.muted,fontFamily:'Nunito,sans-serif',fontSize:13,fontWeight:700,cursor:'pointer'}}>
                {liked.has(post.id)?'❤️':'🤍'} {post.stars+(liked.has(post.id)?1:0)}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{background:`linear-gradient(135deg,${C.gold}0D,${C.rose}0D)`,border:`1px solid ${C.gold}22`,borderRadius:24,padding:40,textAlign:'center'}}>
        <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:30,color:C.cream,marginBottom:8}}>Your creation belongs here 🌍</h2>
        <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,marginBottom:22,fontSize:15}}>Built your solar system? Upload it and join Star-Makers from 23 countries.</p>
        <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,fontSize:13,marginBottom:22,fontStyle:'italic'}}>"I uploaded mine and found a girl in the USA who painted her Mars the exact same shade of red as mine. We are friends now." — SARALA</p>
        <button onClick={()=>setShowUpload(true)} style={{background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:20,padding:'12px 28px',color:'#000',fontFamily:'Fredoka One,cursive',fontSize:17,cursor:'pointer'}}>📸 Upload My Solar System</button>
      </div>
    </div>
  );

  const SignUpModal=()=>showModal?(
    <div onClick={()=>setShowModal(false)} style={{position:'fixed',inset:0,zIndex:1000,background:'rgba(0,0,0,.85)',backdropFilter:'blur(12px)',display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
      <div onClick={e=>e.stopPropagation()} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:40,maxWidth:420,width:'100%'}}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{fontSize:44,marginBottom:10}}>🌟</div>
          <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:28,color:C.cream,marginBottom:6}}>Join PARI STEAM World</h2>
          <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,fontSize:13}}>Free for all Star-Makers. No credit card needed.</p>
        </div>
        {[{l:"What's your name?",p:'Star-Maker',t:'text'},{l:'Email address',p:'you@email.com',t:'email'},{l:'Create a password',p:'••••••••',t:'password'},{l:'Your country',p:'Nepal / USA / anywhere!',t:'text'}].map((f,i)=>(
          <div key={i} style={{marginBottom:14}}>
            <label style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted,display:'block',marginBottom:5}}>{f.l}</label>
            <input type={f.t} placeholder={f.p} style={{width:'100%',background:C.bg,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px 14px',color:C.cream,fontFamily:'Nunito,sans-serif',fontSize:14,outline:'none'}}/>
          </div>
        ))}
        <button onClick={()=>setShowModal(false)} style={{width:'100%',marginTop:8,background:`linear-gradient(135deg,${C.gold},${C.rose})`,border:'none',borderRadius:12,padding:14,color:'#000',fontFamily:'Fredoka One,cursive',fontSize:18,cursor:'pointer'}}>🚀 Start My Adventure — Free!</button>
        <p style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted,textAlign:'center',marginTop:14}}>Already a Star-Maker? <span style={{color:C.gold,cursor:'pointer'}} onClick={()=>setShowModal(false)}>Sign in here</span></p>
      </div>
    </div>
  ):null;

  const UploadModal=()=>showUpload?(
    <div onClick={()=>setShowUpload(false)} style={{position:'fixed',inset:0,zIndex:1000,background:'rgba(0,0,0,.85)',backdropFilter:'blur(12px)',display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
      <div onClick={e=>e.stopPropagation()} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:24,padding:40,maxWidth:440,width:'100%',textAlign:'center'}}>
        <div style={{fontSize:52,marginBottom:14}}>📸</div>
        <h2 style={{fontFamily:'Fredoka One,cursive',fontSize:28,color:C.cream,marginBottom:8}}>Share Your Creation!</h2>
        <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,fontSize:14,marginBottom:24,lineHeight:1.7}}>Turn off the room lights before your photo — it will look 10× more spectacular in the dark!</p>
        <div style={{background:C.border+'44',border:`2px dashed ${C.border}`,borderRadius:16,padding:36,marginBottom:20,cursor:'pointer'}}>
          <div style={{fontSize:36,marginBottom:8}}>📁</div>
          <p style={{fontFamily:'Nunito,sans-serif',color:C.muted,fontSize:14}}>Tap to upload photo or video</p>
        </div>
        {[{l:'Your first name',p:'Star-Maker'},{l:'Your city and country',p:'Kathmandu, Nepal'}].map((f,i)=>(
          <div key={i} style={{marginBottom:12,textAlign:'left'}}>
            <label style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted,display:'block',marginBottom:4}}>{f.l}</label>
            <input placeholder={f.p} style={{width:'100%',background:C.bg,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px 14px',color:C.cream,fontFamily:'Nunito,sans-serif',fontSize:14,outline:'none'}}/>
          </div>
        ))}
        <button onClick={()=>setShowUpload(false)} style={{width:'100%',marginTop:8,background:`linear-gradient(135deg,${C.teal},${C.gold})`,border:'none',borderRadius:12,padding:14,color:'#000',fontFamily:'Fredoka One,cursive',fontSize:17,cursor:'pointer'}}>🌟 Upload & Earn My Badge!</button>
        <div style={{display:'flex',gap:8,justifyContent:'center',marginTop:16,flexWrap:'wrap'}}>
          {['⭐ Star-Maker Badge','🗺️ Global Map Pin','🔓 Book 2 Clue'].map(r=>(
            <div key={r} style={{background:`${C.gold}18`,borderRadius:20,padding:'3px 10px',fontFamily:'Nunito,sans-serif',fontSize:11,color:C.gold,fontWeight:700}}>{r}</div>
          ))}
        </div>
      </div>
    </div>
  ):null;

  const Footer=()=>(
    <footer style={{background:'#050312',borderTop:`1px solid ${C.border}`,padding:'44px 24px',marginTop:60}}>
      <div style={{maxWidth:1200,margin:'0 auto',display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:32,marginBottom:28}}>
        <div style={{maxWidth:280}}>
          <div style={{fontFamily:'Fredoka One,cursive',fontSize:20,color:C.cream,marginBottom:8}}>🌟 PARI STEAM WORLD</div>
          <p style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,lineHeight:1.7}}>Science becomes something you do — not something you watch. Building the future STEM workforce, one mystery at a time.</p>
        </div>
        <div style={{display:'flex',gap:48,flexWrap:'wrap'}}>
          {[{t:'Learn',ls:['Book 1','Book 2','All Adventures','For Schools']},{t:'Shop',ls:['Digital Storybook','DIY Kits','Bundles','Full Ecosystem']},{t:'Connect',ls:['Community','Star-Maker Map','Contact Us','hello@paristeamworld.com']}].map(col=>(
            <div key={col.t}>
              <h4 style={{fontFamily:'Fredoka One,cursive',fontSize:16,color:C.cream,marginBottom:12}}>{col.t}</h4>
              {col.ls.map(l=><div key={l} style={{fontFamily:'Nunito,sans-serif',fontSize:13,color:C.muted,marginBottom:7,cursor:'pointer'}}>{l}</div>)}
            </div>
          ))}
        </div>
      </div>
      <div style={{maxWidth:1200,margin:'0 auto',paddingTop:20,borderTop:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:8}}>
        <span style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>© 2026 PARI STEAM World · Binita Shrestha · paristeamworld.com</span>
        <span style={{fontFamily:'Nunito,sans-serif',fontSize:12,color:C.muted}}>🌏 Kathmandu ↔ San Francisco</span>
      </div>
    </footer>
  );

  return (
    <div style={{minHeight:'100vh',background:C.bg,color:C.cream,fontFamily:'Nunito,sans-serif',position:'relative',overflowX:'hidden'}}>
      <StarField/>
      <div style={{position:'relative',zIndex:1}}>
        <Nav/>
        <main>
          {page==='home'       && <HomePage/>}
          {page==='adventures' && <AdventuresPage/>}
          {page==='book'       && <BookPage/>}
          {page==='shop'       && <ShopPage/>}
          {page==='dashboard'  && <DashboardPage/>}
          {page==='community'  && <CommunityPage/>}
        </main>
        <Footer/>
      </div>
      <SignUpModal/>
      <UploadModal/>
    </div>
  );
}
