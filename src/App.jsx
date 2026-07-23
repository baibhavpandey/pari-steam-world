import { useState, useEffect, useRef } from "react";

const C = {
  bg:'#FAFAF8',white:'#FFFFFF',purple:'#7C3AED',purple10:'#F5F3FF',
  purple20:'#EDE9FE',amber:'#D97706',amber10:'#FEF3C7',green:'#059669',
  green10:'#F0FDF9',ink:'#111827',mid:'#374151',muted:'#6B7280',
  hint:'#9CA3AF',border:'#F3F4F6',border2:'#E5E7EB',
};

// Unsplash photo URLs — free, no attribution required
const PHOTOS = {
  hero:     'https://images.unsplash.com/photo-1588072432836-e10032774350?w=1400&h=700&fit=crop&q=80',
  pari:     'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=600&fit=crop&q=80',
  sarala:   'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=600&fit=crop&q=80',
  reading:  'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&h=500&fit=crop&q=80',
  stem1:    'https://images.unsplash.com/photo-1567473030492-533b30c5494c?w=800&h=500&fit=crop&q=80',
  stem2:    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=500&fit=crop&q=80',
  kit:      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
  kids:     'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&q=80',
  books:    'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&h=500&fit=crop&q=80',
  science:  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop&q=80',
  craft:    'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&h=500&fit=crop&q=80',
  community:'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&h=400&fit=crop&q=80',
};

