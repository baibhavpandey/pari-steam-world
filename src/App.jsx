import { useState, useEffect, useRef } from "react";

// ── DESIGN TOKENS ──────────────────────────────────────────────
const C = {
  cream:   '#FFFBF0',
  dark:    '#1A0A3E',
  purple:  '#7C3AED',
  p10:     '#F0EDFB',
  p20:     '#EDE9FE',
  gold:    '#F5A623',
  amber:   '#D97706',
  teal:    '#0D9488',
  t10:     '#E6F9F3',
  coral:   '#E8580C',
  border:  '#EDE9D0',
  muted:   '#6B5A9A',
  hint:    '#9B8DB8',
  mid:     '#4B3878',
  white:   '#FFFFFF',
};

// ── DATA ───────────────────────────────────────────────────────
const BOOKS = [
  {id:1,icon:'planet',     col:'#7C3AED',avail:true, title:'The Mystery of the Moving Star',   mystery:'Why does Mars glow steady while stars twinkle?', stem:'Light reflection · Parallel circuits',kit:'Glowing Solar System'},
  {id:2,icon:'bulb',       col:'#D97706',avail:true, title:'The Festival of Floating Lights',  mystery:'Why do all lights go out when one fails?',       stem:'Series vs parallel circuits',         kit:'Festival Circuit Card'},
  {id:3,icon:'building-bridge',col:'#0D9488',avail:false,title:"The Bridge That Wouldn't Break",mystery:'What shape is the strongest?',              stem:'Structural engineering',               kit:'Paper Bridge Challenge'},
  {id:4,icon:'rainbow',    col:'#DB2777',avail:false,title:'The Color Thief',                   mystery:'Where did the rainbow go?',                      stem:'Light and prisms',                     kit:'Rainbow Maker'},
  {id:5,icon:'tree',       col:'#1A0A3E',avail:false,title:'The Silent Forest',                 mystery:'How do trees talk to each other?',               stem:'Biology and networks',                 kit:'Fungi Network Model'},
  {id:6,icon:'rotate-clockwise',col:'#E8580C',avail:false,title:'The Spinning Mountain',       mystery:'Why does the top stay standing?',                stem:'Physics and gyroscopes',               kit:'Cardboard Gyroscope'},
  {id:7,icon:'snowflake',  col:'#2563EB',avail:false,title:'The Frozen Star',                   mystery:'Why do snowflakes always have 6 sides?',         stem:'Crystallization',                      kit:'Crystal Growing Lab'},
  {id:8,icon:'shield',     col:'#059669',avail:false,title:'The Invisible Shield',              mystery:'What is air actually made of?',                  stem:'Air pressure and atmosphere',          kit:'Balloon Pressure Kit'},
  {id:9,icon:'wave-square',col:'#DB2777',avail:false,title:'The Echo Cave',                    mystery:'How does sound find its way home?',              stem:'Sound waves',                          kit:'Rice Wave Visualizer'},
  {id:10,icon:'camera',   col:'#D97706',avail:false,title:'The Light That Remembers',           mystery:'How does a camera see?',                         stem:'Light and optics',                     kit:'Pinhole Camera'},
];

const BADGES = [
  {id:'star-maker',name:'Star-Maker',   icon:'star',    earned:true },
  {id:'builder',   name:'Builder',      icon:'tool',    earned:false},
  {id:'sharer',    name:'Sharer',       icon:'upload',  earned:false},
  {id:'explorer',  name:'Explorer',     icon:'telescope',earned:false},
  {id:'scientist', name:'Scientist',    icon:'microscope',earned:false},
  {id:'kindness',  name:'Kindness Star',icon:'heart',   earned:false},
];

const COMMUNITY = [
  {id:1,name:'Priya', loc:'Kathmandu, Nepal',    col:'#7C3AED',stars:47},
  {id:2,name:'Maya',  loc:'San Francisco, USA',  col:'#0D9488', stars:38},
  {id:3,name:'Sita',  loc:'London, UK',          col:'#D97706', stars:52},
  {id:4,name:'Anisha',loc:'Delhi, India',        col:'#DB2777', stars:29},
  {id:5,name:'Zara',  loc:'Nairobi, Kenya',      col:'#0D9488', stars:41},
  {id:6,name:'Fatima',loc:'Cairo, Egypt',        col:'#7C3AED', stars:33},
];

const STORY = [
  {title:'The mystery begins',icon:'moon-stars',text:`It was a clear Wednesday night in Kathmandu.\n\nSARALA was lying on the rooftop of her grandmother's house, wrapped in a warm dhaka blanket, staring up at the Himalayan sky. The mountains were dark silhouettes against an ocean of stars. Everything was peaceful and quiet.\n\nThen she saw it. One star was moving.\n\nNot falling like a shooting star. Not flickering like the others. Just slowly, steadily drifting — and glowing a deep, steady red that none of the other stars had.\n\nSARALA sat up straight.\n\n"Stars don't move like that," she whispered.\n\nShe grabbed her sketchbook and drew exactly what she saw. Then she called PARI.`},
  {title:'The midnight video call',icon:'phone',text:`PARI: "SARALA! Perfect timing — I was literally just reading about planets. What's up?"\n\nSARALA: "PARI. I saw something weird in the sky. A moving star. Red. Steady glow. Not twinkling at all."\n\nPARI: "Okay wait wait — tell me EVERYTHING."\n\nSARALA read from her sketchbook. Every observation. Every line. PARI listened, flipping through The Young Astronomer's Guide to Our Solar System. Then she stopped.\n\nPARI: "SARALA. That is not a star."\n\nSARALA: "Then what IS it?!"\n\nPARI: "I am pretty sure... that is MARS."\n\nSilence. Then both girls screamed at exactly the same time.\n\nSARALA: "Do you want the list of times you've been wrong alphabetically or by month?"\n\nBoth laughed loudly.`},
  {title:"PARI's mystery card",icon:'id-badge',text:`PARI: "We are going to BUILD the answer. Open your PARI STEAM World box."\n\nSARALA found a small golden envelope inside the kit and read the card out loud:\n\n★  PARI'S MYSTERY CARD  ★\n\n"The Sun does not give planets their glow.\nPlanets borrow light — and send it below.\nBuild the system. Light it right.\nSolve the mystery of the traveling light."\n\n— PARI, San Francisco\n\nSARALA: "I read this four times. I kind of get it but also I don't."\n\nPARI: "That is exactly the right feeling. By the last step you are going to go: OH. OH WOW."`},
  {title:'The mystery solved',icon:'bulb',text:`SARALA looked at the LED inside her clay Mars. She looked at the Sun in the centre of her board. She thought.\n\nSARALA: "Wait. Mars is not making its own light. It is bouncing the Sun's light back toward us. Like a mirror. And our LED is pretending to be that bounced light."\n\nPARI: "Keep going."\n\nSARALA: "And it glows steady — not twinkly — because Mars is close enough that the reflected light arrives cleanly. Stars are so far their light gets jumbled by our atmosphere. But Mars is close. Its light arrives smooth and clear."\n\nPARI: "SARALA. You just explained one of the core principles of observational astronomy. From a rooftop in Kathmandu with a sketchbook and some clay."\n\nSARALA looked back out at the real sky. Mars was still there. Still red. Still steady. She knows exactly why now.`},
];

const KIT_ITEMS = [
  'Air-dry clay (10 colors)','Acrylic paints + plate','Acrylic brushes (2 sizes)',
  'Black poster board (2 sheets)','Copper tape (2 rolls)','LEDs — mixed colors',
  'AA Batteries (6)','Battery holders (3 packs)','Red + black wire',
  'Clear tape + glue stick','Glue gun (adults only)','Measuring scale','Scissors',
  "PARI's Mystery Card (gold envelope)",
];

