import { useState, useEffect } from "react";

const C = {
  bg:      '#FAFAF8',
  white:   '#FFFFFF',
  purple:  '#7C3AED',
  purple10:'#F5F3FF',
  purple20:'#EDE9FE',
  amber:   '#D97706',
  amber10: '#FEF3C7',
  green:   '#059669',
  green10: '#F0FDF9',
  ink:     '#111827',
  mid:     '#374151',
  muted:   '#6B7280',
  hint:    '#9CA3AF',
  border:  '#F3F4F6',
  border2: '#E5E7EB',
};

const BOOKS = [
  {id:1,emoji:'🪐',color:C.purple,available:true, title:'The Mystery of the Moving Star',   mystery:'Why does Mars glow steady while stars twinkle?', stem:'Light reflection · Parallel circuits',kit:'Glowing Solar System'},
  {id:2,emoji:'🪔',color:C.amber, available:true, title:'The Festival of Floating Lights',  mystery:'Why do all lights go out when one fails?',       stem:'Series vs parallel circuits',         kit:'Festival Circuit Card'},
  {id:3,emoji:'🌉',color:C.green, available:false,title:"The Bridge That Wouldn't Break",   mystery:'What shape is the strongest?',                   stem:'Structural engineering',               kit:'Paper Bridge Challenge'},
  {id:4,emoji:'🌈',color:'#DB2777',available:false,title:'The Color Thief',                 mystery:'Where did the rainbow go?',                      stem:'Light and prisms',                     kit:'Rainbow Maker'},
  {id:5,emoji:'🌲',color:C.green, available:false,title:'The Silent Forest',                mystery:'How do trees talk to each other?',               stem:'Biology and networks',                 kit:'Fungi Network Model'},
  {id:6,emoji:'🏔️',color:C.amber, available:false,title:'The Spinning Mountain',            mystery:'Why does the top stay standing?',                stem:'Physics and gyroscopes',               kit:'Cardboard Gyroscope'},
  {id:7,emoji:'❄️',color:'#2563EB',available:false,title:'The Frozen Star',                 mystery:'Why do snowflakes always have 6 sides?',         stem:'Crystallization',                      kit:'Crystal Growing Lab'},
  {id:8,emoji:'🛡️',color:C.green, available:false,title:'The Invisible Shield',             mystery:'What is air actually made of?',                  stem:'Air pressure and atmosphere',          kit:'Balloon Pressure Kit'},
  {id:9,emoji:'🔊',color:'#DB2777',available:false,title:'The Echo Cave',                   mystery:'How does sound find its way home?',              stem:'Sound waves',                          kit:'Rice Wave Visualizer'},
  {id:10,emoji:'📷',color:C.amber, available:false,title:'The Light That Remembers',        mystery:'How does a camera see?',                         stem:'Light and optics',                     kit:'Pinhole Camera'},
];

const BADGES = [
  {id:'star-maker',name:'Star-Maker',   emoji:'⭐',earned:true },
  {id:'builder',   name:'Builder',      emoji:'🔧',earned:false},
  {id:'sharer',    name:'Sharer',       emoji:'📸',earned:false},
  {id:'explorer',  name:'Explorer',     emoji:'🔭',earned:false},
  {id:'scientist', name:'Scientist',    emoji:'🔬',earned:false},
  {id:'kindness',  name:'Kindness Star',emoji:'💝',earned:false},
];

const COMMUNITY = [
  {id:1,name:'Priya', location:'Kathmandu, Nepal',     color:C.purple,stars:47},
  {id:2,name:'Maya',  location:'San Francisco, USA',   color:C.green, stars:38},
  {id:3,name:'Sita',  location:'London, UK',           color:C.amber, stars:52},
  {id:4,name:'Anisha',location:'Delhi, India',         color:'#DB2777',stars:29},
  {id:5,name:'Zara',  location:'Nairobi, Kenya',       color:C.green, stars:41},
  {id:6,name:'Fatima',location:'Cairo, Egypt',         color:C.purple,stars:33},
];

const STORY = [
  {title:'The mystery begins',emoji:'🌟',
   text:`It was a clear Wednesday night in Kathmandu.\n\nSARALA was lying on the rooftop of her grandmother's house, wrapped in a warm dhaka blanket, staring up at the Himalayan sky. The mountains were dark silhouettes against an ocean of stars. Everything was peaceful and quiet.\n\nThen she saw it. One star was moving.\n\nNot falling like a shooting star. Not flickering like the others. Just slowly, steadily drifting — and glowing a deep, steady red that none of the other stars had.\n\nSARALA sat up straight.\n\n"Stars don't move like that," she whispered.\n\nShe grabbed her sketchbook and drew exactly what she saw. Then she called PARI.`},
  {title:'The midnight video call',emoji:'📱',
   text:`PARI: "SARALA! Perfect timing — I was literally just reading about planets. What's up?"\n\nSARALA: "PARI. I saw something weird in the sky. A moving star. Red. Steady glow. Not twinkling at all."\n\nPARI: "Okay wait wait — tell me EVERYTHING."\n\nSARALA read from her sketchbook. Every observation. Every line. PARI listened, flipping through The Young Astronomer's Guide to Our Solar System. Then she stopped.\n\nPARI: "SARALA. That is not a star."\n\nSARALA: "Then what IS it?!"\n\nPARI: "I am pretty sure... that is MARS."\n\nSilence. Then both girls screamed at exactly the same time.\n\nSARALA: "Do you want the list of times you've been wrong alphabetically or by month?"\n\nBoth laughed loudly.`},
  {title:"PARI's mystery card",emoji:'🃏',
   text:`PARI: "We are going to BUILD the answer. Open your PARI STEAM World box."\n\nSARALA found a small golden envelope inside the kit and read the card out loud:\n\n★  PARI'S MYSTERY CARD  ★\n\n"The Sun does not give planets their glow.\nPlanets borrow light — and send it below.\nBuild the system. Light it right.\nSolve the mystery of the traveling light."\n\n— PARI, San Francisco\n\nSARALA: "I read this four times. I kind of get it but also I don't."\n\nPARI: "That is exactly the right feeling. By the last step you are going to read that card again and go: OH. OH WOW."`},
  {title:'The mystery solved',emoji:'💡',
   text:`SARALA looked at the LED inside her clay Mars. She looked at the Sun in the centre of her board.\n\nSARALA: "Wait. Mars is not making its own light. It is bouncing the Sun's light back toward us. Like a mirror. And our LED is pretending to be that bounced light."\n\nPARI: "Keep going."\n\nSARALA: "And it glows steady — not twinkly — because Mars is close enough that the reflected light arrives cleanly. Stars are so far away their light gets jumbled by our atmosphere. But Mars is close. Its light arrives smooth and clear."\n\nPARI: "SARALA. You just explained one of the core principles of observational astronomy. From a rooftop in Kathmandu with a sketchbook and some clay."\n\nSARALA looked back out at the real night sky. Mars was still there. Still red. Still steady. She knows exactly why now.`},
];