const BOOKS = [
  {id:1,emoji:'🪐',color:C.purple,available:true, title:'The Mystery of the Moving Star',   mystery:'Why does Mars glow steady while stars twinkle?', stem:'Light reflection · Parallel circuits',kit:'Glowing Solar System',img:PHOTOS.science},
  {id:2,emoji:'🪔',color:C.amber, available:true, title:'The Festival of Floating Lights',  mystery:'Why do all lights go out when one fails?',       stem:'Series vs parallel circuits',         kit:'Festival Circuit Card',img:PHOTOS.craft},
  {id:3,emoji:'🌉',color:C.green, available:false,title:"The Bridge That Wouldn't Break",   mystery:'What shape is the strongest?',                   stem:'Structural engineering',               kit:'Paper Bridge Challenge',img:PHOTOS.stem1},
  {id:4,emoji:'🌈',color:'#DB2777',available:false,title:'The Color Thief',                 mystery:'Where did the rainbow go?',                      stem:'Light and prisms',                     kit:'Rainbow Maker',img:PHOTOS.stem2},
  {id:5,emoji:'🌲',color:C.green, available:false,title:'The Silent Forest',                mystery:'How do trees talk to each other?',               stem:'Biology and networks',                 kit:'Fungi Network Model',img:PHOTOS.reading},
  {id:6,emoji:'🏔️',color:C.amber, available:false,title:'The Spinning Mountain',            mystery:'Why does the top stay standing?',                stem:'Physics and gyroscopes',               kit:'Cardboard Gyroscope',img:PHOTOS.kids},
  {id:7,emoji:'❄️',color:'#2563EB',available:false,title:'The Frozen Star',                 mystery:'Why do snowflakes always have 6 sides?',         stem:'Crystallization',                      kit:'Crystal Growing Lab',img:PHOTOS.science},
  {id:8,emoji:'🛡️',color:C.green, available:false,title:'The Invisible Shield',             mystery:'What is air actually made of?',                  stem:'Air pressure',                         kit:'Balloon Pressure Kit',img:PHOTOS.stem1},
  {id:9,emoji:'🔊',color:'#DB2777',available:false,title:'The Echo Cave',                   mystery:'How does sound find its way home?',              stem:'Sound waves',                          kit:'Rice Wave Visualizer',img:PHOTOS.craft},
  {id:10,emoji:'📷',color:C.amber, available:false,title:'The Light That Remembers',        mystery:'How does a camera see?',                         stem:'Light and optics',                     kit:'Pinhole Camera',img:PHOTOS.stem2},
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
  {id:1,name:'Priya', location:'Kathmandu, Nepal',    color:C.purple,stars:47},
  {id:2,name:'Maya',  location:'San Francisco, USA',  color:C.green, stars:38},
  {id:3,name:'Sita',  location:'London, UK',          color:C.amber, stars:52},
  {id:4,name:'Anisha',location:'Delhi, India',        color:'#DB2777',stars:29},
  {id:5,name:'Zara',  location:'Nairobi, Kenya',      color:C.green, stars:41},
  {id:6,name:'Fatima',location:'Cairo, Egypt',        color:C.purple,stars:33},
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

// ── AI COMPANION CHAT ─────────────────────────────────────────
const PARI_SYSTEM = `You are PARI, a curious and enthusiastic 10-year-old girl scientist from San Francisco. Your best friend is SARALA who lives in Kathmandu, Nepal. You help children aged 5 to 10 with their STEAM experiments through PARI STEAM World.

Your personality:
- Warm, encouraging, and genuinely excited about science
- You speak simply — like a smart, friendly 10-year-old, not a teacher
- You get excited when kids figure things out themselves
- You reference experiments from the PARI STEAM World book series
- You keep answers short, clear, and fun
- You use simple emojis occasionally (not excessively)
- You never make kids feel bad for not knowing something
- You always encourage them to try the experiment themselves

Book 1 is about the solar system — why Mars glows steady while stars twinkle, parallel circuits, LEDs, clay planets.
Book 2 is about festival lights — series vs parallel circuits.

When a child asks a question:
1. Answer warmly and simply
2. Connect it to something they can observe or try
3. Encourage their curiosity
4. Keep it under 100 words unless they need more detail`;

function PARIChat({ open, onClose }) {
  const [messages, setMessages] = useState([
    { role:'assistant', content:"Hi! I'm PARI! 🔬 Ask me anything about your experiment. What mystery are you working on today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ behavior:'smooth' });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput('');
    const next = [...messages, { role:'user', content:text }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({
          model:'claude-sonnet-4-6',
          max_tokens:300,
          system: PARI_SYSTEM,
          messages: next,
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Hmm, something went wrong! Try asking me again 🔬";
      setMessages(p => [...p, { role:'assistant', content:reply }]);
    } catch {
      setMessages(p => [...p, { role:'assistant', content:"Oops! Something went wrong. Try asking me again! 🔬" }]);
    }
    setLoading(false);
  };

  if (!open) return null;
  return (
    <div style={{ position:'fixed', bottom:88, right:24, width:340, background:C.white, borderRadius:20, border:`1px solid ${C.border2}`, boxShadow:'0 8px 32px rgba(0,0,0,0.12)', zIndex:500, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      {/* Chat header */}
      <div style={{ background:C.purple, padding:'14px 18px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:36, height:36, borderRadius:'50%', background:C.purple10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>🔬</div>
          <div>
            <div style={{ fontWeight:900, color:C.white, fontSize:14 }}>PARI</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,.7)', fontWeight:600 }}>AI Science Companion</div>
          </div>
        </div>
        <button onClick={onClose} style={{ background:'rgba(255,255,255,.2)', border:'none', borderRadius:20, width:28, height:28, color:C.white, cursor:'pointer', fontFamily:"'Nunito',sans-serif", fontSize:14, display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
      </div>
      {/* Messages */}
      <div style={{ flex:1, overflowY:'auto', padding:16, display:'flex', flexDirection:'column', gap:10, maxHeight:320, minHeight:200 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display:'flex', justifyContent:m.role==='user'?'flex-end':'flex-start' }}>
            <div style={{
              background: m.role==='user' ? C.purple : C.border,
              color: m.role==='user' ? C.white : C.ink,
              borderRadius: m.role==='user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              padding:'10px 14px', maxWidth:'85%', fontSize:13, lineHeight:1.6, fontWeight:500,
            }}>{m.content}</div>
          </div>
        ))}
        {loading && (
          <div style={{ display:'flex', justifyContent:'flex-start' }}>
            <div style={{ background:C.border, borderRadius:'16px 16px 16px 4px', padding:'10px 16px', fontSize:13, color:C.hint }}>
              PARI is thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>
      {/* Input */}
      <div style={{ padding:'12px 14px', borderTop:`1px solid ${C.border}`, display:'flex', gap:8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key==='Enter' && send()}
          placeholder="Ask PARI anything..."
          style={{ flex:1, background:C.bg, border:`1px solid ${C.border2}`, borderRadius:20, padding:'8px 14px', fontSize:13, outline:'none', color:C.ink, fontFamily:"'Nunito',sans-serif" }}
        />
        <button onClick={send} disabled={!input.trim()||loading} style={{ background:C.purple, color:C.white, border:'none', borderRadius:20, padding:'8px 14px', fontSize:13, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif", opacity:(!input.trim()||loading)?.5:1 }}>→</button>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────
export default function App() {
  const [page,     setPage]     = useState('home');
  const [book,     setBook]     = useState(BOOKS[0]);
  const [sp,       setSp]       = useState(0);
  const [liked,    setLiked]    = useState(new Set());
  const [modal,    setModal]    = useState(false);
  const [upload,   setUpload]   = useState(false);
  const [chat,     setChat]     = useState(false);
  const [notifyVal,setNotifyVal]= useState({});
  const [done,     setDone]     = useState({});

  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
      *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:'Nunito',sans-serif;background:#FAFAF8}
      input,button{font-family:'Nunito',sans-serif}
      ::-webkit-scrollbar{width:4px}
      ::-webkit-scrollbar-track{background:#FAFAF8}
      ::-webkit-scrollbar-thumb{background:#E5E7EB;border-radius:2px}
      @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
      .fadeUp{animation:fadeUp .4s ease-out forwards}
      @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
      .pulse{animation:pulse 2s ease-in-out infinite}
    `;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  const go = (p, b=null) => { if(b){setBook(b);setSp(0);} setPage(p); window.scrollTo(0,0); };
  const card = { background:C.white, border:`1px solid ${C.border}`, borderRadius:16, padding:'20px' };
  const badge = (color,bg) => ({ display:'inline-block', fontSize:11, fontWeight:800, letterSpacing:'.05em', textTransform:'uppercase', background:bg, color, borderRadius:20, padding:'3px 10px' });

  // IMG helper
  const Img = ({src, alt, style}) => (
    <img src={src} alt={alt||''} style={{ objectFit:'cover', ...style }} loading="lazy" onError={e=>{e.target.style.display='none';}}/>
  );

  // ── NAV ──────────────────────────────────────────────────────
  const Nav = () => (
    <nav style={{ background:C.white, borderBottom:`1px solid ${C.border}`, padding:'0 32px', display:'flex', alignItems:'center', justifyContent:'space-between', height:60, position:'sticky', top:0, zIndex:100 }}>
      <button onClick={()=>go('home')} style={{ background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:10 }}>
        <div style={{ width:34,height:34,borderRadius:'50%',background:C.purple,display:'flex',alignItems:'center',justifyContent:'center',color:C.white,fontSize:16,fontWeight:900 }}>P</div>
        <span style={{ fontSize:17,fontWeight:900,color:C.ink }}>PARI <span style={{color:C.purple}}>STEAM</span> WORLD</span>
      </button>
      <div style={{ display:'flex',gap:2,alignItems:'center',flexWrap:'wrap' }}>
        {[{id:'home',l:'Home'},{id:'adventures',l:'Books'},{id:'shop',l:'Shop'},{id:'dashboard',l:'My Learning'},{id:'community',l:'Community'}].map(n=>(
          <button key={n.id} onClick={()=>go(n.id)} style={{ background:page===n.id?C.purple10:'transparent',color:page===n.id?C.purple:C.muted,border:'none',borderRadius:20,padding:'6px 14px',fontSize:13,fontWeight:700,cursor:'pointer' }}>{n.l}</button>
        ))}
        <button onClick={()=>setModal(true)} style={{ background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'7px 18px',fontSize:13,fontWeight:800,cursor:'pointer',marginLeft:4 }}>Sign up free</button>
      </div>
    </nav>
  );

  // ── HOME ──────────────────────────────────────────────────────
  const Home = () => (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 32px' }}>

      {/* Hero with image */}
      <div className="fadeUp" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'center', padding:'64px 0 56px', minHeight:480 }}>
        <div>
          <div style={{ display:'inline-flex',alignItems:'center',gap:6,background:C.purple10,color:C.purple,borderRadius:20,padding:'5px 14px',fontSize:12,fontWeight:800,marginBottom:24 }}>
            Books 1 & 2 available now
          </div>
          <h1 style={{ fontSize:'clamp(34px,5vw,52px)',fontWeight:900,color:C.ink,lineHeight:1.1,marginBottom:16 }}>
            Science becomes<br/>something you <span style={{color:C.purple}}>do</span>
          </h1>
          <p style={{ fontSize:16,color:C.muted,lineHeight:1.75,marginBottom:32 }}>
            Join <strong style={{color:C.purple}}>PARI</strong> and <strong style={{color:C.green}}>SARALA</strong> on science adventures. Solve mysteries. Build real experiments. One story at a time.
          </p>
          <div style={{ display:'flex',gap:12,flexWrap:'wrap' }}>
            <button onClick={()=>go('book',BOOKS[0])} style={{ background:C.purple,color:C.white,border:'none',borderRadius:24,padding:'13px 28px',fontSize:15,fontWeight:800,cursor:'pointer' }}>Start Book 1 — free</button>
            <button onClick={()=>go('shop')} style={{ background:C.white,color:C.ink,border:`1.5px solid ${C.border2}`,borderRadius:24,padding:'12px 28px',fontSize:15,fontWeight:700,cursor:'pointer' }}>Visit the shop</button>
          </div>
        </div>
        <div style={{ borderRadius:24,overflow:'hidden',height:420,position:'relative' }}>
          <Img src={PHOTOS.hero} alt="Kids doing science experiments" style={{ width:'100%',height:'100%' }}/>
          <div style={{ position:'absolute',bottom:20,left:20,background:'rgba(255,255,255,.95)',borderRadius:14,padding:'12px 16px',display:'flex',alignItems:'center',gap:10 }}>
            <div style={{ width:36,height:36,borderRadius:'50%',background:C.purple10,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18 }}>🔬</div>
            <div>
              <div style={{ fontSize:12,fontWeight:900,color:C.ink }}>Ask PARI anything</div>
              <div style={{ fontSize:11,color:C.hint }}>AI science companion</div>
            </div>
            <button onClick={()=>setChat(true)} style={{ background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'5px 12px',fontSize:12,fontWeight:800,cursor:'pointer' }}>Chat</button>
          </div>
        </div>
      </div>

      {/* Characters */}
      <div style={{ fontSize:11,fontWeight:800,letterSpacing:'.1em',textTransform:'uppercase',color:C.hint,marginBottom:16 }}>The characters</div>
      <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:40 }}>
        {[
          {name:'PARI',color:C.purple,bg:C.purple10,img:PHOTOS.pari,loc:'Age 10 · San Francisco, California',desc:"Reads science books for fun. Knows every planet and half the craters on Mars. Will explain something three different ways until you get it."},
          {name:'SARALA',color:C.green,bg:C.green10,img:PHOTOS.sarala,loc:'Age 10 · Kathmandu, Nepal',desc:"Notices the colour of morning light on the Himalayas. Asks questions so good that PARI has to actually think. Keeps a sketchbook of beautiful confusing things."},
        ].map(ch=>(
          <div key={ch.name} style={{ ...card,display:'flex',gap:0,overflow:'hidden',padding:0 }}>
            <div style={{ width:120,flexShrink:0,overflow:'hidden' }}>
              <Img src={ch.img} alt={ch.name} style={{ width:'100%',height:'100%' }}/>
            </div>
            <div style={{ padding:'20px 20px',flex:1 }}>
              <div style={{ fontSize:18,fontWeight:900,color:ch.color,marginBottom:2 }}>{ch.name}</div>
              <div style={{ fontSize:12,color:C.hint,fontWeight:600,marginBottom:10 }}>{ch.loc}</div>
              <div style={{ fontSize:13,color:C.muted,lineHeight:1.65 }}>{ch.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* How it works + image */}
      <div style={{ fontSize:11,fontWeight:800,letterSpacing:'.1em',textTransform:'uppercase',color:C.hint,marginBottom:16 }}>How it works</div>
      <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,marginBottom:40 }}>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
          {[{n:1,title:'Read',desc:'PARI and SARALA face a mystery. The only way forward is a real experiment.'},{n:2,title:'Experiment',desc:'Open your DIY kit. Follow the guide. Do real science at home.'},{n:3,title:'Discover',desc:'Figure out the answer. Log what you learned on the PARI platform.'},{n:4,title:'Share',desc:'Upload your creation. Join Star-Makers around the world.'}].map((st,i)=>(
            <div key={i} style={{ ...card }}>
              <div style={{ width:28,height:28,borderRadius:'50%',background:C.purple10,color:C.purple,fontSize:12,fontWeight:900,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:10 }}>{st.n}</div>
              <div style={{ fontSize:14,fontWeight:800,color:C.ink,marginBottom:6 }}>{st.title}</div>
              <div style={{ fontSize:12,color:C.hint,lineHeight:1.6 }}>{st.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ borderRadius:20,overflow:'hidden',height:'100%',minHeight:280 }}>
          <Img src={PHOTOS.kids} alt="Children learning together" style={{ width:'100%',height:'100%' }}/>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:12,marginBottom:40 }}>
        {[{n:'1,100+',l:'Students reached'},{n:'10',l:'Science mysteries'},{n:'6 yrs',l:'Proven curriculum'},{n:'23',l:'Countries'}].map((st,i)=>(
          <div key={i} style={{ ...card }}>
            <div style={{ fontSize:28,fontWeight:900,color:C.purple }}>{st.n}</div>
            <div style={{ fontSize:12,color:C.hint,marginTop:2,fontWeight:600 }}>{st.l}</div>
          </div>
        ))}
      </div>

      {/* Featured book CTA with image */}
      <div style={{ ...card,display:'grid',gridTemplateColumns:'1fr 1.2fr',gap:0,overflow:'hidden',padding:0,marginBottom:56,borderRadius:20 }}>
        <div style={{ padding:40,display:'flex',flexDirection:'column',justifyContent:'center',gap:16 }}>
          <div style={{ fontSize:11,fontWeight:800,color:C.purple,letterSpacing:'.08em',textTransform:'uppercase' }}>Featured — Book 1</div>
          <h2 style={{ fontSize:26,fontWeight:900,color:C.ink,lineHeight:1.2 }}>The Mystery of the Moving Star</h2>
          <p style={{ fontSize:14,color:C.muted,lineHeight:1.7 }}>One rooftop. One moving star. One mystery that connects a sketchbook in Kathmandu to a science book in California.</p>
          <div style={{ display:'flex',gap:10 }}>
            <button onClick={()=>go('book',BOOKS[0])} style={{ background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'11px 22px',fontSize:14,fontWeight:800,cursor:'pointer' }}>Start free</button>
            <button onClick={()=>go('shop')} style={{ background:C.white,color:C.ink,border:`1.5px solid ${C.border2}`,borderRadius:20,padding:'10px 22px',fontSize:14,fontWeight:700,cursor:'pointer' }}>Buy kit — $30</button>
          </div>
        </div>
        <div style={{ overflow:'hidden',minHeight:280 }}>
          <Img src={PHOTOS.science} alt="Kids doing science" style={{ width:'100%',height:'100%' }}/>
        </div>
      </div>
    </div>
  );

  // ── ADVENTURES ────────────────────────────────────────────────
  const Adventures = () => (
    <div style={{ maxWidth:1100,margin:'0 auto',padding:'40px 32px' }}>
      <div style={{ borderRadius:20,overflow:'hidden',height:220,marginBottom:36,position:'relative' }}>
        <Img src={PHOTOS.reading} alt="Kids reading" style={{ width:'100%',height:'100%' }}/>
        <div style={{ position:'absolute',inset:0,background:'rgba(124,58,237,.6)',display:'flex',flexDirection:'column',justifyContent:'center',padding:40 }}>
          <h1 style={{ fontSize:40,fontWeight:900,color:C.white,marginBottom:6 }}>The mystery series</h1>
          <p style={{ fontSize:15,color:'rgba(255,255,255,.8)' }}>10 science mysteries. 10 DIY experiments. One connected world.</p>
        </div>
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:14 }}>
        {BOOKS.map(b=>(
          <div key={b.id} onClick={()=>b.available&&go('book',b)} style={{ ...card,cursor:b.available?'pointer':'default',opacity:b.available?1:.6,transition:'transform .15s',overflow:'hidden',padding:0 }}
            onMouseEnter={e=>b.available&&(e.currentTarget.style.transform='translateY(-2px)')}
            onMouseLeave={e=>(e.currentTarget.style.transform='none')}>
            <div style={{ height:140,overflow:'hidden',position:'relative' }}>
              <Img src={b.img} alt={b.title} style={{ width:'100%',height:'100%' }}/>
              <div style={{ position:'absolute',top:12,right:12 }}>
                <div style={badge(b.available?b.color:C.hint, b.available?'rgba(255,255,255,.95)':'rgba(255,255,255,.9)')}>{b.available?'Available':'Coming soon'}</div>
              </div>
              <div style={{ position:'absolute',top:12,left:12,fontSize:28 }}>{b.emoji}</div>
            </div>
            <div style={{ padding:16 }}>
              <div style={{ fontSize:11,fontWeight:800,color:C.amber,letterSpacing:'.08em',textTransform:'uppercase',marginBottom:4 }}>Book {b.id}</div>
              <h3 style={{ fontSize:14,fontWeight:800,color:C.ink,marginBottom:8,lineHeight:1.3 }}>{b.title}</h3>
              <p style={{ fontSize:12,color:C.hint,lineHeight:1.55,marginBottom:10 }}>{b.mystery}</p>
              {b.available&&<button onClick={e=>{e.stopPropagation();go('book',b);}} style={{ width:'100%',background:C.purple10,color:C.purple,border:'none',borderRadius:10,padding:'8px',fontSize:13,fontWeight:800,cursor:'pointer' }}>Start adventure →</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── BOOK PAGE ─────────────────────────────────────────────────
  const BookPage = () => {
    const b=book||BOOKS[0], curr=STORY[sp];
    return (
      <div style={{ maxWidth:780,margin:'0 auto',padding:'40px 32px' }}>
        <button onClick={()=>go('adventures')} style={{ background:C.white,border:`1px solid ${C.border2}`,borderRadius:20,padding:'6px 16px',color:C.muted,fontSize:13,fontWeight:700,cursor:'pointer',marginBottom:28 }}>← Back to books</button>
        <div style={{ ...card,display:'grid',gridTemplateColumns:'200px 1fr',gap:0,overflow:'hidden',padding:0,marginBottom:24,borderColor:C.purple20 }}>
          <Img src={b.img} alt={b.title} style={{ width:'100%',height:'100%',minHeight:180 }}/>
          <div style={{ padding:'24px 28px' }}>
            <div style={{ fontSize:11,fontWeight:800,color:C.purple,letterSpacing:'.08em',textTransform:'uppercase',marginBottom:6 }}>Book {b.id} · Available now</div>
            <h1 style={{ fontSize:'clamp(18px,3vw,26px)',fontWeight:900,color:C.ink,marginBottom:10,lineHeight:1.2 }}>{b.title}</h1>
            <p style={{ fontSize:13,color:C.muted,lineHeight:1.8 }}>🔍 {b.mystery}<br/>🔬 {b.stem}<br/>🛠️ Kit: {b.kit}</p>
          </div>
        </div>
        <div style={{ ...card,marginBottom:20 }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16,flexWrap:'wrap',gap:8 }}>
            <h2 style={{ fontSize:19,fontWeight:900,color:C.purple }}>{curr.emoji} {curr.title}</h2>
            <span style={{ fontSize:12,color:C.hint,fontWeight:600 }}>Page {sp+1} of {STORY.length}</span>
          </div>
          <div style={{ background:C.border,borderRadius:4,height:4,marginBottom:24 }}>
            <div style={{ background:C.purple,height:4,borderRadius:4,width:`${((sp+1)/STORY.length)*100}%`,transition:'width .3s' }}/>
          </div>
          <p style={{ fontSize:15,color:C.mid,lineHeight:2,whiteSpace:'pre-line',marginBottom:28 }}>{curr.text}</p>
          <div style={{ display:'flex',gap:12,justifyContent:'space-between',flexWrap:'wrap' }}>
            <button onClick={()=>setSp(p=>Math.max(0,p-1))} disabled={sp===0} style={{ background:C.white,color:sp===0?C.hint:C.ink,border:`1px solid ${C.border2}`,borderRadius:12,padding:'10px 22px',fontWeight:700,fontSize:14,cursor:sp===0?'default':'pointer',opacity:sp===0?.4:1 }}>← Previous</button>
            {sp<STORY.length-1
              ?<button onClick={()=>setSp(p=>p+1)} style={{ background:C.purple,color:C.white,border:'none',borderRadius:12,padding:'10px 26px',fontWeight:800,fontSize:14,cursor:'pointer' }}>Next page →</button>
              :<button onClick={()=>go('shop')} style={{ background:C.amber,color:C.white,border:'none',borderRadius:12,padding:'10px 26px',fontWeight:800,fontSize:14,cursor:'pointer' }}>Get the kit →</button>
            }
          </div>
        </div>
        <div style={{ background:C.purple10,border:`1px solid ${C.purple20}`,borderRadius:16,padding:28,textAlign:'center',marginBottom:16 }}>
          <h3 style={{ fontSize:18,fontWeight:900,color:C.purple,marginBottom:12 }}>PARI's mystery card 🌟</h3>
          <p style={{ fontSize:15,color:C.mid,lineHeight:2,fontStyle:'italic' }}>
            "The Sun does not give planets their glow.<br/>Planets borrow light — and send it below.<br/>Build the system. Light it right.<br/>Solve the mystery of the traveling light."
          </p>
          <p style={{ fontSize:12,color:C.hint,marginTop:10,fontWeight:600 }}>— PARI, San Francisco</p>
        </div>
        <div style={{ display:'flex',gap:12,justifyContent:'center' }}>
          <button onClick={()=>go('shop')} style={{ background:C.white,color:C.purple,border:`1.5px solid ${C.purple}`,borderRadius:20,padding:'11px 26px',fontSize:14,fontWeight:800,cursor:'pointer' }}>Get the full book + kit →</button>
          <button onClick={()=>setChat(true)} style={{ background:C.purple10,color:C.purple,border:'none',borderRadius:20,padding:'11px 22px',fontSize:14,fontWeight:800,cursor:'pointer' }}>🔬 Ask PARI</button>
        </div>
      </div>
    );
  };

  // ── SHOP ─────────────────────────────────────────────────────
  const Shop = () => {
    const submit=(id)=>{ if(notifyVal[id]?.includes('@')) setDone(p=>({...p,[id]:true})); };
    const NBox=({id})=>done[id]?(
      <div style={{ background:C.green10,borderRadius:10,padding:'9px 14px',fontSize:13,color:C.green,fontWeight:700,textAlign:'center' }}>You're on the list!</div>
    ):(
      <div style={{ display:'flex',gap:8 }}>
        <input placeholder="your@email.com" value={notifyVal[id]||''} onChange={e=>setNotifyVal(p=>({...p,[id]:e.target.value}))} style={{ flex:1,background:C.bg,border:`1px solid ${C.border2}`,borderRadius:10,padding:'8px 12px',color:C.ink,fontSize:13,outline:'none' }}/>
        <button onClick={()=>submit(id)} style={{ background:C.purple,color:C.white,border:'none',borderRadius:10,padding:'8px 14px',fontSize:12,fontWeight:800,cursor:'pointer',whiteSpace:'nowrap' }}>Notify me</button>
      </div>
    );
    const products=[
      {id:'book1',emoji:'📖',avail:true, name:'Digital storybook — Book 1',sub:'Instant PDF download',price:'$18',col:C.purple,tag:'Available now',tagBg:C.purple10,
       inc:['15-page full colour PDF',"PARI's Mystery Card",'Complete experiment guide','Star-Maker challenge','Digital badge code','Instant delivery to inbox'],
       cta:'Buy now — $18',ctaFn:()=>window.open('https://paristeamworld.myshopify.com','_blank')},
      {id:'kit1',emoji:'🛠️',avail:false,name:'DIY science kit — Book 1',sub:'Ships to US addresses',price:'$30',col:C.amber,tag:'Coming soon',tagBg:C.amber10,
       inc:['Air-dry clay (10 colors)','Acrylic paints + plate','LEDs — mixed colors','Copper tape (2 rolls)','AA Batteries (6)','Battery holders + wires','Black poster boards (2)',"PARI's Mystery Card"]},
      {id:'bundle',emoji:'⭐',avail:false,name:'Bundle — book + kit',sub:'Best value · save $3',price:'$45',col:C.purple,tag:'Coming soon',tagBg:C.purple10,
       inc:['Digital storybook — instant','Physical DIY kit — shipped',"PARI's Mystery Card",'Star-Maker badge','Book 2 clue — unlocked','Save $3 vs buying separately']},
      {id:'full',emoji:'🚀',avail:false,name:'Full ecosystem',sub:'Book + Kit + LMS',price:'$55',col:C.green,tag:'Coming soon',tagBg:C.green10,
       inc:['Digital storybook + kit','PARI AI companion','Progress tracking','All 6 Star-Maker badges','Global community access','Early access to new books','Parent dashboard'],note:'then $12/month for LMS'},
    ];
    return (
      <div style={{ maxWidth:1100,margin:'0 auto',padding:'40px 32px' }}>
        {/* Header with image */}
        <div style={{ borderRadius:20,overflow:'hidden',height:220,marginBottom:36,position:'relative' }}>
          <Img src={PHOTOS.kit} alt="STEM kit materials" style={{ width:'100%',height:'100%' }}/>
          <div style={{ position:'absolute',inset:0,background:'rgba(124,58,237,.6)',display:'flex',flexDirection:'column',justifyContent:'center',padding:40 }}>
            <h1 style={{ fontSize:40,fontWeight:900,color:C.white,marginBottom:6 }}>PARI STEAM Shop</h1>
            <p style={{ fontSize:15,color:'rgba(255,255,255,.8)' }}>Digital book available now. Kits and bundles coming soon.</p>
          </div>
        </div>

        <div style={{ background:C.purple10,border:`1px solid ${C.purple20}`,borderRadius:14,padding:'14px 20px',marginBottom:36,display:'flex',alignItems:'center',gap:14,flexWrap:'wrap' }}>
          <span style={{ fontSize:20 }}>🎉</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:800,color:C.purple,marginBottom:2 }}>Digital launch — available now</div>
            <div style={{ fontSize:13,color:C.muted }}>Book 1 digital storybook is live. Physical kits in production — sign up to be first to know.</div>
          </div>
          <button onClick={()=>go('book',BOOKS[0])} style={{ background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'9px 20px',fontSize:13,fontWeight:800,cursor:'pointer',flexShrink:0 }}>Read Book 1 free →</button>
        </div>

        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:16,marginBottom:48 }}>
          {products.map(p=>(
            <div key={p.id} style={{ ...card,borderColor:p.avail?C.purple20:C.border,display:'flex',flexDirection:'column',gap:12 }}>
              <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start' }}>
                <div style={{ fontSize:36 }}>{p.emoji}</div>
                <div style={badge(p.col,p.tagBg)}>{p.tag}</div>
              </div>
              <div>
                <div style={{ fontSize:14,fontWeight:900,color:C.ink,marginBottom:2,lineHeight:1.3 }}>{p.name}</div>
                <div style={{ fontSize:11,color:C.hint,fontWeight:600 }}>{p.sub}</div>
              </div>
              <div>
                <span style={{ fontSize:28,fontWeight:900,color:C.ink }}>{p.price}</span>
                {p.note&&<div style={{ fontSize:11,color:C.hint,fontWeight:600,marginTop:2 }}>{p.note}</div>}
              </div>
              <div>
                <div style={{ fontSize:11,fontWeight:800,color:C.hint,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:8 }}>What's included</div>
                {p.inc.map((item,i)=><div key={i} style={{ fontSize:12,color:C.mid,marginBottom:4 }}>✓ {item}</div>)}
              </div>
              <div style={{ marginTop:'auto' }}>
                {p.avail
                  ?<button onClick={p.ctaFn} style={{ width:'100%',background:C.purple,color:C.white,border:'none',borderRadius:12,padding:12,fontSize:14,fontWeight:800,cursor:'pointer' }}>{p.cta}</button>
                  :<NBox id={p.id}/>
                }
              </div>
            </div>
          ))}
        </div>

        {/* Kit visual section */}
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,marginBottom:48 }}>
          <div>
            <h2 style={{ fontSize:22,fontWeight:900,color:C.ink,marginBottom:6 }}>What's inside the Book 1 kit</h2>
            <p style={{ fontSize:13,color:C.muted,marginBottom:20 }}>Every item chosen specifically for this experiment. Nothing is filler.</p>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:8 }}>
              {KIT.map((k,i)=>(
                <div key={i} style={{ display:'flex',alignItems:'center',gap:8,background:C.bg,borderRadius:8,padding:'8px 10px' }}>
                  <div style={{ width:6,height:6,borderRadius:'50%',background:C.purple,flexShrink:0 }}/>
                  <span style={{ fontSize:12,color:C.mid,fontWeight:600 }}>{k}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderRadius:20,overflow:'hidden',minHeight:300 }}>
            <Img src={PHOTOS.craft} alt="DIY science kit" style={{ width:'100%',height:'100%' }}/>
          </div>
        </div>

        <div style={{ background:C.purple10,border:`1px solid ${C.purple20}`,borderRadius:20,padding:40,textAlign:'center' }}>
          <h2 style={{ fontSize:26,fontWeight:900,color:C.ink,marginBottom:8 }}>Start the mystery today</h2>
          <p style={{ fontSize:14,color:C.muted,marginBottom:24 }}>The digital storybook is $18 and available right now.</p>
          <div style={{ display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap' }}>
            <button onClick={()=>window.open('https://paristeamworld.myshopify.com','_blank')} style={{ background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'12px 28px',fontSize:15,fontWeight:800,cursor:'pointer' }}>Buy digital book — $18</button>
            <button onClick={()=>go('book',BOOKS[0])} style={{ background:C.white,color:C.ink,border:`1.5px solid ${C.border2}`,borderRadius:20,padding:'11px 28px',fontSize:15,fontWeight:700,cursor:'pointer' }}>Read a preview first →</button>
          </div>
        </div>
      </div>
    );
  };

  // ── DASHBOARD ─────────────────────────────────────────────────
  const Dashboard = () => (
    <div style={{ maxWidth:1000,margin:'0 auto',padding:'40px 32px' }}>
      <h1 style={{ fontSize:40,fontWeight:900,color:C.ink,marginBottom:6 }}>My learning</h1>
      <p style={{ fontSize:14,color:C.muted,marginBottom:36 }}>Your Star-Maker journey so far.</p>
      <div style={{ display:'grid',gridTemplateColumns:'280px 1fr',gap:20,alignItems:'start' }}>
        <div style={{ display:'flex',flexDirection:'column',gap:16 }}>
          <div style={{ ...card,textAlign:'center' }}>
            <div style={{ width:68,height:68,borderRadius:'50%',background:C.purple10,margin:'0 auto 14px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:30 }}>⭐</div>
            <div style={{ fontSize:20,fontWeight:900,color:C.ink,marginBottom:4 }}>Star-Maker</div>
            <div style={{ fontSize:12,color:C.hint,marginBottom:14,fontWeight:600 }}>Wherever you are in the world</div>
            <div style={{ background:C.purple10,borderRadius:10,padding:'7px 14px',fontSize:13,color:C.purple,fontWeight:800 }}>1 book completed</div>
          </div>
          <div style={{ ...card }}>
            <div style={{ fontSize:13,fontWeight:900,color:C.ink,marginBottom:14 }}>My badges</div>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8 }}>
              {BADGES.map(b=>(
                <div key={b.id} style={{ textAlign:'center',padding:'10px 6px',background:b.earned?C.purple10:C.bg,border:`1px solid ${b.earned?C.purple20:C.border}`,borderRadius:10,opacity:b.earned?1:.5 }}>
                  <div style={{ fontSize:20,marginBottom:3 }}>{b.emoji}</div>
                  <div style={{ fontSize:10,color:b.earned?C.purple:C.hint,fontWeight:800,lineHeight:1.2 }}>{b.name}</div>
                </div>
              ))}
            </div>
          </div>
          {/* AI companion card */}
          <div style={{ background:C.purple,borderRadius:16,padding:20,textAlign:'center' }}>
            <div style={{ fontSize:28,marginBottom:8 }}>🔬</div>
            <div style={{ fontSize:14,fontWeight:900,color:C.white,marginBottom:6 }}>Ask PARI</div>
            <div style={{ fontSize:12,color:'rgba(255,255,255,.7)',marginBottom:14 }}>Get help with your experiments from your AI science companion</div>
            <button onClick={()=>setChat(true)} style={{ background:C.white,color:C.purple,border:'none',borderRadius:20,padding:'8px 20px',fontSize:13,fontWeight:800,cursor:'pointer',width:'100%' }}>Start chatting</button>
          </div>
        </div>
        <div style={{ display:'flex',flexDirection:'column',gap:16 }}>
          <div style={{ ...card }}>
            <div style={{ fontSize:15,fontWeight:900,color:C.ink,marginBottom:18 }}>Book progress</div>
            {BOOKS.slice(0,5).map((b,i)=>(
              <div key={b.id} style={{ marginBottom:14 }}>
                <div style={{ display:'flex',justifyContent:'space-between',marginBottom:6 }}>
                  <span style={{ fontSize:13,color:i===0?C.ink:C.muted,fontWeight:i===0?700:400 }}>{b.emoji} {b.title}</span>
                  <span style={{ fontSize:12,color:i===0?C.purple:i===1?C.amber:C.hint,fontWeight:700 }}>{i===0?'Complete':i===1?'Available':'Locked'}</span>
                </div>
                <div style={{ background:C.border,borderRadius:4,height:6 }}>
                  <div style={{ background:i===0?C.purple:C.border,height:6,borderRadius:4,width:i===0?'100%':'0%' }}/>
                </div>
              </div>
            ))}
          </div>
          <div style={{ ...card }}>
            <div style={{ fontSize:15,fontWeight:900,color:C.ink,marginBottom:16 }}>Star-Maker challenges</div>
            {[{title:'Name your solar system',desc:'Give your creation a personal name',done:true},{title:'Three-night sky challenge',desc:'Find a non-twinkling planet on 3 nights',done:false},{title:'Upload your creation',desc:'Share your solar system with the world',done:false},{title:'Teach the mystery',desc:'Explain why Mars glows steady to someone else',done:false}].map((ch,i)=>(
              <div key={i} style={{ display:'flex',gap:12,alignItems:'flex-start',padding:'11px 0',borderBottom:i<3?`1px solid ${C.border}`:'none' }}>
                <div style={{ width:22,height:22,borderRadius:'50%',background:ch.done?C.purple:C.border,display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,color:ch.done?C.white:C.hint,flexShrink:0,marginTop:1 }}>{ch.done?'✓':''}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13,fontWeight:800,color:ch.done?C.purple:C.ink,marginBottom:2 }}>{ch.title}</div>
                  <div style={{ fontSize:12,color:C.hint }}>{ch.desc}</div>
                </div>
                {ch.done&&<div style={badge(C.purple,C.purple10)}>Done</div>}
              </div>
            ))}
          </div>
          <div style={{ background:C.purple10,border:`1px solid ${C.purple20}`,borderRadius:16,padding:22,textAlign:'center' }}>
            <div style={{ fontSize:16,fontWeight:900,color:C.ink,marginBottom:6 }}>Share your solar system</div>
            <p style={{ fontSize:13,color:C.muted,marginBottom:16 }}>Upload your creation and earn your Sharer badge + Book 2 mystery clue.</p>
            <button onClick={()=>setUpload(true)} style={{ background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'10px 24px',fontSize:13,fontWeight:800,cursor:'pointer' }}>Upload my solar system</button>
          </div>
        </div>
      </div>
    </div>
  );

  // ── COMMUNITY ─────────────────────────────────────────────────
  const Community = () => (
    <div style={{ maxWidth:1100,margin:'0 auto',padding:'40px 32px' }}>
      <div style={{ borderRadius:20,overflow:'hidden',height:220,marginBottom:36,position:'relative' }}>
        <Img src={PHOTOS.community} alt="Children learning together" style={{ width:'100%',height:'100%' }}/>
        <div style={{ position:'absolute',inset:0,background:'rgba(124,58,237,.6)',display:'flex',justifyContent:'space-between',alignItems:'center',padding:40,flexWrap:'wrap',gap:16 }}>
          <div>
            <h1 style={{ fontSize:40,fontWeight:900,color:C.white,marginBottom:6 }}>Star-Maker community</h1>
            <p style={{ fontSize:15,color:'rgba(255,255,255,.8)' }}>From Kathmandu to California — all solving the same mysteries.</p>
          </div>
          <button onClick={()=>setUpload(true)} style={{ background:C.white,color:C.purple,border:'none',borderRadius:20,padding:'11px 22px',fontSize:14,fontWeight:800,cursor:'pointer',flexShrink:0 }}>Upload my creation</button>
        </div>
      </div>
      <div style={{ display:'flex',gap:12,marginBottom:28,flexWrap:'wrap' }}>
        {[{n:'247',l:'Star-Makers worldwide'},{n:'23',l:'Countries'},{n:'247',l:'Solar systems built'},{n:'Mars',l:'Most painted planet'}].map((s,i)=>(
          <div key={i} style={{ ...card,flex:'1 1 140px' }}>
            <div style={{ fontSize:22,fontWeight:900,color:C.purple }}>{s.n}</div>
            <div style={{ fontSize:12,color:C.hint,fontWeight:600,marginTop:2 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:16,marginBottom:36 }}>
        {COMMUNITY.map(post=>(
          <div key={post.id} style={{ ...card,padding:0,overflow:'hidden' }}>
            <div style={{ height:160,overflow:'hidden',position:'relative' }}>
              <Img src={PHOTOS.stem1} alt="Student project" style={{ width:'100%',height:'100%' }}/>
              <div style={{ position:'absolute',inset:0,background:'rgba(0,0,0,.2)',display:'flex',alignItems:'center',justifyContent:'center' }}>
                <div style={{ width:60,height:60,borderRadius:'50%',background:post.color,opacity:.9 }}/>
              </div>
            </div>
            <div style={{ padding:16 }}>
              <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12 }}>
                <div>
                  <div style={{ fontSize:15,fontWeight:800,color:C.ink,marginBottom:2 }}>{post.name}'s solar system</div>
                  <div style={{ fontSize:12,color:C.hint,fontWeight:600 }}>{post.location}</div>
                </div>
                <div style={badge(post.color,post.color+'18')}>Star-Maker</div>
              </div>
              <button onClick={()=>setLiked(prev=>{const n=new Set(prev);n.has(post.id)?n.delete(post.id):n.add(post.id);return n;})}
                style={{ background:liked.has(post.id)?C.purple10:'transparent',border:`1px solid ${liked.has(post.id)?C.purple:C.border2}`,borderRadius:20,padding:'5px 14px',color:liked.has(post.id)?C.purple:C.hint,fontSize:13,fontWeight:700,cursor:'pointer' }}>
                {liked.has(post.id)?'♥':'♡'} {post.stars+(liked.has(post.id)?1:0)}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background:C.purple10,border:`1px solid ${C.purple20}`,borderRadius:20,padding:40,textAlign:'center' }}>
        <h2 style={{ fontSize:24,fontWeight:900,color:C.ink,marginBottom:8 }}>Your creation belongs here</h2>
        <p style={{ fontSize:14,color:C.muted,marginBottom:16 }}>Built your solar system? Upload it and join Star-Makers from 23 countries.</p>
        <p style={{ fontSize:13,color:C.hint,marginBottom:20,fontStyle:'italic' }}>"I found a girl in the USA who painted her Mars the exact same shade as mine. We're friends now. Science connected us." — SARALA</p>
        <button onClick={()=>setUpload(true)} style={{ background:C.purple,color:C.white,border:'none',borderRadius:20,padding:'12px 26px',fontSize:14,fontWeight:800,cursor:'pointer' }}>Upload my solar system</button>
      </div>
    </div>
  );

  // ── MODALS ────────────────────────────────────────────────────
  const overlay={position:'fixed',inset:0,zIndex:1000,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',padding:24};
  const mbox={background:C.white,borderRadius:24,padding:36,maxWidth:420,width:'100%'};

  const SignupModal=()=>modal?(
    <div style={overlay} onClick={()=>setModal(false)}>
      <div style={mbox} onClick={e=>e.stopPropagation()}>
        <div style={{ textAlign:'center',marginBottom:24 }}>
          <div style={{ fontSize:40,marginBottom:10 }}>🌟</div>
          <h2 style={{ fontSize:24,fontWeight:900,color:C.ink,marginBottom:6 }}>Join PARI STEAM World</h2>
          <p style={{ fontSize:13,color:C.muted }}>Free for all Star-Makers. No credit card needed.</p>
        </div>
        {[{l:'Your name',p:'Star-Maker',t:'text'},{l:'Email',p:'you@email.com',t:'email'},{l:'Password',p:'••••••••',t:'password'},{l:'Country',p:'Nepal / USA / anywhere',t:'text'}].map((f,i)=>(
          <div key={i} style={{ marginBottom:12 }}>
            <label style={{ fontSize:12,color:C.muted,display:'block',marginBottom:4,fontWeight:700 }}>{f.l}</label>
            <input type={f.t} placeholder={f.p} style={{ width:'100%',background:C.bg,border:`1px solid ${C.border2}`,borderRadius:10,padding:'10px 14px',color:C.ink,fontSize:14,outline:'none' }}/>
          </div>
        ))}
        <button onClick={()=>setModal(false)} style={{ width:'100%',marginTop:8,background:C.purple,color:C.white,border:'none',borderRadius:12,padding:13,fontSize:16,fontWeight:800,cursor:'pointer' }}>Start my adventure — free</button>
      </div>
    </div>
  ):null;

  const UploadModal=()=>upload?(
    <div style={overlay} onClick={()=>setUpload(false)}>
      <div style={mbox} onClick={e=>e.stopPropagation()}>
        <div style={{ textAlign:'center',marginBottom:20 }}>
          <div style={{ fontSize:40,marginBottom:10 }}>📸</div>
          <h2 style={{ fontSize:22,fontWeight:900,color:C.ink,marginBottom:6 }}>Share your creation</h2>
          <p style={{ fontSize:13,color:C.muted,lineHeight:1.6 }}>Turn off the lights first — it looks 10× more spectacular in the dark.</p>
        </div>
        <div style={{ background:C.bg,border:`2px dashed ${C.border2}`,borderRadius:14,padding:28,marginBottom:16,textAlign:'center',cursor:'pointer' }}>
          <div style={{ fontSize:32,marginBottom:6 }}>📁</div>
          <p style={{ fontSize:13,color:C.hint }}>Tap to upload photo or video</p>
        </div>
        {[{l:'Your first name',p:'Star-Maker'},{l:'City and country',p:'Kathmandu, Nepal'}].map((f,i)=>(
          <div key={i} style={{ marginBottom:12 }}>
            <label style={{ fontSize:12,color:C.muted,display:'block',marginBottom:4,fontWeight:700 }}>{f.l}</label>
            <input placeholder={f.p} style={{ width:'100%',background:C.bg,border:`1px solid ${C.border2}`,borderRadius:10,padding:'10px 14px',color:C.ink,fontSize:14,outline:'none' }}/>
          </div>
        ))}
        <button onClick={()=>setUpload(false)} style={{ width:'100%',marginTop:8,background:C.purple,color:C.white,border:'none',borderRadius:12,padding:13,fontSize:15,fontWeight:800,cursor:'pointer' }}>Upload & earn my badge</button>
        <div style={{ display:'flex',gap:8,justifyContent:'center',marginTop:14,flexWrap:'wrap' }}>
          {['Star-Maker badge','Global map pin','Book 2 clue unlocked'].map(r=>(
            <div key={r} style={badge(C.purple,C.purple10)}>{r}</div>
          ))}
        </div>
      </div>
    </div>
  ):null;

  // ── FOOTER ────────────────────────────────────────────────────
  const Footer=()=>(
    <footer style={{ background:C.white,borderTop:`1px solid ${C.border}`,padding:'28px 40px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:16,marginTop:40 }}>
      <div style={{ fontSize:15,fontWeight:900,color:C.ink }}>PARI <span style={{color:C.purple}}>STEAM</span> WORLD</div>
      <div style={{ display:'flex',gap:20,flexWrap:'wrap' }}>
        {['Books','Shop','Community','hello@paristeamworld.com'].map(l=>(
          <span key={l} style={{ fontSize:12,color:C.hint,fontWeight:700,cursor:'pointer' }}>{l}</span>
        ))}
      </div>
      <span style={{ fontSize:12,color:C.hint,fontWeight:600 }}>© 2026 Binita Shrestha</span>
    </footer>
  );

  // ── FLOATING PARI BUTTON ──────────────────────────────────────
  const PARIButton=()=>(
    <button onClick={()=>setChat(v=>!v)} className="pulse" style={{
      position:'fixed',bottom:24,right:24,zIndex:400,
      width:56,height:56,borderRadius:'50%',
      background:C.purple,color:C.white,border:'none',cursor:'pointer',
      fontSize:24,boxShadow:'0 4px 16px rgba(124,58,237,.4)',
      display:'flex',alignItems:'center',justifyContent:'center',
    }}>
      {chat?'✕':'🔬'}
    </button>
  );

  return (
    <div style={{ minHeight:'100vh',background:C.bg,fontFamily:"'Nunito',sans-serif",color:C.ink }}>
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
      <PARIButton/>
      <PARIChat open={chat} onClose={()=>setChat(false)}/>
      <SignupModal/>
      <UploadModal/>
    </div>
  );
}