// ── PARI CHAT RESPONSES (no API) ──────────────────────────────
const PARI_RESPONSES = [
  {keys:['hello','hi','hey','namaste'],reply:"Namaste! I'm PARI! 🔬 Ask me anything about your experiment. What mystery are you working on?"},
  {keys:['mars','planet','twinkle','glow','star','red'],reply:"Okay so this is SO cool! Planets like Mars don't make their own light — they BORROW it from the Sun, like a mirror! That's why Mars glows steady instead of twinkling. Stars are so far away their light gets all jumbled up by our atmosphere. But Mars is close enough that its reflected light arrives smooth and clean. Did you build your solar system yet? 🪐"},
  {keys:['circuit','led','parallel','series','wire','battery','copper'],reply:"Ooh circuits! Okay so here's the thing — in a PARALLEL circuit every single LED has its own path to the electricity. So if one goes out the others stay on. That's what we built in Book 1! A SERIES circuit is different — all the lights share ONE path, so if one breaks the WHOLE thing goes dark. Like those old string lights! Did yours light up okay?"},
  {keys:['experiment','build','kit','clay','planet','make'],reply:"YES! This is my favourite part! Lay all your materials out first before you start — I learned that from a robotics book and it makes everything so much easier. Make sure your clay is completely dry before you poke the LED holes in. I may have rushed this once and... we don't talk about that. What step are you on? 🔬"},
  {keys:['book 1','solar system','moving star','book one'],reply:"Book 1 is the mystery of the moving star! SARALA spots Mars from her rooftop in Kathmandu and can't figure out why it glows steady when all the other stars twinkle. We build a real glowing solar system with clay planets and LEDs to figure out why! It's actually so satisfying when it lights up 🌟"},
  {keys:['book 2','festival','lights','tihar','circuit card'],reply:"Book 2 is about SARALA's Tihar festival lights! She bumps one bulb and the whole string goes dark — and that's the mystery! We figure out the difference between series and parallel circuits by making a glowing festival card. It's way smaller than Book 1 but the science is just as cool!"},
  {keys:['wrong','doesnt work','not working','broken','fail','help','stuck'],reply:"Don't worry — troubleshooting IS science! Every scientist does it. First check: is the copper tape pressed down flat everywhere? Even a tiny lift can break the circuit. Second: are the LED long legs (+) on the positive strip and short legs (-) on the negative strip? Those two things fix most problems. You've got this! 💪"},
  {keys:['star maker','badge','upload','community','share'],reply:"Oh yes! When you finish building your solar system take a photo in a dark room — it looks SO much more amazing in the dark. Upload it to the Star-Maker community and you get your Star-Maker badge PLUS a secret clue for Book 2's mystery early! SARALA uploaded hers and made a friend in Brazil. Science is the best for that 🌍"},
  {keys:['pari','sarala','who','character'],reply:"I'm PARI! I'm 10 and I live in San Francisco but my family is from Nepal. My best friend is SARALA — she lives in Kathmandu and she has the BEST questions. Like actually the best. She notices things I don't. We do science together over video call which is honestly the funniest way to do experiments 😄"},
  {keys:['why','how','what','explain'],reply:"Great question! The best way I find to understand something is to actually build it. That's literally the whole idea of PARI STEAM World — we don't just read about science, we DO science. What specifically are you trying to figure out? Tell me more and I'll help! 🔬"},
];
const PARI_DEFAULT = "Hmm that's an interesting one! I might need to think about it — or maybe it's a mystery for a future book! In the meantime, is there anything about your experiment I can help with? 🔬";

function getPARIResponse(input) {
  const lower = input.toLowerCase();
  for (const r of PARI_RESPONSES) {
    if (r.keys.some(k => lower.includes(k))) return r.reply;
  }
  return PARI_DEFAULT;
}