const KIT = [
  'Air-dry clay (10 colors)','Acrylic paints + plate','Acrylic brushes (2 sizes)',
  'Black poster board (2 sheets)','Copper tape (2 rolls)','LEDs — mixed colors',
  'AA Batteries (6)','Battery holders (3 packs)','Red + black wire',
  'Clear tape + glue stick','Glue gun (adults only)','Measuring scale','Scissors',
  "PARI's Mystery Card (golden envelope)",
];

const s = (styles) => styles;

export default function App() {
  const [page, setPage]           = useState('home');
  const [book, setBook]           = useState(BOOKS[0]);
  const [sp, setSp]               = useState(0);
  const [liked, setLiked]         = useState(new Set());
  const [modal, setModal]         = useState(false);
  const [upload, setUpload]       = useState(false);
  const [notify, setNotify]       = useState({});
  const [notifyVal, setNotifyVal] = useState({});
  const [done, setDone]           = useState({});

  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'Nunito', sans-serif; background: #FAFAF8; }
      input, button { font-family: 'Nunito', sans-serif; }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: #FAFAF8; }
      ::-webkit-scrollbar-thumb { background: #E5E7EB; border-radius: 2px; }
      @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
      .fadeUp { animation: fadeUp .4s ease-out forwards; }
    `;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  const go = (p, b = null) => {
    if (b) { setBook(b); setSp(0); }
    setPage(p);
    window.scrollTo(0, 0);
  };

  // Shared styles
  const card = { background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, padding: '20px' };
  const badge = (color, bg) => ({ display:'inline-block', fontSize:11, fontWeight:800, letterSpacing:'.05em', textTransform:'uppercase', background:bg, color, borderRadius:20, padding:'3px 10px' });
  const btn = (bg, color, border='none') => ({ background:bg, color, border, borderRadius:24, padding:'11px 24px', fontSize:14, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" });

  // ── NAV ──────────────────────────────────────────────────────
  const Nav = () => (
    <nav style={{ background:C.white, borderBottom:`1px solid ${C.border}`, padding:'0 32px', display:'flex', alignItems:'center', justifyContent:'space-between', height:60, position:'sticky', top:0, zIndex:100 }}>
      <button onClick={() => go('home')} style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ width:34, height:34, borderRadius:'50%', background:C.purple, display:'flex', alignItems:'center', justifyContent:'center', color:C.white, fontSize:16, fontWeight:900 }}>P</div>
        <span style={{ fontFamily:"'Nunito',sans-serif", fontSize:17, fontWeight:900, color:C.ink }}>PARI <span style={{color:C.purple}}>STEAM</span> WORLD</span>
      </button>
      <div style={{ display:'flex', gap:2, alignItems:'center', flexWrap:'wrap' }}>
        {[{id:'home',l:'Home'},{id:'adventures',l:'Books'},{id:'shop',l:'Shop'},{id:'dashboard',l:'My Learning'},{id:'community',l:'Community'}].map(n => (
          <button key={n.id} onClick={() => go(n.id)} style={{ background:page===n.id?C.purple10:'transparent', color:page===n.id?C.purple:C.muted, border:'none', borderRadius:20, padding:'6px 14px', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>{n.l}</button>
        ))}
        <button onClick={() => setModal(true)} style={{ background:C.purple, color:C.white, border:'none', borderRadius:20, padding:'7px 18px', fontSize:13, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif", marginLeft:4 }}>Sign up free</button>
      </div>
    </nav>
  );

  // ── HOME ──────────────────────────────────────────────────────
  const Home = () => (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 32px' }}>
      {/* Hero */}
      <div className="fadeUp" style={{ textAlign:'center', padding:'64px 0 48px', maxWidth:620, margin:'0 auto' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:C.purple10, color:C.purple, borderRadius:20, padding:'5px 14px', fontSize:12, fontWeight:800, marginBottom:24 }}>
          Books 1 & 2 available now
        </div>
        <h1 style={{ fontFamily:"'Nunito',sans-serif", fontSize:'clamp(36px,6vw,54px)', fontWeight:900, color:C.ink, lineHeight:1.1, marginBottom:16 }}>
          Science becomes<br/>something you <span style={{color:C.purple}}>do</span>
        </h1>
        <p style={{ fontSize:17, color:C.muted, lineHeight:1.75, maxWidth:460, margin:'0 auto 32px' }}>
          Join <strong style={{color:C.purple}}>PARI</strong> and <strong style={{color:C.green}}>SARALA</strong> on science adventures. Solve mysteries. Build real experiments. One story at a time.
        </p>
        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
          <button onClick={() => go('book', BOOKS[0])} style={{ background:C.purple, color:C.white, border:'none', borderRadius:24, padding:'13px 28px', fontSize:15, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Start Book 1 — free</button>
          <button onClick={() => go('shop')} style={{ background:C.white, color:C.ink, border:`1.5px solid ${C.border2}`, borderRadius:24, padding:'12px 28px', fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Visit the shop</button>
        </div>
      </div>

      {/* Characters */}
      <div style={{ marginBottom:12 }}><div style={{ fontSize:11, fontWeight:800, letterSpacing:'.1em', textTransform:'uppercase', color:C.hint, marginBottom:16 }}>The characters</div></div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, marginBottom:32 }}>
        {[
          {name:'PARI',color:C.purple,bg:C.purple10,emoji:'🔬',loc:'Age 10 · San Francisco, California',desc:"Reads science books for fun. Knows every planet and half the craters on Mars. Will explain something three different ways until you get it."},
          {name:'SARALA',color:C.green,bg:C.green10,emoji:'🎨',loc:'Age 10 · Kathmandu, Nepal',desc:"Notices the colour of morning light on the Himalayas. Asks questions so good that PARI has to actually think. Keeps a sketchbook of beautiful confusing things."},
        ].map(ch => (
          <div key={ch.name} style={{ ...card, display:'flex', gap:16, alignItems:'flex-start' }}>
            <div style={{ width:52, height:52, borderRadius:14, background:ch.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, flexShrink:0 }}>{ch.emoji}</div>
            <div>
              <div style={{ fontSize:18, fontWeight:900, color:ch.color, marginBottom:2 }}>{ch.name}</div>
              <div style={{ fontSize:12, color:C.hint, fontWeight:600, marginBottom:8 }}>{ch.loc}</div>
              <div style={{ fontSize:13, color:C.muted, lineHeight:1.65 }}>{ch.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div style={{ marginBottom:12 }}><div style={{ fontSize:11, fontWeight:800, letterSpacing:'.1em', textTransform:'uppercase', color:C.hint, marginBottom:16 }}>How it works</div></div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:32 }}>
        {[
          {n:1,title:'Read',desc:'PARI and SARALA face a mystery. The only way forward is a real experiment.'},
          {n:2,title:'Experiment',desc:'Open your DIY kit. Follow the guide. Do real science at home.'},
          {n:3,title:'Discover',desc:'Figure out the answer. Log what you learned on the PARI platform.'},
          {n:4,title:'Share',desc:'Upload your creation. Join Star-Makers from Kathmandu to California.'},
        ].map((st,i) => (
          <div key={i} style={{ ...card, position:'relative' }}>
            <div style={{ width:28, height:28, borderRadius:'50%', background:C.purple10, color:C.purple, fontSize:12, fontWeight:900, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:12 }}>{st.n}</div>
            <div style={{ fontSize:15, fontWeight:800, color:C.ink, marginBottom:6 }}>{st.title}</div>
            <div style={{ fontSize:12, color:C.hint, lineHeight:1.6 }}>{st.desc}</div>
            {i < 3 && <div style={{ position:'absolute', right:-8, top:'50%', transform:'translateY(-50%)', width:16, height:16, borderRadius:'50%', background:C.border, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, color:C.hint, zIndex:1 }}>→</div>}
          </div>
        ))}
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:32 }}>
        {[{n:'1,100+',l:'Students reached'},{n:'10',l:'Science mysteries'},{n:'6 yrs',l:'Proven curriculum'},{n:'23',l:'Countries'}].map((st,i) => (
          <div key={i} style={{ ...card }}>
            <div style={{ fontSize:28, fontWeight:900, color:C.purple }}>{st.n}</div>
            <div style={{ fontSize:12, color:C.hint, marginTop:2, fontWeight:600 }}>{st.l}</div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ ...card, textAlign:'center', padding:48, marginBottom:56, display:'flex', flexDirection:'column', alignItems:'center', gap:16 }}>
        <div style={{ fontSize:48 }}>🪐</div>
        <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:28, fontWeight:900, color:C.ink }}>Ready to solve your first mystery?</h2>
        <p style={{ fontSize:15, color:C.muted, maxWidth:440, lineHeight:1.7 }}>Book 1 is free to start. One rooftop. One moving star. One mystery waiting for you.</p>
        <div style={{ display:'flex', gap:12, flexWrap:'wrap', justifyContent:'center' }}>
          <button onClick={() => go('book', BOOKS[0])} style={{ background:C.purple, color:C.white, border:'none', borderRadius:24, padding:'13px 28px', fontSize:15, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Start the mystery — free</button>
          <button onClick={() => go('shop')} style={{ background:C.white, color:C.ink, border:`1.5px solid ${C.border2}`, borderRadius:24, padding:'12px 28px', fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Shop kits & books</button>
        </div>
      </div>
    </div>
  );

  // ── ADVENTURES ────────────────────────────────────────────────
  const Adventures = () => (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'40px 32px' }}>
      <h1 style={{ fontFamily:"'Nunito',sans-serif", fontSize:40, fontWeight:900, color:C.ink, marginBottom:6 }}>The mystery series</h1>
      <p style={{ fontSize:15, color:C.muted, marginBottom:36 }}>10 science mysteries. 10 DIY experiments. One connected world.</p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:14 }}>
        {BOOKS.map(b => (
          <div key={b.id} onClick={() => b.available && go('book', b)}
            style={{ ...card, cursor:b.available?'pointer':'default', opacity:b.available?1:.6, transition:'transform .15s' }}
            onMouseEnter={e => b.available && (e.currentTarget.style.transform='translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform='none')}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
              <div style={{ fontSize:36 }}>{b.emoji}</div>
              <div style={badge(b.available?b.color:C.hint, b.available?C.purple10:C.border)}>{b.available?'Available':'Coming soon'}</div>
            </div>
            <div style={{ fontSize:11, fontWeight:800, color:C.amber, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:4 }}>Book {b.id}</div>
            <h3 style={{ fontFamily:"'Nunito',sans-serif", fontSize:15, fontWeight:800, color:C.ink, marginBottom:8, lineHeight:1.3 }}>{b.title}</h3>
            <p style={{ fontSize:12, color:C.hint, lineHeight:1.55, marginBottom:14 }}>{b.mystery}</p>
            <div style={{ fontSize:11, color:C.hint, background:C.bg, borderRadius:8, padding:'5px 10px', marginBottom:6 }}>🔬 {b.stem}</div>
            <div style={{ fontSize:11, color:C.hint, background:C.bg, borderRadius:8, padding:'5px 10px' }}>🛠️ {b.kit}</div>
            {b.available && <button onClick={e => { e.stopPropagation(); go('book', b); }} style={{ width:'100%', marginTop:14, background:C.purple10, color:C.purple, border:'none', borderRadius:10, padding:'9px', fontSize:13, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Start adventure →</button>}
          </div>
        ))}
      </div>
    </div>
  );

  // ── BOOK ─────────────────────────────────────────────────────
  const BookPage = () => {
    const b = book || BOOKS[0];
    const curr = STORY[sp];
    return (
      <div style={{ maxWidth:780, margin:'0 auto', padding:'40px 32px' }}>
        <button onClick={() => go('adventures')} style={{ background:C.white, border:`1px solid ${C.border2}`, borderRadius:20, padding:'6px 16px', color:C.muted, fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif", marginBottom:28 }}>← Back to books</button>
        <div style={{ ...card, display:'flex', gap:24, alignItems:'center', flexWrap:'wrap', marginBottom:24, borderColor:C.purple20 }}>
          <div style={{ fontSize:64 }}>{b.emoji}</div>
          <div style={{ flex:1, minWidth:200 }}>
            <div style={{ fontSize:11, fontWeight:800, color:C.purple, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:6 }}>Book {b.id} · Available now</div>
            <h1 style={{ fontFamily:"'Nunito',sans-serif", fontSize:'clamp(20px,4vw,28px)', fontWeight:900, color:C.ink, marginBottom:10, lineHeight:1.2 }}>{b.title}</h1>
            <p style={{ fontSize:13, color:C.muted, lineHeight:1.8 }}>🔍 {b.mystery}<br/>🔬 {b.stem}<br/>🛠️ Kit: {b.kit}</p>
          </div>
        </div>
        <div style={{ ...card, marginBottom:20 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16, flexWrap:'wrap', gap:8 }}>
            <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:19, fontWeight:900, color:C.purple }}>{curr.emoji} {curr.title}</h2>
            <span style={{ fontSize:12, color:C.hint, fontWeight:600 }}>Page {sp+1} of {STORY.length}</span>
          </div>
          <div style={{ background:C.border, borderRadius:4, height:4, marginBottom:24 }}>
            <div style={{ background:C.purple, height:4, borderRadius:4, width:`${((sp+1)/STORY.length)*100}%`, transition:'width .3s' }}/>
          </div>
          <p style={{ fontSize:15, color:C.mid, lineHeight:2, whiteSpace:'pre-line', marginBottom:28 }}>{curr.text}</p>
          <div style={{ display:'flex', gap:12, justifyContent:'space-between', flexWrap:'wrap' }}>
            <button onClick={() => setSp(p => Math.max(0,p-1))} disabled={sp===0} style={{ background:C.white, color:sp===0?C.hint:C.ink, border:`1px solid ${C.border2}`, borderRadius:12, padding:'10px 22px', fontWeight:700, fontSize:14, cursor:sp===0?'default':'pointer', opacity:sp===0?.4:1, fontFamily:"'Nunito',sans-serif" }}>← Previous</button>
            {sp < STORY.length-1
              ? <button onClick={() => setSp(p => p+1)} style={{ background:C.purple, color:C.white, border:'none', borderRadius:12, padding:'10px 26px', fontWeight:800, fontSize:14, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Next page →</button>
              : <button onClick={() => go('shop')} style={{ background:C.amber, color:C.white, border:'none', borderRadius:12, padding:'10px 26px', fontWeight:800, fontSize:14, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Get the kit →</button>
            }
          </div>
        </div>
        <div style={{ background:C.purple10, border:`1px solid ${C.purple20}`, borderRadius:16, padding:28, textAlign:'center', marginBottom:20 }}>
          <div style={{ fontSize:28, marginBottom:10 }}>🌟</div>
          <h3 style={{ fontFamily:"'Nunito',sans-serif", fontSize:18, fontWeight:900, color:C.purple, marginBottom:12 }}>PARI's mystery card</h3>
          <p style={{ fontSize:15, color:C.mid, lineHeight:2, fontStyle:'italic' }}>
            "The Sun does not give planets their glow.<br/>Planets borrow light — and send it below.<br/>Build the system. Light it right.<br/>Solve the mystery of the traveling light."
          </p>
          <p style={{ fontSize:12, color:C.hint, marginTop:10, fontWeight:600 }}>— PARI, San Francisco</p>
        </div>
        <div style={{ textAlign:'center' }}>
          <button onClick={() => go('shop')} style={{ background:C.white, color:C.purple, border:`1.5px solid ${C.purple}`, borderRadius:20, padding:'11px 26px', fontSize:14, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Get the full book + kit →</button>
        </div>
      </div>
    );
  };

  // ── SHOP ─────────────────────────────────────────────────────
  const Shop = () => {
    const submit = (id) => {
      if (notifyVal[id]?.includes('@')) setDone(p => ({...p,[id]:true}));
    };
    const NotifyBox = ({id}) => done[id] ? (
      <div style={{ background:C.green10, borderRadius:10, padding:'9px 14px', fontSize:13, color:C.green, fontWeight:700, textAlign:'center' }}>You're on the list!</div>
    ) : (
      <div style={{ display:'flex', gap:8 }}>
        <input placeholder="your@email.com" value={notifyVal[id]||''} onChange={e => setNotifyVal(p=>({...p,[id]:e.target.value}))} style={{ flex:1, background:C.bg, border:`1px solid ${C.border2}`, borderRadius:10, padding:'8px 12px', color:C.ink, fontSize:13, outline:'none' }}/>
        <button onClick={() => submit(id)} style={{ background:C.purple, color:C.white, border:'none', borderRadius:10, padding:'8px 14px', fontSize:12, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif", whiteSpace:'nowrap' }}>Notify me</button>
      </div>
    );

    const products = [
      {id:'book1',emoji:'📖',avail:true, name:'Digital storybook — Book 1',sub:'Instant PDF download',price:'$18',col:C.purple,tag:'Available now',tagBg:C.purple10,
       desc:"The full Book 1 story in beautiful full-colour PDF. 15 pages, PARI's Mystery Card, complete experiment guide, and the Star-Maker challenge.",
       inc:['15-page full colour PDF','PARI\'s Mystery Card','Complete experiment guide','Star-Maker challenge','Digital badge code','Instant delivery to inbox'],
       cta:'Buy now — $18',ctaFn:()=>window.open('https://paristeamworld.myshopify.com','_blank')},
      {id:'kit1',emoji:'🛠️',avail:false,name:'DIY science kit — Book 1',sub:'Ships to US addresses',price:'$30',col:C.amber,tag:'Coming soon',tagBg:C.amber10,
       desc:'Every material to build a real glowing solar system — clay, paints, LEDs, copper tape, batteries and wires — all in one box.',
       inc:['Air-dry clay (10 colors)','Acrylic paints + plate','LEDs — mixed colors','Copper tape (2 rolls)','AA Batteries (6)','Battery holders + wires','Black poster boards (2)','PARI\'s Mystery Card']},
      {id:'bundle',emoji:'⭐',avail:false,name:'Bundle — book + kit',sub:'Best value · save $3',price:'$45',col:C.purple,tag:'Coming soon',tagBg:C.purple10,
       desc:'The complete Book 1 experience. Digital storybook instantly, physical kit shipped to your door.',
       inc:['Digital storybook — instant','Physical DIY kit — shipped','PARI\'s Mystery Card','Star-Maker badge','Book 2 clue — unlocked','Save $3 vs buying separately']},
      {id:'full',emoji:'🚀',avail:false,name:'Full ecosystem',sub:'Book + Kit + LMS',price:'$55',col:C.green,tag:'Coming soon',tagBg:C.green10,
       desc:'Everything — book, kit, AI learning companion, progress tracking, badges, community, and early access to every new book.',
       inc:['Digital storybook + kit','PARI AI companion','Progress tracking','All 6 Star-Maker badges','Global community access','Early access to new books','Parent dashboard'],
       note:'then $12/month for LMS'},
    ];

    return (
      <div style={{ maxWidth:1100, margin:'0 auto', padding:'40px 32px' }}>
        <h1 style={{ fontFamily:"'Nunito',sans-serif", fontSize:40, fontWeight:900, color:C.ink, marginBottom:6 }}>PARI STEAM Shop</h1>
        <p style={{ fontSize:15, color:C.muted, marginBottom:36 }}>Digital book available now. Kits and bundles coming soon.</p>

        <div style={{ background:C.purple10, border:`1px solid ${C.purple20}`, borderRadius:14, padding:'14px 20px', marginBottom:36, display:'flex', alignItems:'center', gap:14, flexWrap:'wrap' }}>
          <span style={{ fontSize:20 }}>🎉</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:800, color:C.purple, marginBottom:2 }}>Digital launch — available now</div>
            <div style={{ fontSize:13, color:C.muted }}>Book 1 digital storybook is live. Physical kits in production — sign up below to be first to know.</div>
          </div>
          <button onClick={() => go('book', BOOKS[0])} style={{ background:C.purple, color:C.white, border:'none', borderRadius:20, padding:'9px 20px', fontSize:13, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif", flexShrink:0 }}>Read Book 1 free →</button>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:16, marginBottom:48 }}>
          {products.map(p => (
            <div key={p.id} style={{ ...card, borderColor:p.avail?C.purple20:C.border, display:'flex', flexDirection:'column', gap:12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                <div style={{ fontSize:36 }}>{p.emoji}</div>
                <div style={badge(p.col, p.tagBg)}>{p.tag}</div>
              </div>
              <div>
                <div style={{ fontSize:14, fontWeight:900, color:C.ink, marginBottom:2, lineHeight:1.3 }}>{p.name}</div>
                <div style={{ fontSize:11, color:C.hint, fontWeight:600 }}>{p.sub}</div>
              </div>
              <div>
                <span style={{ fontSize:28, fontWeight:900, color:C.ink }}>{p.price}</span>
                {p.note && <div style={{ fontSize:11, color:C.hint, fontWeight:600, marginTop:2 }}>{p.note}</div>}
              </div>
              <p style={{ fontSize:12, color:C.muted, lineHeight:1.65 }}>{p.desc}</p>
              <div>
                <div style={{ fontSize:11, fontWeight:800, color:C.hint, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:8 }}>What's included</div>
                {p.inc.map((item,i) => <div key={i} style={{ fontSize:12, color:C.mid, marginBottom:4 }}>✓ {item}</div>)}
              </div>
              <div style={{ marginTop:'auto' }}>
                {p.avail
                  ? <button onClick={p.ctaFn} style={{ width:'100%', background:C.purple, color:C.white, border:'none', borderRadius:12, padding:12, fontSize:14, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>{p.cta}</button>
                  : <NotifyBox id={p.id}/>
                }
              </div>
            </div>
          ))}
        </div>

        {/* Kit contents */}
        <div style={{ ...card, marginBottom:36 }}>
          <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:22, fontWeight:900, color:C.ink, marginBottom:6 }}>What's inside the Book 1 kit</h2>
          <p style={{ fontSize:13, color:C.muted, marginBottom:20 }}>Every item chosen specifically for this experiment. Nothing is filler.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:10 }}>
            {KIT.map((k,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10, background:C.bg, borderRadius:10, padding:'10px 12px' }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:C.purple, flexShrink:0 }}/>
                <span style={{ fontSize:13, color:C.mid, fontWeight:600 }}>{k}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:22, fontWeight:900, color:C.ink, marginBottom:20 }}>Frequently asked questions</h2>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:36 }}>
          {[
            {q:'What age is this for?',a:'Ages 5 to 14. The storybook is designed for ages 5 to 10. The experiment works for everyone.'},
            {q:'Is the digital book a PDF?',a:'Yes. Instant PDF download to your email after purchase. Print at home or read on any device.'},
            {q:'When will physical kits ship?',a:'We are in production now. Sign up on the kit card above and you will be first to know — estimated Q4 2026.'},
            {q:'Do I need the kit to do the experiment?',a:'No. The storybook includes a full materials list. Most items are available at any craft store.'},
            {q:'What if I have a question mid-experiment?',a:'Email hello@paristeamworld.com — our team responds within 48 hours.'},
            {q:'Is the LMS safe for children?',a:'Yes. Fully COPPA compliant. Parent-governed AI. No ads. No open-ended chat. All content is vetted.'},
          ].map((f,i) => (
            <div key={i} style={{ ...card }}>
              <div style={{ fontSize:13, fontWeight:900, color:C.purple, marginBottom:6 }}>Q: {f.q}</div>
              <div style={{ fontSize:12, color:C.muted, lineHeight:1.7 }}>{f.a}</div>
            </div>
          ))}
        </div>

        <div style={{ background:C.purple10, border:`1px solid ${C.purple20}`, borderRadius:20, padding:40, textAlign:'center' }}>
          <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:26, fontWeight:900, color:C.ink, marginBottom:8 }}>Start the mystery today</h2>
          <p style={{ fontSize:14, color:C.muted, marginBottom:24 }}>The digital storybook is $18 and available right now.</p>
          <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            <button onClick={() => window.open('https://paristeamworld.myshopify.com','_blank')} style={{ background:C.purple, color:C.white, border:'none', borderRadius:20, padding:'12px 28px', fontSize:15, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Buy digital book — $18</button>
            <button onClick={() => go('book', BOOKS[0])} style={{ background:C.white, color:C.ink, border:`1.5px solid ${C.border2}`, borderRadius:20, padding:'11px 28px', fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Read a preview first →</button>
          </div>
        </div>
      </div>
    );
  };

  // ── DASHBOARD ─────────────────────────────────────────────────
  const Dashboard = () => (
    <div style={{ maxWidth:1000, margin:'0 auto', padding:'40px 32px' }}>
      <h1 style={{ fontFamily:"'Nunito',sans-serif", fontSize:40, fontWeight:900, color:C.ink, marginBottom:6 }}>My learning</h1>
      <p style={{ fontSize:14, color:C.muted, marginBottom:36 }}>Your Star-Maker journey so far.</p>
      <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:20, alignItems:'start' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div style={{ ...card, textAlign:'center' }}>
            <div style={{ width:68, height:68, borderRadius:'50%', background:C.purple10, margin:'0 auto 14px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:30 }}>⭐</div>
            <div style={{ fontSize:20, fontWeight:900, color:C.ink, marginBottom:4 }}>Star-Maker</div>
            <div style={{ fontSize:12, color:C.hint, marginBottom:14, fontWeight:600 }}>Wherever you are in the world</div>
            <div style={{ background:C.purple10, borderRadius:10, padding:'7px 14px', fontSize:13, color:C.purple, fontWeight:800 }}>1 book completed</div>
          </div>
          <div style={{ ...card }}>
            <div style={{ fontSize:13, fontWeight:900, color:C.ink, marginBottom:14 }}>My badges</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
              {BADGES.map(b => (
                <div key={b.id} style={{ textAlign:'center', padding:'10px 6px', background:b.earned?C.purple10:C.bg, border:`1px solid ${b.earned?C.purple20:C.border}`, borderRadius:10, opacity:b.earned?1:.5 }}>
                  <div style={{ fontSize:20, marginBottom:3 }}>{b.emoji}</div>
                  <div style={{ fontSize:10, color:b.earned?C.purple:C.hint, fontWeight:800, lineHeight:1.2 }}>{b.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div style={{ ...card }}>
            <div style={{ fontSize:15, fontWeight:900, color:C.ink, marginBottom:18 }}>Book progress</div>
            {BOOKS.slice(0,5).map((b,i) => (
              <div key={b.id} style={{ marginBottom:14 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:13, color:i===0?C.ink:C.muted, fontWeight:i===0?700:400 }}>{b.emoji} {b.title}</span>
                  <span style={{ fontSize:12, color:i===0?C.purple:i===1?C.amber:C.hint, fontWeight:700 }}>{i===0?'Complete':i===1?'Available':'Locked'}</span>
                </div>
                <div style={{ background:C.border, borderRadius:4, height:6 }}>
                  <div style={{ background:i===0?C.purple:C.border, height:6, borderRadius:4, width:i===0?'100%':'0%' }}/>
                </div>
              </div>
            ))}
          </div>
          <div style={{ ...card }}>
            <div style={{ fontSize:15, fontWeight:900, color:C.ink, marginBottom:16 }}>Star-Maker challenges</div>
            {[
              {title:'Name your solar system',desc:'Give your creation a personal name',done:true},
              {title:'Three-night sky challenge',desc:'Find a non-twinkling planet on 3 nights',done:false},
              {title:'Upload your creation',desc:'Share your solar system with the world',done:false},
              {title:'Teach the mystery',desc:'Explain why Mars glows steady to someone else',done:false},
            ].map((ch,i) => (
              <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start', padding:'11px 0', borderBottom:i<3?`1px solid ${C.border}`:'none' }}>
                <div style={{ width:22, height:22, borderRadius:'50%', background:ch.done?C.purple:C.border, display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, color:ch.done?C.white:C.hint, flexShrink:0, marginTop:1 }}>{ch.done?'✓':''}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:800, color:ch.done?C.purple:C.ink, marginBottom:2 }}>{ch.title}</div>
                  <div style={{ fontSize:12, color:C.hint }}>{ch.desc}</div>
                </div>
                {ch.done && <div style={badge(C.purple, C.purple10)}>Done</div>}
              </div>
            ))}
          </div>
          <div style={{ background:C.purple10, border:`1px solid ${C.purple20}`, borderRadius:16, padding:22, textAlign:'center' }}>
            <div style={{ fontSize:16, fontWeight:900, color:C.ink, marginBottom:6 }}>Share your solar system</div>
            <p style={{ fontSize:13, color:C.muted, marginBottom:16 }}>Upload your creation and earn your Sharer badge + Book 2 mystery clue.</p>
            <button onClick={() => setUpload(true)} style={{ background:C.purple, color:C.white, border:'none', borderRadius:20, padding:'10px 24px', fontSize:13, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Upload my solar system</button>
          </div>
        </div>
      </div>
    </div>
  );

  // ── COMMUNITY ─────────────────────────────────────────────────
  const Community = () => (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'40px 32px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:36, flexWrap:'wrap', gap:16 }}>
        <div>
          <h1 style={{ fontFamily:"'Nunito',sans-serif", fontSize:40, fontWeight:900, color:C.ink, marginBottom:6 }}>Star-Maker community</h1>
          <p style={{ fontSize:14, color:C.muted }}>From Kathmandu to California — all solving the same mysteries.</p>
        </div>
        <button onClick={() => setUpload(true)} style={{ background:C.purple, color:C.white, border:'none', borderRadius:20, padding:'11px 22px', fontSize:14, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif", flexShrink:0 }}>Upload my creation</button>
      </div>
      <div style={{ display:'flex', gap:12, marginBottom:28, flexWrap:'wrap' }}>
        {[{n:'247',l:'Star-Makers worldwide'},{n:'23',l:'Countries'},{n:'247',l:'Solar systems built'},{n:'Mars',l:'Most painted planet'}].map((s,i) => (
          <div key={i} style={{ ...card, flex:'1 1 140px' }}>
            <div style={{ fontSize:22, fontWeight:900, color:C.purple }}>{s.n}</div>
            <div style={{ fontSize:12, color:C.hint, fontWeight:600, marginTop:2 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:16, marginBottom:36 }}>
        {COMMUNITY.map(post => (
          <div key={post.id} style={{ ...card }}>
            <div style={{ height:140, background:C.bg, borderRadius:10, marginBottom:16, display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
              {[0,1,2,3].map(i => <div key={i} style={{ position:'absolute', width:60+i*30, height:60+i*30, borderRadius:'50%', border:`1px solid ${C.border2}` }}/>)}
              <div style={{ position:'relative', zIndex:1 }}>
                <div style={{ width:28, height:28, borderRadius:'50%', background:C.amber, border:`3px solid ${C.white}`, position:'absolute', top:-8, left:8 }}/>
                <div style={{ width:34, height:34, borderRadius:'50%', background:post.color }}/>
                <div style={{ width:20, height:20, borderRadius:'50%', background:'#2563EB', position:'absolute', bottom:-6, right:2 }}/>
                <div style={{ width:16, height:16, borderRadius:'50%', background:C.green, position:'absolute', top:4, right:-20 }}/>
              </div>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
              <div>
                <div style={{ fontSize:15, fontWeight:800, color:C.ink, marginBottom:2 }}>{post.name}'s solar system</div>
                <div style={{ fontSize:12, color:C.hint, fontWeight:600 }}>{post.location}</div>
              </div>
              <div style={badge(post.color, post.color+'18')}>Star-Maker</div>
            </div>
            <button onClick={() => setLiked(prev => { const n=new Set(prev); n.has(post.id)?n.delete(post.id):n.add(post.id); return n; })}
              style={{ background:liked.has(post.id)?C.purple10:'transparent', border:`1px solid ${liked.has(post.id)?C.purple:C.border2}`, borderRadius:20, padding:'5px 14px', color:liked.has(post.id)?C.purple:C.hint, fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>
              {liked.has(post.id)?'♥':'♡'} {post.stars+(liked.has(post.id)?1:0)}
            </button>
          </div>
        ))}
      </div>
      <div style={{ background:C.purple10, border:`1px solid ${C.purple20}`, borderRadius:20, padding:40, textAlign:'center' }}>
        <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:24, fontWeight:900, color:C.ink, marginBottom:8 }}>Your creation belongs here</h2>
        <p style={{ fontSize:14, color:C.muted, marginBottom:20 }}>Built your solar system? Upload it and join Star-Makers from 23 countries.</p>
        <p style={{ fontSize:13, color:C.hint, marginBottom:20, fontStyle:'italic' }}>"I found a girl in the USA who painted her Mars the exact same shade as mine. We're friends now. Science connected us." — SARALA</p>
        <button onClick={() => setUpload(true)} style={{ background:C.purple, color:C.white, border:'none', borderRadius:20, padding:'12px 26px', fontSize:14, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Upload my solar system</button>
      </div>
    </div>
  );

  // ── MODALS ────────────────────────────────────────────────────
  const overlay = { position:'fixed', inset:0, zIndex:1000, background:'rgba(0,0,0,.5)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 };
  const modalBox = { background:C.white, borderRadius:24, padding:36, maxWidth:420, width:'100%' };

  const SignupModal = () => modal ? (
    <div style={overlay} onClick={() => setModal(false)}>
      <div style={modalBox} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign:'center', marginBottom:24 }}>
          <div style={{ fontSize:40, marginBottom:10 }}>🌟</div>
          <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:24, fontWeight:900, color:C.ink, marginBottom:6 }}>Join PARI STEAM World</h2>
          <p style={{ fontSize:13, color:C.muted }}>Free for all Star-Makers. No credit card needed.</p>
        </div>
        {[{l:"Your name",p:'Star-Maker',t:'text'},{l:'Email',p:'you@email.com',t:'email'},{l:'Password',p:'••••••••',t:'password'},{l:'Country',p:'Nepal / USA / anywhere',t:'text'}].map((f,i) => (
          <div key={i} style={{ marginBottom:12 }}>
            <label style={{ fontSize:12, color:C.muted, display:'block', marginBottom:4, fontWeight:700 }}>{f.l}</label>
            <input type={f.t} placeholder={f.p} style={{ width:'100%', background:C.bg, border:`1px solid ${C.border2}`, borderRadius:10, padding:'10px 14px', color:C.ink, fontSize:14, outline:'none' }}/>
          </div>
        ))}
        <button onClick={() => setModal(false)} style={{ width:'100%', marginTop:8, background:C.purple, color:C.white, border:'none', borderRadius:12, padding:13, fontSize:16, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Start my adventure — free</button>
      </div>
    </div>
  ) : null;

  const UploadModal = () => upload ? (
    <div style={overlay} onClick={() => setUpload(false)}>
      <div style={modalBox} onClick={e => e.stopPropagation()}>
        <div style={{ textAlign:'center', marginBottom:24 }}>
          <div style={{ fontSize:40, marginBottom:10 }}>📸</div>
          <h2 style={{ fontFamily:"'Nunito',sans-serif", fontSize:22, fontWeight:900, color:C.ink, marginBottom:6 }}>Share your creation</h2>
          <p style={{ fontSize:13, color:C.muted, lineHeight:1.6 }}>Turn off the lights before your photo — it looks 10× more spectacular in the dark.</p>
        </div>
        <div style={{ background:C.bg, border:`2px dashed ${C.border2}`, borderRadius:14, padding:32, marginBottom:18, textAlign:'center', cursor:'pointer' }}>
          <div style={{ fontSize:32, marginBottom:6 }}>📁</div>
          <p style={{ fontSize:13, color:C.hint }}>Tap to upload photo or video</p>
        </div>
        {[{l:'Your first name',p:'Star-Maker'},{l:'City and country',p:'Kathmandu, Nepal'}].map((f,i) => (
          <div key={i} style={{ marginBottom:12 }}>
            <label style={{ fontSize:12, color:C.muted, display:'block', marginBottom:4, fontWeight:700 }}>{f.l}</label>
            <input placeholder={f.p} style={{ width:'100%', background:C.bg, border:`1px solid ${C.border2}`, borderRadius:10, padding:'10px 14px', color:C.ink, fontSize:14, outline:'none' }}/>
          </div>
        ))}
        <button onClick={() => setUpload(false)} style={{ width:'100%', marginTop:8, background:C.purple, color:C.white, border:'none', borderRadius:12, padding:13, fontSize:15, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>Upload & earn my badge</button>
        <div style={{ display:'flex', gap:8, justifyContent:'center', marginTop:14, flexWrap:'wrap' }}>
          {['Star-Maker badge','Global map pin','Book 2 clue unlocked'].map(r => (
            <div key={r} style={badge(C.purple, C.purple10)}>{r}</div>
          ))}
        </div>
      </div>
    </div>
  ) : null;

  // ── FOOTER ────────────────────────────────────────────────────
  const Footer = () => (
    <footer style={{ background:C.white, borderTop:`1px solid ${C.border}`, padding:'28px 40px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16, marginTop:40 }}>
      <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:15, fontWeight:900, color:C.ink }}>PARI <span style={{color:C.purple}}>STEAM</span> WORLD</div>
      <div style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
        {['Books','Shop','Community','hello@paristeamworld.com'].map(l => (
          <span key={l} style={{ fontSize:12, color:C.hint, fontWeight:700, cursor:'pointer' }}>{l}</span>
        ))}
      </div>
      <span style={{ fontSize:12, color:C.hint, fontWeight:600 }}>© 2026 Binita Shrestha</span>
    </footer>
  );

  // ── RENDER ────────────────────────────────────────────────────
  return (
    <div style={{ minHeight:'100vh', background:C.bg, fontFamily:"'Nunito',sans-serif", color:C.ink }}>
      <Nav/>
      <main>
        {page==='home'        && <Home/>}
        {page==='adventures'  && <Adventures/>}
        {page==='book'        && <BookPage/>}
        {page==='shop'        && <Shop/>}
        {page==='dashboard'   && <Dashboard/>}
        {page==='community'   && <Community/>}
      </main>
      <Footer/>
      <SignupModal/>
      <UploadModal/>
    </div>
  );
}