// ── PARI CHAT COMPONENT ───────────────────────────────────────
function PARIChat({ open, onClose }) {
  const [msgs, setMsgs] = useState([
    {from:'pari',text:"Namaste! I'm PARI! Ask me anything about your experiment. What mystery are you working on today? 🔬"}
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottom = useRef(null);

  useEffect(() => { bottom.current?.scrollIntoView({behavior:'smooth'}); }, [msgs]);

  const send = () => {
    if (!input.trim() || typing) return;
    const text = input.trim();
    setInput('');
    setMsgs(m => [...m, {from:'user',text}]);
    setTyping(true);
    setTimeout(() => {
      setMsgs(m => [...m, {from:'pari',text:getPARIResponse(text)}]);
      setTyping(false);
    }, 800 + Math.random()*600);
  };

  if (!open) return null;
  return (
    <div style={{position:'fixed',bottom:88,right:24,width:340,background:C.white,borderRadius:24,border:`1.5px solid ${C.border}`,boxShadow:'0 8px 40px rgba(26,10,62,.15)',zIndex:500,display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <div style={{background:C.dark,padding:'14px 18px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:38,height:38,borderRadius:'50%',background:C.purple,display:'flex',alignItems:'center',justifyContent:'center'}}>
            <i className="ti ti-microscope" style={{fontSize:20,color:C.white}} aria-hidden="true"/>
          </div>
          <div>
            <div style={{fontWeight:800,color:C.white,fontSize:14,fontFamily:"'Baloo 2',cursive"}}>PARI</div>
            <div style={{fontSize:11,color:'rgba(255,255,255,.5)',fontWeight:600}}>Science companion</div>
          </div>
        </div>
        <button onClick={onClose} style={{background:'rgba(255,255,255,.1)',border:'none',borderRadius:'50%',width:28,height:28,color:C.white,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <i className="ti ti-x" style={{fontSize:14}} aria-hidden="true"/>
        </button>
      </div>
      <div style={{flex:1,overflowY:'auto',padding:14,display:'flex',flexDirection:'column',gap:10,maxHeight:300,minHeight:180}}>
        {msgs.map((m,i) => (
          <div key={i} style={{display:'flex',justifyContent:m.from==='user'?'flex-end':'flex-start'}}>
            <div style={{background:m.from==='user'?C.purple:C.p10,color:m.from==='user'?C.white:C.dark,borderRadius:m.from==='user'?'18px 18px 4px 18px':'18px 18px 18px 4px',padding:'9px 13px',maxWidth:'85%',fontSize:13,lineHeight:1.6,fontWeight:500}}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div style={{display:'flex',justifyContent:'flex-start'}}>
            <div style={{background:C.p10,borderRadius:'18px 18px 18px 4px',padding:'10px 14px',fontSize:13,color:C.hint}}>
              PARI is thinking...
            </div>
          </div>
        )}
        <div ref={bottom}/>
      </div>
      <div style={{padding:'10px 12px',borderTop:`1px solid ${C.border}`,display:'flex',gap:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}
          placeholder="Ask PARI anything..."
          style={{flex:1,background:C.cream,border:`1px solid ${C.border}`,borderRadius:20,padding:'8px 14px',fontSize:13,outline:'none',color:C.dark,fontFamily:"'Nunito',sans-serif"}}/>
        <button onClick={send} disabled={!input.trim()||typing}
          style={{background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'8px 14px',fontSize:13,fontWeight:800,cursor:'pointer',opacity:(!input.trim()||typing)?.4:1}}>
          <i className="ti ti-arrow-right" aria-hidden="true"/>
        </button>
      </div>
    </div>
  );
}

// ── HELPERS ───────────────────────────────────────────────────
const eyebrow = text => (
  <div style={{fontSize:11,fontWeight:700,letterSpacing:'.12em',textTransform:'uppercase',color:C.hint,marginBottom:10}}>{text}</div>
);
const sectionTitle = (text,color=C.dark) => (
  <div style={{fontFamily:"'Baloo 2',cursive",fontSize:32,fontWeight:800,color,marginBottom:28,lineHeight:1.15}}>{text}</div>
);
const badge = (text,color,bg) => (
  <span style={{display:'inline-block',fontSize:10,fontWeight:700,letterSpacing:'.05em',textTransform:'uppercase',background:bg,color,borderRadius:20,padding:'3px 10px'}}>{text}</span>
);
const Btn = ({children,onClick,style={}}) => (
  <button onClick={onClick} style={{border:'none',borderRadius:24,padding:'12px 26px',fontSize:14,fontWeight:700,cursor:'pointer',fontFamily:"'Nunito',sans-serif",...style}}>{children}</button>
);

// ── MAIN APP ──────────────────────────────────────────────────
export default function App() {
  const [page,    setPage]    = useState('home');
  const [book,    setBook]    = useState(BOOKS[0]);
  const [sp,      setSp]      = useState(0);
  const [liked,   setLiked]   = useState(new Set());
  const [modal,   setModal]   = useState(false);
  const [upload,  setUpload]  = useState(false);
  const [chat,    setChat]    = useState(false);
  const [notifyV, setNotifyV] = useState({});
  const [done,    setDone]    = useState({});

  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Nunito:wght@400;600;700&display=swap');
      *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:'Nunito',sans-serif;background:#FFFBF0;color:#1A0A3E}
      input,button{font-family:'Nunito',sans-serif}
      ::-webkit-scrollbar{width:4px}
      ::-webkit-scrollbar-track{background:#FFFBF0}
      ::-webkit-scrollbar-thumb{background:#EDE9D0;border-radius:2px}
      @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
      @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
      .fadeUp{animation:fadeUp .4s ease-out forwards}
      .pulse{animation:pulse 2.5s ease-in-out infinite}
    `;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  const go = (p, b=null) => {
    if (b) { setBook(b); setSp(0); }
    setPage(p); window.scrollTo(0,0);
  };

  // ── NAV ──────────────────────────────────────────────────────
  const Nav = () => (
    <nav style={{background:C.cream,borderBottom:`1.5px solid ${C.border}`,padding:'0 32px',display:'flex',alignItems:'center',justifyContent:'space-between',height:60,position:'sticky',top:0,zIndex:100}}>
      <button onClick={()=>go('home')} style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:10}}>
        <div style={{width:32,height:32,background:C.dark,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Baloo 2',cursive",fontWeight:800,fontSize:15,color:C.gold}}>P</div>
        <span style={{fontFamily:"'Baloo 2',cursive",fontWeight:800,fontSize:17,color:C.dark}}>
          PARI <span style={{color:C.purple}}>STEAM</span> WORLD
        </span>
      </button>
      <div style={{display:'flex',gap:2,alignItems:'center',flexWrap:'wrap'}}>
        {[{id:'home',l:'Home'},{id:'adventures',l:'Books'},{id:'shop',l:'Shop'},{id:'dashboard',l:'My learning'},{id:'community',l:'Community'}].map(n=>(
          <button key={n.id} onClick={()=>go(n.id)} style={{padding:'6px 13px',borderRadius:20,fontSize:13,fontWeight:700,color:page===n.id?C.purple:C.muted,background:page===n.id?C.p10:'transparent',border:'none',cursor:'pointer'}}>
            {n.l}
          </button>
        ))}
        <button onClick={()=>setModal(true)} style={{background:C.dark,color:C.gold,border:'none',borderRadius:20,padding:'7px 18px',fontSize:13,fontWeight:700,cursor:'pointer',marginLeft:4}}>
          Sign up free
        </button>
      </div>
    </nav>
  );

  // ── HOME ──────────────────────────────────────────────────────
  const Home = () => (
    <div>
      {/* HERO */}
      <div className="fadeUp" style={{maxWidth:1200,margin:'0 auto',padding:'64px 40px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:56,alignItems:'center',minHeight:520}}>
        <div>
          <div style={{display:'inline-flex',alignItems:'center',gap:6,background:C.p10,color:C.purple,borderRadius:20,padding:'5px 14px',fontSize:12,fontWeight:700,marginBottom:22}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:C.purple}}/>
            Books 1 & 2 available now
          </div>
          <h1 style={{fontFamily:"'Baloo 2',cursive",fontSize:'clamp(36px,5vw,52px)',fontWeight:800,color:C.dark,lineHeight:1.08,marginBottom:18}}>
            Science becomes<br/>something you{' '}
            <span style={{color:C.purple}}>do</span>
          </h1>
          <p style={{fontSize:17,color:C.muted,lineHeight:1.75,marginBottom:32,maxWidth:420}}>
            Join <strong style={{color:C.purple}}>PARI</strong> and <strong style={{color:C.teal}}>SARALA</strong> on science adventures. Solve mysteries. Build real experiments. One story at a time.
          </p>
          <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
            <Btn onClick={()=>go('book',BOOKS[0])} style={{background:C.dark,color:C.gold}}>Start Book 1 — free</Btn>
            <Btn onClick={()=>go('shop')} style={{background:C.cream,color:C.dark,border:`2px solid ${C.border}`}}>Visit the shop</Btn>
          </div>
        </div>
        {/* Illustrated night sky */}
        <div style={{background:C.dark,borderRadius:28,padding:28,position:'relative',overflow:'hidden',minHeight:380,display:'flex',flexDirection:'column',justifyContent:'flex-end'}}>
          {/* Stars */}
          {[[12,15],[20,50],[35,25],[8,72],[55,8],[15,85],[70,60],[45,80]].map(([t,l],i)=>(
            <div key={i} style={{position:'absolute',top:`${t}%`,left:`${l}%`,width:i%3===0?3:2,height:i%3===0?3:2,borderRadius:'50%',background:'#fff',opacity:.6}}/>
          ))}
          {/* Orbit rings */}
          {[200,300].map((s,i)=>(
            <div key={i} style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',width:s,height:s,borderRadius:'50%',border:'1px solid rgba(255,255,255,.08)'}}/>
          ))}
          {/* Planets */}
          <div style={{position:'absolute',top:24,right:24,width:72,height:72,borderRadius:'50%',background:'#E8580C'}}/>
          <div style={{position:'absolute',top:80,left:32,width:40,height:40,borderRadius:'50%',background:'#4285F4',opacity:.8}}/>
          <div style={{position:'absolute',top:90,right:96,width:52,height:52,borderRadius:'50%',border:'3px solid #F5A623',background:'transparent'}}/>
          {/* Mystery card float */}
          <div style={{background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.12)',borderRadius:16,padding:'16px 18px',backdropFilter:'blur(4px)'}}>
            <div style={{display:'inline-block',background:C.gold,color:C.dark,borderRadius:20,padding:'3px 10px',fontSize:11,fontWeight:700,marginBottom:8}}>Mystery card</div>
            <div style={{fontSize:11,fontWeight:700,color:'rgba(255,255,255,.4)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:6}}>From Book 1</div>
            <div style={{fontSize:13,color:'rgba(255,255,255,.9)',fontStyle:'italic',lineHeight:1.65,fontFamily:"'Baloo 2',cursive",fontWeight:500}}>
              "The Sun does not give planets their glow.<br/>Planets borrow light — and send it below."
            </div>
          </div>
        </div>
      </div>

      {/* TRUST STRIP */}
      <div style={{background:C.p10,borderTop:`1.5px solid #DDD6F8`,borderBottom:`1.5px solid #DDD6F8`,padding:'16px 40px',display:'flex',justifyContent:'center',gap:48,alignItems:'center',flexWrap:'wrap'}}>
        {[{icon:'users',t:'1,100+ students reached'},{icon:'world',t:'23 countries'},{icon:'book',t:'6 years of curriculum'},{icon:'award',t:'EU & UNICEF backed'}].map((item,i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',gap:8,fontSize:13,fontWeight:700,color:C.mid}}>
            <div style={{width:28,height:28,borderRadius:'50%',background:C.purple,display:'flex',alignItems:'center',justifyContent:'center'}}>
              <i className={`ti ti-${item.icon}`} style={{fontSize:14,color:C.white}} aria-hidden="true"/>
            </div>
            {item.t}
          </div>
        ))}
      </div>

      {/* CHARACTERS */}
      <div style={{maxWidth:1200,margin:'0 auto',padding:'64px 40px'}}>
        {eyebrow('The characters')}
        {sectionTitle('Meet your science guides')}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
          {[
            {name:'PARI',col:C.purple,bg:C.p10,icon:'microscope',loc:'Age 10 · San Francisco, California',desc:"Reads science books for fun. Knows every planet and half the craters on Mars. Will explain something three different ways until you get it.",quote:'"Namaste! I just read something amazing. Come build it with us."'},
            {name:'SARALA',col:C.teal,bg:C.t10,icon:'palette',loc:'Age 10 · Kathmandu, Nepal',desc:"Notices the colour of morning light on the Himalayas. Keeps a sketchbook of beautiful confusing things. Asks questions so good that PARI has to actually think.",quote:'"I have no idea what\'s happening yet but I\'m very excited."'},
          ].map(ch=>(
            <div key={ch.name} style={{borderRadius:24,overflow:'hidden',display:'flex',background:ch.bg}}>
              <div style={{width:130,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',padding:'24px 12px'}}>
                <div style={{width:80,height:80,borderRadius:'50%',background:ch.col,display:'flex',alignItems:'center',justifyContent:'center'}}>
                  <i className={`ti ti-${ch.icon}`} style={{fontSize:36,color:C.white}} aria-hidden="true"/>
                </div>
              </div>
              <div style={{padding:'24px 20px 24px 8px',flex:1}}>
                <div style={{fontFamily:"'Baloo 2',cursive",fontSize:22,fontWeight:800,color:ch.col,marginBottom:2}}>{ch.name}</div>
                <div style={{fontSize:11,fontWeight:700,color:C.hint,marginBottom:10,letterSpacing:'.04em'}}>{ch.loc}</div>
                <div style={{fontSize:13,color:C.mid,lineHeight:1.65,marginBottom:10}}>{ch.desc}</div>
                <div style={{display:'inline-block',background:'rgba(255,255,255,.6)',borderRadius:10,padding:'6px 12px',fontSize:12,fontStyle:'italic',fontWeight:600,color:ch.col}}>{ch.quote}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{background:C.dark,padding:'64px 40px'}}>
        <div style={{maxWidth:1200,margin:'0 auto'}}>
          {eyebrow('How it works')}
          {sectionTitle('One loop. Endless curiosity.',C.white)}
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14}}>
            {[
              {n:1,col:C.gold,tc:C.dark,title:'Read',desc:'PARI and SARALA face a mystery. The only way forward is a real experiment.'},
              {n:2,col:C.purple,tc:C.white,title:'Experiment',desc:'Open your DIY kit. Follow the guide step by step. Do real science at home.'},
              {n:3,col:C.teal,tc:C.white,title:'Discover',desc:'Figure out the answer. Log what you learned on the PARI platform.'},
              {n:4,col:C.coral,tc:C.white,title:'Share',desc:'Upload your creation. Join Star-Makers from Kathmandu to California.'},
            ].map((st,i)=>(
              <div key={i} style={{background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.1)',borderRadius:20,padding:22,position:'relative'}}>
                <div style={{width:36,height:36,borderRadius:'50%',background:st.col,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Baloo 2',cursive",fontWeight:800,fontSize:16,color:st.tc,marginBottom:14}}>{st.n}</div>
                <div style={{fontFamily:"'Baloo 2',cursive",fontSize:18,fontWeight:700,color:C.white,marginBottom:8}}>{st.title}</div>
                <div style={{fontSize:13,color:'rgba(255,255,255,.55)',lineHeight:1.65}}>{st.desc}</div>
                {i<3&&<div style={{position:'absolute',right:-10,top:'50%',transform:'translateY(-50%)',width:20,height:20,borderRadius:'50%',background:'rgba(255,255,255,.1)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1}}>
                  <i className="ti ti-arrow-right" style={{fontSize:12,color:'rgba(255,255,255,.5)'}} aria-hidden="true"/>
                </div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOOKS PREVIEW */}
      <div style={{maxWidth:1200,margin:'0 auto',padding:'64px 40px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:28}}>
          <div>{eyebrow('The mystery series')}{sectionTitle('10 mysteries. 10 experiments.')}</div>
          <button onClick={()=>go('adventures')} style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:4,fontSize:13,fontWeight:700,color:C.purple}}>
            View all books <i className="ti ti-arrow-right" style={{fontSize:14}} aria-hidden="true"/>
          </button>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
          {BOOKS.slice(0,6).map(b=>(
            <div key={b.id} onClick={()=>b.avail&&go('book',b)} style={{borderRadius:20,overflow:'hidden',cursor:b.avail?'pointer':'default',opacity:b.avail?1:.65,transition:'transform .15s'}}
              onMouseEnter={e=>b.avail&&(e.currentTarget.style.transform='translateY(-3px)')}
              onMouseLeave={e=>(e.currentTarget.style.transform='none')}>
              <div style={{height:180,background:b.col,padding:'18px 20px',display:'flex',flexDirection:'column',justifyContent:'flex-end',position:'relative'}}>
                <div style={{position:'absolute',top:14,right:14,opacity:.2}}>
                  <i className={`ti ti-${b.icon}`} style={{fontSize:60,color:C.white}} aria-hidden="true"/>
                </div>
                <div style={{fontSize:10,fontWeight:700,color:'rgba(255,255,255,.65)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:4}}>Book {b.id}</div>
                <div style={{fontFamily:"'Baloo 2',cursive",fontSize:16,fontWeight:800,color:C.white,lineHeight:1.2}}>{b.title}</div>
              </div>
              <div style={{background:C.white,border:`1px solid ${C.border}`,borderTop:'none',borderRadius:'0 0 20px 20px',padding:'12px 14px'}}>
                <div style={{fontSize:12,color:C.muted,lineHeight:1.5,marginBottom:8}}>{b.mystery}</div>
                {badge(b.avail?'Available now':'Coming soon', b.avail?C.purple:C.hint, b.avail?C.p10:'#F9FAFB')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div style={{background:C.gold,padding:'48px 40px'}}>
        <div style={{maxWidth:1200,margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:24,textAlign:'center'}}>
          {[{n:'1,100+',l:'Students reached'},{n:'10',l:'Science mysteries'},{n:'6 yrs',l:'Tested curriculum'},{n:'23',l:'Countries'}].map((s,i)=>(
            <div key={i}>
              <div style={{fontFamily:"'Baloo 2',cursive",fontSize:40,fontWeight:800,color:C.dark}}>{s.n}</div>
              <div style={{fontSize:13,color:'rgba(26,10,62,.65)',fontWeight:700,marginTop:4}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SHOP PREVIEW */}
      <div style={{maxWidth:1200,margin:'0 auto',padding:'64px 40px'}}>
        {eyebrow('PARI STEAM shop')}
        {sectionTitle('Everything you need')}
        <div style={{display:'grid',gridTemplateColumns:'1.4fr 1fr 1fr',gap:16}}>
          <div style={{background:C.dark,borderRadius:24,padding:32,display:'flex',flexDirection:'column',justifyContent:'space-between',minHeight:260}}>
            <div>
              <div style={{fontSize:10,fontWeight:700,color:'rgba(245,166,35,.7)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:10}}>Available now</div>
              <div style={{fontFamily:"'Baloo 2',cursive",fontSize:26,fontWeight:800,color:C.white,marginBottom:6,lineHeight:1.2}}>Digital storybook — Book 1</div>
              <div style={{fontSize:13,color:'rgba(255,255,255,.5)',marginBottom:20}}>Instant PDF download · 15 pages</div>
            </div>
            <div>
              <div style={{fontFamily:"'Baloo 2',cursive",fontSize:36,fontWeight:800,color:C.gold,marginBottom:12}}>$18</div>
              <Btn onClick={()=>go('shop')} style={{background:C.gold,color:C.dark}}>Buy now</Btn>
            </div>
          </div>
          {[{icon:'tools',iconCol:'#D97706',name:'DIY science kit — Book 1',sub:'Ships to US addresses',price:'$30'},{icon:'package',iconCol:C.purple,name:'Bundle — book + kit',sub:'Best value · save $3',price:'$45'}].map((p,i)=>(
            <div key={i} style={{background:C.white,border:`1.5px solid ${C.border}`,borderRadius:20,padding:22,display:'flex',flexDirection:'column',gap:10}}>
              <i className={`ti ti-${p.icon}`} style={{fontSize:32,color:p.iconCol}} aria-hidden="true"/>
              <div>
                <div style={{fontSize:14,fontWeight:700,color:C.dark,marginBottom:2,lineHeight:1.3}}>{p.name}</div>
                <div style={{fontSize:11,color:C.hint,fontWeight:600}}>{p.sub}</div>
              </div>
              <div style={{fontFamily:"'Baloo 2',cursive",fontSize:26,fontWeight:800,color:C.dark,marginTop:'auto'}}>{p.price}</div>
              <button style={{width:'100%',background:'#F9FAFB',color:C.hint,border:`1.5px solid ${C.border}`,borderRadius:12,padding:9,fontSize:12,fontWeight:700,cursor:'default'}}>Notify me when available</button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{background:C.purple,padding:'64px 40px',textAlign:'center'}}>
        <h2 style={{fontFamily:"'Baloo 2',cursive",fontSize:40,fontWeight:800,color:C.white,marginBottom:12}}>Ready to solve your first mystery?</h2>
        <p style={{fontSize:17,color:'rgba(255,255,255,.7)',marginBottom:32,maxWidth:500,margin:'0 auto 32px'}}>Book 1 is free to start. One rooftop. One moving star. Science waiting to be discovered.</p>
        <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
          <Btn onClick={()=>go('book',BOOKS[0])} style={{background:C.gold,color:C.dark}}>Start the mystery — free</Btn>
          <Btn onClick={()=>go('shop')} style={{background:'rgba(255,255,255,.15)',color:C.white,border:'2px solid rgba(255,255,255,.3)'}}>Shop kits and books</Btn>
        </div>
      </div>
    </div>
  );

  // ── ADVENTURES ────────────────────────────────────────────────
  const Adventures = () => (
    <div style={{maxWidth:1200,margin:'0 auto',padding:'40px'}}>
      <div style={{background:C.dark,borderRadius:24,padding:'36px 40px',marginBottom:36,position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:40,top:'50%',transform:'translateY(-50%)',opacity:.08}}>
          <i className="ti ti-planet" style={{fontSize:140,color:C.white}} aria-hidden="true"/>
        </div>
        <h1 style={{fontFamily:"'Baloo 2',cursive",fontSize:40,fontWeight:800,color:C.white,marginBottom:6}}>The mystery series</h1>
        <p style={{fontSize:15,color:'rgba(255,255,255,.6)'}}>10 science mysteries. 10 DIY experiments. One connected world.</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:14}}>
        {BOOKS.map(b=>(
          <div key={b.id} onClick={()=>b.avail&&go('book',b)} style={{borderRadius:20,overflow:'hidden',cursor:b.avail?'pointer':'default',opacity:b.avail?1:.6,transition:'transform .15s'}}
            onMouseEnter={e=>b.avail&&(e.currentTarget.style.transform='translateY(-3px)')}
            onMouseLeave={e=>(e.currentTarget.style.transform='none')}>
            <div style={{height:160,background:b.col,padding:'16px 18px',display:'flex',flexDirection:'column',justifyContent:'flex-end',position:'relative'}}>
              <div style={{position:'absolute',top:12,right:12,opacity:.2}}>
                <i className={`ti ti-${b.icon}`} style={{fontSize:52,color:C.white}} aria-hidden="true"/>
              </div>
              <div style={{position:'absolute',top:12,right:12}}>{badge(b.avail?'Available':'Coming soon','rgba(255,255,255,.9)',b.avail?'rgba(0,0,0,.25)':'rgba(0,0,0,.15)')}</div>
              <div style={{fontSize:10,fontWeight:700,color:'rgba(255,255,255,.6)',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:3}}>Book {b.id}</div>
              <div style={{fontFamily:"'Baloo 2',cursive",fontSize:15,fontWeight:800,color:C.white,lineHeight:1.2}}>{b.title}</div>
            </div>
            <div style={{background:C.white,border:`1px solid ${C.border}`,borderTop:'none',borderRadius:'0 0 20px 20px',padding:'12px 14px'}}>
              <div style={{fontSize:12,color:C.muted,lineHeight:1.5,marginBottom:10}}>{b.mystery}</div>
              <div style={{fontSize:11,color:C.hint,background:C.cream,borderRadius:7,padding:'4px 9px',display:'inline-block',marginBottom:4}}>🔬 {b.stem}</div>
              {b.avail&&<button onClick={e=>{e.stopPropagation();go('book',b);}} style={{display:'block',width:'100%',marginTop:8,background:C.p10,color:C.purple,border:'none',borderRadius:10,padding:'8px',fontSize:12,fontWeight:700,cursor:'pointer'}}>Start adventure →</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── BOOK PAGE ─────────────────────────────────────────────────
  const BookPage = () => {
    const b = book||BOOKS[0], curr = STORY[sp];
    return (
      <div style={{maxWidth:800,margin:'0 auto',padding:'40px 32px'}}>
        <button onClick={()=>go('adventures')} style={{background:'none',border:`1px solid ${C.border}`,borderRadius:20,padding:'6px 16px',color:C.muted,fontSize:13,fontWeight:700,cursor:'pointer',marginBottom:28,display:'flex',alignItems:'center',gap:6}}>
          <i className="ti ti-arrow-left" style={{fontSize:13}} aria-hidden="true"/> Back to books
        </button>
        <div style={{background:b.col,borderRadius:'20px 20px 0 0',padding:'28px 32px',display:'flex',gap:20,alignItems:'center',flexWrap:'wrap'}}>
          <i className={`ti ti-${b.icon}`} style={{fontSize:56,color:'rgba(255,255,255,.3)'}} aria-hidden="true"/>
          <div>
            <div style={{fontSize:11,fontWeight:700,color:'rgba(255,255,255,.6)',letterSpacing:'.08em',textTransform:'uppercase',marginBottom:4}}>Book {b.id} · Available now</div>
            <h1 style={{fontFamily:"'Baloo 2',cursive",fontSize:'clamp(20px,4vw,28px)',fontWeight:800,color:C.white,marginBottom:8,lineHeight:1.2}}>{b.title}</h1>
            <p style={{fontSize:13,color:'rgba(255,255,255,.7)',lineHeight:1.7}}>🔍 {b.mystery}<br/>🛠️ Kit: {b.kit}</p>
          </div>
        </div>
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderTop:'none',borderRadius:'0 0 20px 20px',padding:32,marginBottom:20}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16,flexWrap:'wrap',gap:8}}>
            <h2 style={{fontFamily:"'Baloo 2',cursive",fontSize:20,fontWeight:800,color:b.col,display:'flex',alignItems:'center',gap:8}}>
              <i className={`ti ti-${curr.icon}`} aria-hidden="true"/> {curr.title}
            </h2>
            <span style={{fontSize:12,color:C.hint,fontWeight:600}}>Page {sp+1} of {STORY.length}</span>
          </div>
          <div style={{background:C.border,borderRadius:4,height:4,marginBottom:24}}>
            <div style={{background:b.col,height:4,borderRadius:4,width:`${((sp+1)/STORY.length)*100}%`,transition:'width .3s'}}/>
          </div>
          <p style={{fontSize:15,color:C.mid,lineHeight:2.1,whiteSpace:'pre-line',marginBottom:28}}>{curr.text}</p>
          <div style={{display:'flex',gap:12,justifyContent:'space-between',flexWrap:'wrap'}}>
            <button onClick={()=>setSp(p=>Math.max(0,p-1))} disabled={sp===0} style={{background:C.cream,color:sp===0?C.hint:C.dark,border:`1px solid ${C.border}`,borderRadius:12,padding:'10px 22px',fontWeight:700,fontSize:14,cursor:sp===0?'default':'pointer',opacity:sp===0?.4:1}}>← Previous</button>
            {sp<STORY.length-1
              ?<button onClick={()=>setSp(p=>p+1)} style={{background:b.col,color:C.white,border:'none',borderRadius:12,padding:'10px 26px',fontWeight:800,fontSize:14,cursor:'pointer'}}>Next page →</button>
              :<button onClick={()=>go('shop')} style={{background:C.gold,color:C.dark,border:'none',borderRadius:12,padding:'10px 26px',fontWeight:800,fontSize:14,cursor:'pointer'}}>Get the kit →</button>
            }
          </div>
        </div>
        <div style={{background:C.p10,border:`1.5px solid ${C.p20}`,borderRadius:20,padding:28,textAlign:'center',marginBottom:16}}>
          <div style={{fontFamily:"'Baloo 2',cursive",fontSize:18,fontWeight:800,color:C.purple,marginBottom:12}}>
            <i className="ti ti-star" style={{marginRight:8}} aria-hidden="true"/>PARI's mystery card
          </div>
          <p style={{fontSize:15,color:C.mid,lineHeight:2.1,fontStyle:'italic'}}>
            "The Sun does not give planets their glow.<br/>Planets borrow light — and send it below.<br/>Build the system. Light it right.<br/>Solve the mystery of the traveling light."
          </p>
          <p style={{fontSize:12,color:C.hint,marginTop:10,fontWeight:600}}>— PARI, San Francisco</p>
        </div>
        <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}>
          <Btn onClick={()=>go('shop')} style={{background:C.white,color:C.purple,border:`2px solid ${C.purple}`}}>Get the full book + kit →</Btn>
          <Btn onClick={()=>setChat(true)} style={{background:C.p10,color:C.purple}}>
            <i className="ti ti-message-circle" style={{marginRight:6}} aria-hidden="true"/>Ask PARI
          </Btn>
        </div>
      </div>
    );
  };

  // ── SHOP ─────────────────────────────────────────────────────
  const Shop = () => {
    const sub=(id)=>{ if(notifyV[id]?.includes('@')) setDone(p=>({...p,[id]:true})); };
    const NBox=({id})=>done[id]?(
      <div style={{background:C.t10,borderRadius:10,padding:'9px 14px',fontSize:13,color:C.teal,fontWeight:700,textAlign:'center'}}>You're on the list!</div>
    ):(
      <div style={{display:'flex',gap:8}}>
        <input placeholder="your@email.com" value={notifyV[id]||''} onChange={e=>setNotifyV(p=>({...p,[id]:e.target.value}))} style={{flex:1,background:C.cream,border:`1px solid ${C.border}`,borderRadius:10,padding:'8px 12px',color:C.dark,fontSize:13,outline:'none'}}/>
        <button onClick={()=>sub(id)} style={{background:C.purple,color:C.white,border:'none',borderRadius:10,padding:'8px 14px',fontSize:12,fontWeight:700,cursor:'pointer'}}>Notify me</button>
      </div>
    );
    const products=[
      {id:'b1',icon:'file-text',iconCol:C.purple,avail:true,name:'Digital storybook — Book 1',sub:'Instant PDF download',price:'$18',note:'',
       inc:['15-page full colour PDF',"PARI's Mystery Card",'Complete experiment guide','Star-Maker challenge','Digital badge code'],
       cta:'Buy now — $18',ctaFn:()=>window.open('https://paristeamworld.myshopify.com','_blank')},
      {id:'kit1',icon:'tools',iconCol:C.amber,avail:false,name:'DIY science kit — Book 1',sub:'Ships to US addresses',price:'$30',note:'',
       inc:['Air-dry clay (10 colors)','Acrylic paints + plate','LEDs + copper tape','AA Batteries + holders',"PARI's Mystery Card (gold foil)"]},
      {id:'bundle',icon:'package',iconCol:C.purple,avail:false,name:'Bundle — book + kit',sub:'Best value · save $3',price:'$45',note:'',
       inc:['Digital storybook — instant','Physical kit — shipped',"PARI's Mystery Card",'Star-Maker badge','Book 2 clue unlocked']},
      {id:'full',icon:'rocket',iconCol:C.teal,avail:false,name:'Full ecosystem',sub:'Book + Kit + LMS',price:'$55',note:'then $12/month',
       inc:['Digital storybook + kit','PARI AI companion','Progress + badges','Community access','Early access to new books']},
    ];
    return (
      <div style={{maxWidth:1200,margin:'0 auto',padding:'40px'}}>
        <div style={{background:C.dark,borderRadius:24,padding:'36px 40px',marginBottom:36,position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',right:32,top:'50%',transform:'translateY(-50%)',opacity:.06}}>
            <i className="ti ti-shopping-bag" style={{fontSize:160,color:C.white}} aria-hidden="true"/>
          </div>
          <h1 style={{fontFamily:"'Baloo 2',cursive",fontSize:40,fontWeight:800,color:C.white,marginBottom:6}}>PARI STEAM Shop</h1>
          <p style={{fontSize:15,color:'rgba(255,255,255,.55)'}}>Digital book available now. Kits and bundles coming soon.</p>
        </div>
        <div style={{background:C.p10,border:`1.5px solid ${C.p20}`,borderRadius:14,padding:'14px 20px',marginBottom:32,display:'flex',alignItems:'center',gap:14,flexWrap:'wrap'}}>
          <i className="ti ti-sparkles" style={{fontSize:22,color:C.purple}} aria-hidden="true"/>
          <div style={{flex:1}}>
            <div style={{fontWeight:800,color:C.purple,marginBottom:2}}>Digital launch — available now</div>
            <div style={{fontSize:13,color:C.muted}}>Book 1 digital storybook is live. Physical kits in production — sign up to be first to know.</div>
          </div>
          <Btn onClick={()=>go('book',BOOKS[0])} style={{background:C.purple,color:C.white,flexShrink:0}}>Read Book 1 free →</Btn>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:16,marginBottom:48}}>
          {products.map(p=>(
            <div key={p.id} style={{background:C.white,border:`1.5px solid ${p.avail?C.p20:C.border}`,borderRadius:20,padding:22,display:'flex',flexDirection:'column',gap:12}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                <i className={`ti ti-${p.icon}`} style={{fontSize:34,color:p.iconCol}} aria-hidden="true"/>
                {badge(p.avail?'Available now':'Coming soon',p.avail?C.purple:C.hint,p.avail?C.p10:'#F9FAFB')}
              </div>
              <div>
                <div style={{fontSize:14,fontWeight:700,color:C.dark,marginBottom:2,lineHeight:1.3}}>{p.name}</div>
                <div style={{fontSize:11,color:C.hint,fontWeight:600}}>{p.sub}</div>
              </div>
              <div>
                <span style={{fontFamily:"'Baloo 2',cursive",fontSize:28,fontWeight:800,color:C.dark}}>{p.price}</span>
                {p.note&&<div style={{fontSize:11,color:C.hint,fontWeight:600,marginTop:2}}>{p.note}</div>}
              </div>
              <div>
                <div style={{fontSize:11,fontWeight:700,color:C.hint,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:8}}>What's included</div>
                {p.inc.map((item,i)=><div key={i} style={{fontSize:12,color:C.mid,marginBottom:4,display:'flex',alignItems:'center',gap:6}}>
                  <i className="ti ti-check" style={{fontSize:12,color:C.teal}} aria-hidden="true"/> {item}
                </div>)}
              </div>
              <div style={{marginTop:'auto'}}>
                {p.avail
                  ?<button onClick={p.ctaFn} style={{width:'100%',background:C.purple,color:C.white,border:'none',borderRadius:12,padding:12,fontSize:14,fontWeight:700,cursor:'pointer'}}>{p.cta}</button>
                  :<NBox id={p.id}/>
                }
              </div>
            </div>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,marginBottom:48}}>
          <div>
            <h2 style={{fontFamily:"'Baloo 2',cursive",fontSize:22,fontWeight:800,color:C.dark,marginBottom:6}}>What's inside the Book 1 kit</h2>
            <p style={{fontSize:13,color:C.muted,marginBottom:18}}>Every item chosen specifically for this experiment. Nothing is filler.</p>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
              {KIT_ITEMS.map((k,i)=>(
                <div key={i} style={{display:'flex',alignItems:'center',gap:8,background:C.cream,borderRadius:8,padding:'8px 10px'}}>
                  <div style={{width:6,height:6,borderRadius:'50%',background:C.purple,flexShrink:0}}/>
                  <span style={{fontSize:12,color:C.mid,fontWeight:600}}>{k}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:C.dark,borderRadius:20,padding:28,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',textAlign:'center',gap:16}}>
            <i className="ti ti-question-mark" style={{fontSize:48,color:'rgba(255,255,255,.2)'}} aria-hidden="true"/>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:22,fontWeight:800,color:C.white}}>Have a question?</div>
            <div style={{fontSize:13,color:'rgba(255,255,255,.5)',lineHeight:1.7}}>Ask PARI directly — our AI science companion can help with the experiment, the science, or anything about the books.</div>
            <button onClick={()=>setChat(true)} style={{background:C.gold,color:C.dark,border:'none',borderRadius:20,padding:'10px 24px',fontSize:14,fontWeight:700,cursor:'pointer'}}>Chat with PARI</button>
          </div>
        </div>
        <div style={{background:C.p10,border:`1.5px solid ${C.p20}`,borderRadius:20,padding:40,textAlign:'center'}}>
          <h2 style={{fontFamily:"'Baloo 2',cursive",fontSize:26,fontWeight:800,color:C.dark,marginBottom:8}}>Start the mystery today</h2>
          <p style={{fontSize:14,color:C.muted,marginBottom:24}}>The digital storybook is $18 and available right now.</p>
          <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
            <Btn onClick={()=>window.open('https://paristeamworld.myshopify.com','_blank')} style={{background:C.purple,color:C.white}}>Buy digital book — $18</Btn>
            <Btn onClick={()=>go('book',BOOKS[0])} style={{background:C.white,color:C.dark,border:`2px solid ${C.border}`}}>Read a preview first →</Btn>
          </div>
        </div>
      </div>
    );
  };

  // ── DASHBOARD ─────────────────────────────────────────────────
  const Dashboard = () => (
    <div style={{maxWidth:1000,margin:'0 auto',padding:'40px 32px'}}>
      <h1 style={{fontFamily:"'Baloo 2',cursive",fontSize:40,fontWeight:800,color:C.dark,marginBottom:6}}>My learning</h1>
      <p style={{fontSize:14,color:C.muted,marginBottom:32}}>Your Star-Maker journey so far.</p>
      <div style={{display:'grid',gridTemplateColumns:'280px 1fr',gap:20,alignItems:'start'}}>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:24,textAlign:'center'}}>
            <div style={{width:68,height:68,borderRadius:'50%',background:C.p10,margin:'0 auto 14px',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <i className="ti ti-star" style={{fontSize:30,color:C.purple}} aria-hidden="true"/>
            </div>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:20,fontWeight:800,color:C.dark,marginBottom:4}}>Star-Maker</div>
            <div style={{fontSize:12,color:C.hint,marginBottom:14,fontWeight:600}}>Wherever you are in the world</div>
            <div style={{background:C.p10,borderRadius:10,padding:'7px 14px',fontSize:13,color:C.purple,fontWeight:700}}>1 book completed</div>
          </div>
          <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:20}}>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:16,fontWeight:800,color:C.dark,marginBottom:14}}>My badges</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8}}>
              {BADGES.map(b=>(
                <div key={b.id} style={{textAlign:'center',padding:'10px 6px',background:b.earned?C.p10:C.cream,border:`1px solid ${b.earned?C.p20:C.border}`,borderRadius:10,opacity:b.earned?1:.5}}>
                  <i className={`ti ti-${b.icon}`} style={{fontSize:20,color:b.earned?C.purple:C.hint,display:'block',marginBottom:4}} aria-hidden="true"/>
                  <div style={{fontSize:10,color:b.earned?C.purple:C.hint,fontWeight:700,lineHeight:1.2}}>{b.name}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:C.dark,borderRadius:20,padding:20,textAlign:'center'}}>
            <i className="ti ti-microscope" style={{fontSize:28,color:'rgba(255,255,255,.3)',display:'block',marginBottom:10}} aria-hidden="true"/>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:15,fontWeight:800,color:C.white,marginBottom:6}}>Ask PARI</div>
            <div style={{fontSize:12,color:'rgba(255,255,255,.45)',marginBottom:14}}>Get help with your experiments from PARI's AI companion</div>
            <button onClick={()=>setChat(true)} style={{background:C.gold,color:C.dark,border:'none',borderRadius:20,padding:'8px 20px',fontSize:13,fontWeight:700,cursor:'pointer',width:'100%'}}>Start chatting</button>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:24}}>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:16,fontWeight:800,color:C.dark,marginBottom:18}}>Book progress</div>
            {BOOKS.slice(0,5).map((b,i)=>(
              <div key={b.id} style={{marginBottom:14}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                  <span style={{fontSize:13,color:i===0?C.dark:C.muted,fontWeight:i===0?700:400}}>{b.title}</span>
                  <span style={{fontSize:12,color:i===0?C.purple:i===1?C.amber:C.hint,fontWeight:700}}>{i===0?'Complete':i===1?'Available':'Locked'}</span>
                </div>
                <div style={{background:C.border,borderRadius:4,height:6}}>
                  <div style={{background:i===0?C.purple:C.border,height:6,borderRadius:4,width:i===0?'100%':'0%'}}/>
                </div>
              </div>
            ))}
          </div>
          <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:24}}>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:16,fontWeight:800,color:C.dark,marginBottom:16}}>Star-Maker challenges</div>
            {[{title:'Name your solar system',desc:'Give your creation a personal name',done:true},{title:'Three-night sky challenge',desc:'Find a non-twinkling planet on 3 nights',done:false},{title:'Upload your creation',desc:'Share your solar system with the world',done:false},{title:'Teach the mystery',desc:'Explain why Mars glows steady to someone else',done:false}].map((ch,i)=>(
              <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start',padding:'11px 0',borderBottom:i<3?`1px solid ${C.border}`:'none'}}>
                <div style={{width:22,height:22,borderRadius:'50%',background:ch.done?C.purple:C.border,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:1}}>
                  {ch.done&&<i className="ti ti-check" style={{fontSize:11,color:C.white}} aria-hidden="true"/>}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:800,color:ch.done?C.purple:C.dark,marginBottom:2}}>{ch.title}</div>
                  <div style={{fontSize:12,color:C.hint}}>{ch.desc}</div>
                </div>
                {ch.done&&badge('Done',C.purple,C.p10)}
              </div>
            ))}
          </div>
          <div style={{background:C.p10,border:`1.5px solid ${C.p20}`,borderRadius:20,padding:22,textAlign:'center'}}>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:16,fontWeight:800,color:C.dark,marginBottom:6}}>Share your solar system</div>
            <p style={{fontSize:13,color:C.muted,marginBottom:14}}>Upload and earn your Sharer badge + Book 2 mystery clue.</p>
            <Btn onClick={()=>setUpload(true)} style={{background:C.purple,color:C.white}}>Upload my solar system</Btn>
          </div>
        </div>
      </div>
    </div>
  );

  // ── COMMUNITY ─────────────────────────────────────────────────
  const Community = () => (
    <div style={{maxWidth:1200,margin:'0 auto',padding:'40px'}}>
      <div style={{background:C.dark,borderRadius:24,padding:'36px 40px',marginBottom:32,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16,position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',right:32,top:'50%',transform:'translateY(-50%)',opacity:.06}}>
          <i className="ti ti-world" style={{fontSize:160,color:C.white}} aria-hidden="true"/>
        </div>
        <div>
          <h1 style={{fontFamily:"'Baloo 2',cursive",fontSize:40,fontWeight:800,color:C.white,marginBottom:6}}>Star-Maker community</h1>
          <p style={{fontSize:15,color:'rgba(255,255,255,.5)'}}>From Kathmandu to California — all solving the same mysteries.</p>
        </div>
        <Btn onClick={()=>setUpload(true)} style={{background:C.gold,color:C.dark,flexShrink:0}}>
          <i className="ti ti-upload" style={{marginRight:6}} aria-hidden="true"/>Upload my creation
        </Btn>
      </div>
      <div style={{display:'flex',gap:12,marginBottom:28,flexWrap:'wrap'}}>
        {[{n:'247',l:'Star-Makers worldwide'},{n:'23',l:'Countries'},{n:'247',l:'Solar systems built'},{n:'Mars',l:'Most painted planet'}].map((s,i)=>(
          <div key={i} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:16,padding:'14px 22px',flex:'1 1 140px'}}>
            <div style={{fontFamily:"'Baloo 2',cursive",fontSize:22,fontWeight:800,color:C.purple}}>{s.n}</div>
            <div style={{fontSize:12,color:C.hint,fontWeight:600,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16,marginBottom:36}}>
        {COMMUNITY.map(post=>(
          <div key={post.id} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,overflow:'hidden'}}>
            <div style={{height:160,background:C.dark,display:'flex',alignItems:'center',justifyContent:'center',position:'relative'}}>
              {/* Mini solar system */}
              {[0,1,2,3].map(i=><div key={i} style={{position:'absolute',width:50+i*36,height:50+i*36,borderRadius:'50%',border:'1px solid rgba(255,255,255,.12)'}}/>)}
              <div style={{width:28,height:28,borderRadius:'50%',background:C.gold,position:'absolute',zIndex:1}}/>
              <div style={{position:'absolute',top:'30%',left:'60%',width:18,height:18,borderRadius:'50%',background:post.col}}/>
              <div style={{position:'absolute',top:'65%',left:'20%',width:14,height:14,borderRadius:'50%',background:'#4285F4'}}/>
              <div style={{position:'absolute',top:'20%',left:'30%',width:12,height:12,borderRadius:'50%',background:C.teal}}/>
            </div>
            <div style={{padding:16}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
                <div>
                  <div style={{fontFamily:"'Baloo 2',cursive",fontSize:15,fontWeight:800,color:C.dark,marginBottom:2}}>{post.name}'s solar system</div>
                  <div style={{fontSize:12,color:C.hint,fontWeight:600}}>{post.loc}</div>
                </div>
                {badge('Star-Maker',post.col,post.col+'18')}
              </div>
              <button onClick={()=>setLiked(prev=>{const n=new Set(prev);n.has(post.id)?n.delete(post.id):n.add(post.id);return n;})}
                style={{background:liked.has(post.id)?C.p10:'transparent',border:`1px solid ${liked.has(post.id)?C.purple:C.border}`,borderRadius:20,padding:'5px 14px',color:liked.has(post.id)?C.purple:C.hint,fontSize:13,fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:5}}>
                <i className={`ti ti-heart${liked.has(post.id)?'-filled':''}`} style={{fontSize:14}} aria-hidden="true"/>
                {post.stars+(liked.has(post.id)?1:0)}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{background:C.p10,border:`1.5px solid ${C.p20}`,borderRadius:20,padding:40,textAlign:'center'}}>
        <h2 style={{fontFamily:"'Baloo 2',cursive",fontSize:26,fontWeight:800,color:C.dark,marginBottom:8}}>Your creation belongs here</h2>
        <p style={{fontSize:14,color:C.muted,marginBottom:14}}>Built your solar system? Upload it and join Star-Makers from 23 countries.</p>
        <p style={{fontSize:13,color:C.hint,marginBottom:20,fontStyle:'italic'}}>"I found a girl in the USA who painted her Mars the exact same shade as mine. We're friends now." — SARALA</p>
        <Btn onClick={()=>setUpload(true)} style={{background:C.purple,color:C.white}}>Upload my solar system</Btn>
      </div>
    </div>
  );

  // ── MODALS ────────────────────────────────────────────────────
  const ov={position:'fixed',inset:0,zIndex:1000,background:'rgba(26,10,62,.6)',display:'flex',alignItems:'center',justifyContent:'center',padding:24};
  const mbox={background:C.white,borderRadius:24,padding:36,maxWidth:420,width:'100%'};

  const SignupModal=()=>modal?(
    <div style={ov} onClick={()=>setModal(false)}>
      <div style={mbox} onClick={e=>e.stopPropagation()}>
        <div style={{textAlign:'center',marginBottom:24}}>
          <div style={{width:52,height:52,borderRadius:'50%',background:C.p10,margin:'0 auto 12px',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <i className="ti ti-star" style={{fontSize:26,color:C.purple}} aria-hidden="true"/>
          </div>
          <h2 style={{fontFamily:"'Baloo 2',cursive",fontSize:24,fontWeight:800,color:C.dark,marginBottom:4}}>Join PARI STEAM World</h2>
          <p style={{fontSize:13,color:C.muted}}>Free for all Star-Makers. No credit card needed.</p>
        </div>
        {[{l:'Your name',p:'Star-Maker',t:'text'},{l:'Email',p:'you@email.com',t:'email'},{l:'Password',p:'••••••••',t:'password'},{l:'Country',p:'Nepal / USA / anywhere',t:'text'}].map((f,i)=>(
          <div key={i} style={{marginBottom:12}}>
            <label style={{fontSize:12,color:C.muted,display:'block',marginBottom:4,fontWeight:700}}>{f.l}</label>
            <input type={f.t} placeholder={f.p} style={{width:'100%',background:C.cream,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px 14px',color:C.dark,fontSize:14,outline:'none'}}/>
          </div>
        ))}
        <Btn onClick={()=>setModal(false)} style={{width:'100%',marginTop:8,background:C.purple,color:C.white,borderRadius:12,padding:'13px'}}>Start my adventure — free</Btn>
      </div>
    </div>
  ):null;

  const UploadModal=()=>upload?(
    <div style={ov} onClick={()=>setUpload(false)}>
      <div style={mbox} onClick={e=>e.stopPropagation()}>
        <div style={{textAlign:'center',marginBottom:20}}>
          <div style={{width:52,height:52,borderRadius:'50%',background:C.p10,margin:'0 auto 12px',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <i className="ti ti-camera" style={{fontSize:24,color:C.purple}} aria-hidden="true"/>
          </div>
          <h2 style={{fontFamily:"'Baloo 2',cursive",fontSize:22,fontWeight:800,color:C.dark,marginBottom:4}}>Share your creation</h2>
          <p style={{fontSize:13,color:C.muted,lineHeight:1.6}}>Turn off the lights first — it looks 10× more spectacular in the dark.</p>
        </div>
        <div style={{background:C.cream,border:`2px dashed ${C.border}`,borderRadius:14,padding:28,marginBottom:14,textAlign:'center',cursor:'pointer'}}>
          <i className="ti ti-cloud-upload" style={{fontSize:32,color:C.hint,display:'block',marginBottom:6}} aria-hidden="true"/>
          <p style={{fontSize:13,color:C.hint}}>Tap to upload photo or video</p>
        </div>
        {[{l:'Your first name',p:'Star-Maker'},{l:'City and country',p:'Kathmandu, Nepal'}].map((f,i)=>(
          <div key={i} style={{marginBottom:12}}>
            <label style={{fontSize:12,color:C.muted,display:'block',marginBottom:4,fontWeight:700}}>{f.l}</label>
            <input placeholder={f.p} style={{width:'100%',background:C.cream,border:`1px solid ${C.border}`,borderRadius:10,padding:'10px 14px',color:C.dark,fontSize:14,outline:'none'}}/>
          </div>
        ))}
        <Btn onClick={()=>setUpload(false)} style={{width:'100%',marginTop:8,background:C.purple,color:C.white,borderRadius:12,padding:'13px'}}>Upload & earn my badge</Btn>
        <div style={{display:'flex',gap:8,justifyContent:'center',marginTop:12,flexWrap:'wrap'}}>
          {['Star-Maker badge','Global map pin','Book 2 clue'].map(r=>badge(r,C.purple,C.p10))}
        </div>
      </div>
    </div>
  ):null;

  // ── FOOTER ────────────────────────────────────────────────────
  const Footer=()=>(
    <footer style={{background:'#0F0726',padding:'28px 40px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16,marginTop:40}}>
      <div style={{fontFamily:"'Baloo 2',cursive",fontSize:16,fontWeight:800,color:C.white}}>
        PARI <span style={{color:C.gold}}>STEAM</span> WORLD
      </div>
      <div style={{display:'flex',gap:20,flexWrap:'wrap'}}>
        {['Books','Shop','Community','hello@paristeamworld.com'].map(l=>(
          <span key={l} style={{fontSize:12,color:'rgba(255,255,255,.35)',fontWeight:600,cursor:'pointer'}}>{l}</span>
        ))}
      </div>
      <span style={{fontSize:12,color:'rgba(255,255,255,.25)',fontWeight:600}}>© 2026 Binita Shrestha</span>
    </footer>
  );

  // ── FLOATING PARI BUTTON ──────────────────────────────────────
  const FloatBtn=()=>(
    <button onClick={()=>setChat(v=>!v)} className="pulse" style={{position:'fixed',bottom:24,right:24,zIndex:400,width:54,height:54,borderRadius:'50%',background:C.purple,color:C.white,border:`2px solid ${C.gold}`,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 20px rgba(124,58,237,.35)'}}>
      <i className={`ti ti-${chat?'x':'microscope'}`} style={{fontSize:22}} aria-hidden="true"/>
    </button>
  );

  // ── RENDER ────────────────────────────────────────────────────
  return (
    <div style={{minHeight:'100vh',background:C.cream,fontFamily:"'Nunito',sans-serif",color:C.dark}}>
      <Nav/>
      <main>
        {page==='home'       &&<Home/>}
        {page==='adventures' &&<Adventures/>}
        {page==='book'       &&<BookPage/>}
        {page==='shop'       &&<Shop/>}
        {page==='dashboard'  &&<Dashboard/>}
        {page==='community'  &&<Community/>}
      </main>
      <Footer/>
      <FloatBtn/>
      <PARIChat open={chat} onClose={()=>setChat(false)}/>
      <SignupModal/>
      <UploadModal/>
    </div>
  );
}
