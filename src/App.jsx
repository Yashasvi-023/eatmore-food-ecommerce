import React, { useMemo, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Check, ChefHat, ChevronDown, Clock3,
  Flame, Heart, Leaf, MapPin, Menu as MenuIcon, Minus, Plus, Search, ShieldCheck,
  ShoppingBag, ShoppingBasket, Star, Truck, Utensils, Wallet, X, Zap
} from 'lucide-react'

const dishes = [
  { id:1, name:'Gharwali Dal Tadka Thali', desc:'Slow-cooked dal, seasonal sabzi, 4 soft rotis & a little love.', price:129, category:'Daily Thalis', type:'Veg', spice:1, badge:'Hostel favourite', image:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85' },
  { id:2, name:'Amritsari Chole Kulche', desc:'Bold, buttery chole with fluffy kulche and pickled onions.', price:119, category:'Regional Specials', type:'Veg', spice:3, badge:"Chef's special", image:'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=85' },
  { id:3, name:'Rajma Chawal', desc:'The Sunday-at-home classic. Rajma simmered till creamy.', price:109, category:'Daily Thalis', type:'Veg', spice:2, badge:'Comfort pick', image:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85' },
  { id:4, name:'Haryanvi Bajra Khichdi', desc:'Earthy bajra, moong dal, desi ghee and homestyle achar.', price:99, category:'Regional Specials', type:'Veg', spice:1, badge:'Local special', image:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85' },
  { id:5, name:'Maa-style Aloo Paratha', desc:'Golden, ghee-brushed parathas with curd & homemade pickle.', price:89, category:'Daily Thalis', type:'Veg', spice:2, badge:'Hostel favourite', image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85' },
  { id:6, name:'Chicken Curry & Rice', desc:'Tender chicken in a slow-made onion-tomato masala.', price:179, category:'Daily Thalis', type:'Non-Veg', spice:3, badge:"Chef's special", image:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85' },
  { id:7, name:'Masala Maggi Upgrade', desc:'Late-night noodles, tossed with veggies and a proper tadka.', price:69, category:'Late-Night Cravings', type:'Veg', spice:2, badge:'Midnight hero', image:'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=900&q=85' },
  { id:8, name:'Mathri & Mango Achar', desc:'Crunchy, flaky mathri paired with tangy kitchen-made pickle.', price:79, category:'Homemade Snacks & Pickles', type:'Veg', spice:2, badge:'Made in small batches', image:'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=85' },
  { id:9, name:'Paneer Bhurji Bowl', desc:'Soft paneer, fresh coriander and warm phulkas on the side.', price:149, category:'Regional Specials', type:'Veg', spice:2, badge:'Protein comfort', image:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=85' },
  { id:10, name:'Egg Curry Rice Bowl', desc:'Two eggs in a homestyle gravy. Simple, filling, sorted.', price:119, category:'Late-Night Cravings', type:'Non-Veg', spice:2, badge:'Budget friendly', image:'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85' },
]
const plans = [
  { name:'Exam Week Survival', tag:'7 days of no-stress meals', price:699, old:819, detail:'One hearty meal every day', items:['7 homestyle meals','Free delivery to your gate','Pause once during the week'], popular:false },
  { name:'Monthly Ghar Ka Khana', tag:'Your everyday meal sorted', price:3299, old:3899, detail:'Lunch + dinner, Monday to Saturday', items:['48 freshly cooked meals','Roti / rice preference','Pause or swap meals anytime'], popular:true },
  { name:'Weekend Comfort Combo', tag:'A little treat, every weekend', price:499, old:579, detail:'Saturday + Sunday comfort meals', items:['4 generous meals','One regional special each week','Free homemade pickle add-on'], popular:false },
]
const categories = ['All','Daily Thalis','Regional Specials','Homemade Snacks & Pickles','Late-Night Cravings']

function App() {
  const [category, setCategory] = useState('All')
  const [foodType, setFoodType] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [location, setLocation] = useState('Select hostel / PG')
  const [locationOpen, setLocationOpen] = useState(false)
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [slot, setSlot] = useState('Dinner · 7–9 PM')
  const [payment, setPayment] = useState('UPI')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [checkoutDone, setCheckoutDone] = useState(false)

  const qty = id => cart[id] || 0
  const add = id => setCart(c => ({...c, [id]:(c[id]||0)+1}))
  const remove = id => setCart(c => { const next={...c}; if ((next[id]||0)<=1) delete next[id]; else next[id]--; return next })
  const cartItems = dishes.filter(d => cart[d.id])
  const count = Object.values(cart).reduce((a,b)=>a+b,0)
  const subtotal = cartItems.reduce((s,d)=>s+d.price*cart[d.id],0)
  const discount = couponApplied ? Math.min(75, Math.round(subtotal*.15)) : 0
  const total = subtotal - discount
  const filtered = useMemo(() => dishes.filter(d =>
    (category==='All' || d.category===category) &&
    (foodType==='All' || d.type===foodType) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.desc.toLowerCase().includes(search.toLowerCase()))
  ), [category, foodType, search])

  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMobileMenu(false) }
  const addPlan = () => { setCart(c=>({...c, [1]:(c[1]||0)+1})); setCartOpen(true) }

  return <div className="min-h-screen bg-cream text-ink overflow-x-hidden">
    <div className="bg-[#342e27] text-[#fff8ed] text-center py-2 px-4 text-[11px] sm:text-xs tracking-wide">
      <span className="text-[#f6b18f] font-bold">FIRST BITE ON US</span> &nbsp; Use <b>FIRSTMEAL</b> for 15% off your first order <span className="hidden sm:inline"> · Freshly cooked, delivered with care</span>
    </div>
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-xl border-b border-line">
      <div className="container-wide h-[76px] flex items-center justify-between gap-5">
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-spice text-white grid place-items-center shadow-md shadow-spice/20"><Utensils size={20}/></div>
          <div className="leading-none"><div className="font-extrabold text-[25px] tracking-[-1.5px]">eat<span className="text-spice">more.</span></div><div className="text-[9px] tracking-[2px] uppercase text-muted mt-1">A little taste of home</div></div>
        </a>
        <nav className="hidden lg:flex items-center gap-8 text-[13px] font-semibold text-[#5f594f]">
          <button onClick={()=>scrollTo('menu')} className="hover:text-spice transition">Menu</button>
          <button onClick={()=>scrollTo('tiffins')} className="hover:text-spice transition">Tiffin plans</button>
          <button onClick={()=>{setCategory('Regional Specials');scrollTo('menu')}} className="hover:text-spice transition">Local specials</button>
          <button onClick={()=>scrollTo('kitchens')} className="hover:text-spice transition">Our kitchens</button>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={()=>setLocationOpen(!locationOpen)} className="hidden md:flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-2.5 text-xs font-semibold hover:border-spice/40 transition">
            <MapPin size={15} className="text-spice"/><span className="max-w-[120px] truncate">{location}</span><ChevronDown size={14}/>
          </button>
          <button onClick={()=>setCartOpen(true)} className="relative flex items-center gap-2 bg-spice hover:bg-spice-dark text-white rounded-full px-4 py-2.5 text-xs font-bold shadow-lg shadow-spice/20 transition active:scale-95">
            <ShoppingBag size={16}/><span className="hidden sm:inline">Your cart</span><span className="bg-white text-spice rounded-full min-w-5 h-5 px-1 grid place-items-center text-[10px]">{count}</span>
          </button>
          <button className="lg:hidden p-2" onClick={()=>setMobileMenu(!mobileMenu)}><MenuIcon size={21}/></button>
        </div>
      </div>
      {locationOpen && <div className="absolute right-4 md:right-[max(40px,calc((100vw-1180px)/2))] top-[66px] z-50 bg-white rounded-2xl shadow-lift border border-line p-3 w-64 reveal">
        <p className="text-xs font-bold mb-2 px-2">Where should we deliver?</p>
        {['Geeta University Hostel','Naultha PG Area','Panipat City','My saved address'].map(x=><button key={x} onClick={()=>{setLocation(x);setLocationOpen(false)}} className="w-full text-left text-sm px-3 py-2.5 rounded-xl hover:bg-cream flex items-center gap-2"><MapPin size={14} className="text-spice"/>{x}</button>)}
      </div>}
      {mobileMenu && <div className="lg:hidden bg-paper border-t border-line px-5 py-4 grid gap-3 text-sm font-semibold reveal">
        {['Menu','Tiffin plans','Local specials','Our kitchens'].map((x,i)=><button key={x} onClick={()=>scrollTo(['menu','tiffins','menu','kitchens'][i])} className="text-left py-1">{x}</button>)}
        <button onClick={()=>setLocationOpen(!locationOpen)} className="text-left flex items-center gap-2 text-spice"><MapPin size={15}/>{location}</button>
      </div>}
    </header>

    <main>
      <section className="container-wide pt-8 md:pt-14 pb-14 md:pb-20">
        <div className="grid lg:grid-cols-[1.02fr_.98fr] gap-8 lg:gap-10 items-center">
          <div className="reveal order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f4e9d9] text-[#8d573d] px-3.5 py-2 text-[11px] font-bold tracking-wide mb-6"><span className="w-2 h-2 rounded-full bg-leaf animate-pulse"/><span>REAL FOOD. REAL HOME CHEFS.</span></div>
            <h1 className="serif text-[43px] sm:text-[56px] xl:text-[66px] leading-[1.07] tracking-[-1.8px] max-w-[650px]">Miss <span className="italic text-spice">ghar ka khana?</span><br/>We've got a seat<br className="hidden sm:block"/> at your table.</h1>
            <p className="text-muted text-[15px] sm:text-[16px] leading-7 max-w-[500px] mt-6">Authentic, homestyle meals delivered to your hostel gate. Freshly cooked by local home chefs, easy on your pocket, and big on the feeling of home.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={()=>scrollTo('menu')} className="bg-spice hover:bg-spice-dark text-white rounded-full px-7 py-4 text-sm font-bold shadow-xl shadow-spice/20 flex items-center gap-3 transition hover:-translate-y-1">Order your comfort <ArrowRight size={17}/></button>
              <button onClick={()=>scrollTo('tiffins')} className="rounded-full border border-[#d9cdbd] hover:border-spice px-6 py-4 text-sm font-bold transition">Explore tiffin plans</button>
            </div>
            <div className="flex items-center gap-5 sm:gap-7 mt-10 pt-7 border-t border-line">
              <div><div className="font-extrabold text-xl">4.9<span className="text-[#e5a43e] text-sm ml-1">★</span></div><div className="text-[10px] text-muted mt-1">Student rated</div></div>
              <div className="w-px h-9 bg-line"/>
              <div><div className="font-extrabold text-xl">30<span className="text-spice"> min</span></div><div className="text-[10px] text-muted mt-1">Average delivery</div></div>
              <div className="w-px h-9 bg-line"/>
              <div><div className="font-extrabold text-xl">100%</div><div className="text-[10px] text-muted mt-1">Homestyle heart</div></div>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative min-h-[330px] sm:min-h-[470px] flex items-center justify-center reveal">
            <div className="absolute w-[82%] aspect-square rounded-full bg-[#f1e3ce] right-0 top-1/2 -translate-y-1/2"/>
            <div className="absolute w-[68%] aspect-square rounded-full border border-[#e6d3bb] right-[7%] top-1/2 -translate-y-1/2"/>
            <img className="relative z-10 w-[91%] sm:w-[88%] h-[320px] sm:h-[450px] object-cover rounded-[46%_46%_22px_22px] shadow-lift" src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=90" alt="A colourful Indian homestyle thali" />
            <div className="absolute z-20 left-0 bottom-8 sm:bottom-12 bg-white rounded-2xl shadow-soft p-3.5 flex items-center gap-3 float">
              <div className="w-10 h-10 rounded-xl bg-[#e9f1e7] text-leaf grid place-items-center"><Leaf size={20}/></div>
              <div><div className="text-xs font-extrabold">Freshly made, daily</div><div className="text-[10px] text-muted mt-1">No shortcuts. Just good food.</div></div>
            </div>
            <div className="absolute z-20 right-0 top-10 sm:top-16 bg-white rounded-2xl shadow-soft p-3.5 float" style={{animationDelay:'1.2s'}}>
              <div className="flex items-center gap-1 text-[#e6a43c]"><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/><Star size={13} fill="currentColor"/></div>
              <div className="text-xs font-extrabold mt-1">Loved by 2,000+</div><div className="text-[10px] text-muted">happy hungry humans</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3eadc] border-y border-[#eee2d0] py-5">
        <div className="container-wide grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[['🍲','Made fresh daily'],['🏡','Local home chefs'],['🛵','To your hostel gate'],['💚','Comfort in every bite']].map(([e,t])=><div key={t} className="flex items-center justify-center md:justify-start gap-2.5 text-xs sm:text-sm font-bold text-[#66594b]"><span className="text-xl">{e}</span>{t}</div>)}
        </div>
      </section>

      <section id="menu" className="container-wide py-16 md:py-24 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div><div className="text-spice uppercase text-[10px] tracking-[2.5px] font-extrabold mb-3">THE COMFORT MENU</div><h2 className="serif text-4xl sm:text-5xl tracking-tight">A taste of <span className="italic text-spice">home.</span></h2><p className="text-muted text-sm mt-3">The dishes you miss, made the way you remember.</p></div>
          <div className="relative w-full md:w-[270px]"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find your comfort food..." className="w-full bg-white border border-line rounded-full py-3 pl-11 pr-4 text-xs outline-none focus:border-spice transition"/></div>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-4">
          {categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold transition ${category===c?'bg-ink text-white':'bg-white border border-line text-[#6e675d] hover:border-spice/50'}`}>{c}</button>)}
        </div>
        <div className="flex items-center gap-2 mb-7">
          <span className="text-[11px] font-bold text-muted mr-1">Show:</span>
          {['All','Veg','Non-Veg'].map(t=><button key={t} onClick={()=>setFoodType(t)} className={`px-3.5 py-2 rounded-full text-[11px] font-bold border transition flex items-center gap-1.5 ${foodType===t?'bg-[#e8f0e5] border-[#c9ddc5] text-leaf':'bg-white border-line text-muted'}`}>{t==='Veg'&&<span className="w-2 h-2 border border-leaf grid place-items-center"><span className="w-1 h-1 bg-leaf rounded-full"/></span>}{t==='Non-Veg'&&<span className="w-2 h-2 border border-spice rounded-full"/>}{t}</button>)}
          <span className="ml-auto text-[11px] text-muted">{filtered.length} dishes</span>
        </div>
        {filtered.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((d,i)=><article key={d.id} className="food-card bg-white rounded-[22px] overflow-hidden border border-[#f0e9df] shadow-[0_5px_20px_rgba(65,48,30,.035)] hover:shadow-soft hover:-translate-y-1 transition duration-300 reveal" style={{animationDelay:`${i*45}ms`}}>
            <div className="h-[190px] relative overflow-hidden bg-[#eee5d8]"><img src={d.image} alt={d.name} className="food-img w-full h-full object-cover"/><span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wide text-spice">{d.badge}</span><span className={`absolute top-3 right-3 rounded-full bg-white/95 w-7 h-7 grid place-items-center ${d.type==='Veg'?'text-leaf':'text-spice'}`} title={d.type}>{d.type==='Veg'?<span className="w-2.5 h-2.5 border-[1.5px] border-leaf grid place-items-center"><span className="w-1 h-1 rounded-full bg-leaf"/></span>:<span className="w-2.5 h-2.5 rounded-full bg-spice"/>}</span></div>
            <div className="p-4"><div className="flex justify-between gap-2 items-start"><h3 className="font-extrabold text-[14px] leading-5">{d.name}</h3><span className="font-extrabold text-spice text-sm whitespace-nowrap">₹{d.price}</span></div><p className="text-[11px] leading-[1.65] text-muted mt-2 min-h-[37px]">{d.desc}</p>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#f1ece4]"><div className="flex items-center gap-1 text-[10px] text-muted"><Flame size={13} className={d.spice>2?'text-spice':'text-[#d6a45c]'}/>{['Mild','Medium','Spicy'][d.spice-1]}</div>
                {qty(d.id)===0?<button onClick={()=>add(d.id)} className="rounded-full bg-[#f9eee7] text-spice hover:bg-spice hover:text-white px-4 py-2 text-[11px] font-extrabold flex items-center gap-1.5 transition">Add <Plus size={13}/></button>:<div className="flex items-center gap-3 bg-[#f9eee7] rounded-full px-2 py-1 text-spice"><button onClick={()=>remove(d.id)} className="p-1"><Minus size={13}/></button><span className="text-xs font-extrabold min-w-3 text-center">{qty(d.id)}</span><button onClick={()=>add(d.id)} className="p-1"><Plus size={13}/></button></div>}
              </div>
            </div>
          </article>)}
        </div>:<div className="text-center py-16 bg-white rounded-3xl border border-line"><div className="text-4xl mb-3">🥣</div><p className="font-bold">No dishes on this plate.</p><p className="text-xs text-muted mt-1">Try another category or search.</p><button onClick={()=>{setSearch('');setCategory('All');setFoodType('All')}} className="text-spice text-xs font-bold mt-4">Clear filters</button></div>}
      </section>

      <section id="tiffins" className="bg-[#332e27] text-white py-16 md:py-24 scroll-mt-20 relative overflow-hidden">
        <div className="absolute -right-28 -top-40 w-[500px] h-[500px] rounded-full border border-white/10"/><div className="absolute -right-10 -top-24 w-[350px] h-[350px] rounded-full border border-white/10"/>
        <div className="container-wide relative">
          <div className="text-center max-w-xl mx-auto mb-12"><div className="text-[#e99a75] text-[10px] tracking-[2.5px] font-extrabold mb-3">MAKE EVERY DAY FEEL LIKE HOME</div><h2 className="serif text-4xl sm:text-5xl">Your meals, <span className="italic text-[#e99a75]">sorted.</span></h2><p className="text-white/55 text-sm mt-4 leading-6">Less time wondering what's for dinner. More time being you. Pick a plan that fits your routine.</p></div>
          <div className="grid md:grid-cols-3 gap-5">
            {plans.map((p,i)=><div key={p.name} className={`relative rounded-[24px] p-6 sm:p-7 flex flex-col ${p.popular?'bg-[#fff8ed] text-ink shadow-lift md:-translate-y-3':'bg-white/[.07] border border-white/15 text-white'}`}>
              {p.popular&&<span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-spice text-white px-4 py-1.5 text-[9px] tracking-wider font-extrabold uppercase whitespace-nowrap">Most loved by students</span>}
              <div className={`text-[10px] font-bold tracking-wide uppercase ${p.popular?'text-spice':'text-[#e9a17e]'}`}>{p.tag}</div><h3 className="serif text-2xl mt-3">{p.name}</h3><p className={`text-xs mt-2 ${p.popular?'text-muted':'text-white/50'}`}>{p.detail}</p>
              <div className="flex items-end gap-2 mt-7"><span className="text-3xl font-extrabold">₹{p.price.toLocaleString('en-IN')}</span><span className={`line-through text-xs mb-1 ${p.popular?'text-muted':'text-white/35'}`}>₹{p.old.toLocaleString('en-IN')}</span></div>
              <div className={`h-px my-6 ${p.popular?'bg-line':'bg-white/15'}`}/>
              <ul className="grid gap-3 mb-8 flex-1">{p.items.map(it=><li key={it} className="flex gap-2.5 text-xs"><Check size={15} className={p.popular?'text-leaf':'text-[#a6c89e]'}/><span className={p.popular?'text-[#655f55]':'text-white/75'}>{it}</span></li>)}</ul>
              <button onClick={addPlan} className={`w-full rounded-full py-3.5 text-xs font-extrabold transition flex items-center justify-center gap-2 ${p.popular?'bg-spice hover:bg-spice-dark text-white':'bg-white/10 hover:bg-white text-white hover:text-ink'}`}>Choose this plan <ArrowUpRight size={15}/></button>
            </div>)}
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-12 text-[11px] text-white/65"><span className="flex items-center gap-2"><PauseIcon/> Pause anytime</span><span className="flex items-center gap-2"><Truck size={15}/> No delivery fee</span><span className="flex items-center gap-2"><Utensils size={15}/> Roti or rice, your call</span></div>
        </div>
      </section>

      <section id="kitchens" className="container-wide py-16 md:py-24 scroll-mt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative"><img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85" alt="A home chef preparing food in a kitchen" className="w-full h-[330px] sm:h-[440px] object-cover rounded-[28px]"/><div className="absolute -bottom-5 right-5 sm:right-8 bg-white shadow-soft rounded-2xl p-4 flex items-center gap-3"><div className="w-11 h-11 rounded-full bg-[#e9f1e7] text-leaf grid place-items-center"><ShieldCheck size={23}/></div><div><div className="font-extrabold text-xs">Kitchen-first quality</div><div className="text-[10px] text-muted mt-1">Clean, careful, consistent</div></div></div></div>
          <div><div className="text-spice text-[10px] tracking-[2.5px] font-extrabold mb-3">THE PEOPLE BEHIND YOUR PLATE</div><h2 className="serif text-4xl sm:text-5xl leading-tight">Cooked with care.<br/><span className="italic text-spice">Just like home.</span></h2><p className="text-muted text-sm leading-7 mt-5 max-w-lg">Behind every EatMore meal is a local cook who knows that a good lunch can turn a long day around. We partner with neighbourhood home chefs who cook in small batches, with familiar ingredients and a whole lot of heart.</p>
            <div className="grid sm:grid-cols-2 gap-5 mt-8">
              {[['Fresh, every day','Ingredients sourced daily from trusted local vendors.',Leaf],['Kitchen standards','Clean prep spaces and careful food handling.',ShieldCheck],['No artificial shortcuts','Honest ingredients. No artificial preservatives.',BadgeCheck],['Local hands, local heart','Home chefs from the neighbourhood you live in.',Heart]].map(([t,d,I])=><div key={t} className="flex gap-3"><div className="w-9 h-9 shrink-0 rounded-xl bg-[#f5e9dc] text-spice grid place-items-center"><I size={17}/></div><div><h4 className="font-extrabold text-xs">{t}</h4><p className="text-[10px] text-muted leading-5 mt-1">{d}</p></div></div>)}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dce8d8] bg-[#f0f5ed] text-leaf px-4 py-2.5 text-[10px] font-bold mt-8"><BadgeCheck size={14}/> FSSAI registration details available at partner kitchens</div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3eadc] py-16 md:py-20">
        <div className="container-wide"><div className="text-center mb-10"><div className="text-spice text-[10px] tracking-[2.5px] font-extrabold mb-3">DON'T JUST TAKE OUR WORD</div><h2 className="serif text-4xl sm:text-5xl">A little love from <span className="italic text-spice">the hostel gang.</span></h2></div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              ['“Saved me during finals week. That dal felt like someone at home was looking out for me.”','Ananya S.','Geeta University · Naultha Hostel'],
              ['“Finally, food that isn’t another packet of noodles. The rajma chawal is dangerously good.”','Rohit M.','Student · Panipat'],
              ['“The tiffin plan is a lifesaver. I can pause when I visit home and the food is always fresh.”','Mehak K.','Working professional · Model Town'],
            ].map(([q,n,place],i)=><div key={n} className="bg-white rounded-[22px] p-6 sm:p-7 shadow-[0_5px_20px_rgba(65,48,30,.035)]"><div className="flex text-[#e5a43e] gap-1 mb-5">{[1,2,3,4,5].map(x=><Star key={x} size={13} fill="currentColor"/>)}</div><p className="serif text-[18px] leading-7">“{q.replace(/[“”]/g,'')}”</p><div className="flex items-center gap-3 mt-7 pt-5 border-t border-line"><div className="w-9 h-9 rounded-full bg-[#f4e6d8] text-spice grid place-items-center text-xs font-extrabold">{n[0]}</div><div><div className="font-extrabold text-xs">{n}</div><div className="text-[10px] text-muted mt-1">{place}</div></div><div className="ml-auto text-leaf"><BadgeCheck size={17}/></div></div></div>)}
          </div>
        </div>
      </section>

      <section className="container-wide py-16 md:py-20">
        <div className="bg-[#e8efe4] rounded-[28px] p-7 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-7 overflow-hidden relative">
          <div className="relative z-10"><div className="text-leaf text-[10px] tracking-[2px] font-extrabold mb-3">A NOTE FROM OUR KITCHEN</div><h2 className="serif text-3xl sm:text-4xl max-w-xl">Your room may be away from home. <span className="italic text-leaf">Your food doesn't have to be.</span></h2><p className="text-[#687665] text-sm mt-3">Good food, good people, and one less thing to worry about.</p></div>
          <button onClick={()=>scrollTo('menu')} className="relative z-10 shrink-0 rounded-full bg-leaf hover:bg-[#356441] text-white px-7 py-4 text-xs font-extrabold flex items-center gap-3 transition">Find your favourite <ArrowRight size={16}/></button>
          <div className="absolute -right-10 -bottom-24 w-64 h-64 rounded-full border border-leaf/15"/>
        </div>
      </section>
    </main>

    <footer className="bg-[#282722] text-white pt-14 pb-28 md:pb-10">
      <div className="container-wide">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 pb-12 border-b border-white/10">
          <div><div className="font-extrabold text-3xl tracking-[-1.5px]">eat<span className="text-[#e98b64]">more.</span></div><p className="text-white/45 text-xs leading-6 mt-4 max-w-[250px]">Bringing the comfort of ghar ka khana to the places you call home away from home.</p><div className="flex gap-2 mt-5">{['ig','f','in'].map(x=><button key={x} className="w-8 h-8 rounded-full border border-white/20 text-[10px] font-bold text-white/70 hover:bg-spice hover:border-spice transition">{x}</button>)}</div></div>
          <div><h4 className="text-xs font-extrabold mb-5">Explore</h4><div className="grid gap-3 text-xs text-white/50"><button className="text-left hover:text-white" onClick={()=>scrollTo('menu')}>Our menu</button><button className="text-left hover:text-white" onClick={()=>scrollTo('tiffins')}>Tiffin plans</button><button className="text-left hover:text-white" onClick={()=>scrollTo('kitchens')}>Our kitchens</button><button className="text-left hover:text-white" onClick={()=>scrollTo('menu')}>Local specials</button></div></div>
          <div><h4 className="text-xs font-extrabold mb-5">Good to know</h4><div className="grid gap-3 text-xs text-white/50"><span>Our story</span><span>Food & hygiene</span><span>Delivery information</span><span>Terms & privacy</span></div></div>
          <div><h4 className="text-xs font-extrabold mb-5">Need a hand?</h4><p className="text-xs text-white/50 leading-6">Questions, cravings, or a special request? We're one message away.</p><a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 bg-[#477a54] hover:bg-[#386644] text-white rounded-full px-4 py-3 mt-4 text-xs font-bold transition"><MessageIcon/> Chat on WhatsApp</a><div className="text-[10px] text-white/40 mt-4 flex items-center gap-2"><Clock3 size={13}/> Daily · 8 AM – 11 PM</div></div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 justify-between pt-6 text-[10px] text-white/35"><span>© 2026 EatMore. Made with a full heart (and a full plate).</span><span>Currently serving · Panipat, Haryana</span></div>
      </div>
    </footer>

    {count>0 && <button onClick={()=>setCartOpen(true)} className="md:hidden fixed z-30 bottom-4 left-4 right-4 bg-spice text-white rounded-2xl px-5 py-4 shadow-lift flex items-center justify-between reveal"><span className="flex items-center gap-2 text-xs font-extrabold"><ShoppingBasket size={18}/>{count} item{count!==1?'s':''} in your bag</span><span className="flex items-center gap-2 text-xs font-extrabold">View cart · ₹{subtotal}<ArrowRight size={15}/></span></button>}

    {cartOpen && <div className="fixed inset-0 z-50 flex justify-end">
      <button aria-label="Close cart" onClick={()=>setCartOpen(false)} className="drawer-backdrop absolute inset-0 bg-[#211c18]/55 backdrop-blur-[2px]"/>
      <aside className="drawer-panel relative w-full max-w-[480px] bg-cream h-full shadow-2xl flex flex-col">
        <div className="px-6 py-5 border-b border-line flex items-center justify-between bg-paper"><div><div className="text-[10px] tracking-[2px] text-spice font-extrabold">YOUR LITTLE FEAST</div><h3 className="serif text-2xl mt-1">Your cart <span className="text-muted text-sm font-sans">({count})</span></h3></div><button onClick={()=>setCartOpen(false)} className="w-9 h-9 rounded-full border border-line grid place-items-center hover:bg-cream"><X size={17}/></button></div>
        {checkoutDone ? <div className="flex-1 flex flex-col items-center justify-center px-8 text-center"><div className="w-16 h-16 rounded-full bg-[#e5f0e2] text-leaf grid place-items-center mb-5"><Check size={30}/></div><h3 className="serif text-3xl">Order request received!</h3><p className="text-sm text-muted leading-6 mt-3">This is a demo checkout. Your meal is not actually being placed, but your appetite has excellent taste.</p><button onClick={()=>{setCheckoutDone(false);setCartOpen(false);setCart({})}} className="mt-7 rounded-full bg-spice text-white px-7 py-3 text-xs font-bold">Back to menu</button></div> : <>
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cartItems.length===0 ? <div className="text-center py-16"><div className="text-5xl mb-4">🧺</div><h4 className="font-extrabold">Your cart is taking a nap.</h4><p className="text-xs text-muted mt-2">Add something delicious to wake it up.</p><button onClick={()=>setCartOpen(false)} className="mt-5 text-spice font-bold text-xs">Explore the menu</button></div> : <>
            <div className="space-y-4">{cartItems.map(d=><div key={d.id} className="flex gap-3"><img src={d.image} className="w-[74px] h-[74px] rounded-xl object-cover" alt={d.name}/><div className="flex-1 min-w-0"><div className="font-extrabold text-xs">{d.name}</div><div className="text-spice font-bold text-xs mt-1">₹{d.price}</div><div className="flex items-center gap-3 mt-2"><button onClick={()=>remove(d.id)} className="w-6 h-6 rounded-full border border-line grid place-items-center"><Minus size={11}/></button><span className="text-xs font-bold">{cart[d.id]}</span><button onClick={()=>add(d.id)} className="w-6 h-6 rounded-full border border-line grid place-items-center"><Plus size={11}/></button></div></div><div className="font-extrabold text-xs">₹{d.price*cart[d.id]}</div></div>)}</div>
            <div className="mt-7 p-4 bg-[#f3eadc] rounded-2xl"><div className="flex justify-between text-xs font-bold"><span>Coupon code</span><span className="text-leaf text-[10px]">{couponApplied?'15% applied ✓':'FIRSTMEAL · 15% off'}</span></div><div className="flex gap-2 mt-3"><input value={coupon} onChange={e=>{setCoupon(e.target.value);setCouponApplied(false)}} placeholder="Enter code" className="min-w-0 flex-1 bg-white rounded-xl px-3 py-2.5 text-xs outline-none border border-transparent focus:border-spice"/><button onClick={()=>setCouponApplied(coupon.trim().toUpperCase()==='FIRSTMEAL')} className="bg-ink text-white rounded-xl px-4 text-[10px] font-extrabold">Apply</button></div>{coupon && !couponApplied && coupon.toUpperCase()!=='FIRSTMEAL'&&<p className="text-[10px] text-spice mt-2">Try FIRSTMEAL for your first order.</p>}</div>
            <div className="mt-7"><h4 className="text-xs font-extrabold mb-3">When should we bring it?</h4><div className="grid grid-cols-3 gap-2">{['Lunch · 12–2 PM','Dinner · 7–9 PM','Instant · 30 min'].map(s=><button key={s} onClick={()=>setSlot(s)} className={`rounded-xl py-3 px-1 text-[9px] font-bold border ${slot===s?'bg-[#f9eee7] border-spice text-spice':'bg-white border-line text-muted'}`}>{s}</button>)}</div></div>
            <div className="mt-7"><h4 className="text-xs font-extrabold mb-3">Delivery details</h4><div className="grid grid-cols-2 gap-2"><input placeholder="Your name" className="checkout-input"/><input placeholder="Phone number" className="checkout-input"/><input placeholder="Hostel / PG name" className="checkout-input col-span-2"/><input placeholder="Room / gate number" className="checkout-input col-span-2"/><textarea placeholder="A note for the delivery hero (e.g. Call at Main Gate 2)" className="checkout-input col-span-2 resize-none h-16"/></div></div>
            <div className="mt-7"><h4 className="text-xs font-extrabold mb-3">Payment method</h4><div className="grid grid-cols-3 gap-2">{[['UPI','◈'],['Card','▤'],['Cash on delivery','₹']].map(([p,ic])=><button key={p} onClick={()=>setPayment(p)} className={`rounded-xl border py-3 text-[10px] font-bold flex flex-col items-center gap-1 ${payment===p?'bg-[#f9eee7] border-spice text-spice':'bg-white border-line text-muted'}`}><span className="text-base">{ic}</span>{p}</button>)}</div></div>
          </>}
        </div>
        {cartItems.length>0 && <div className="bg-white border-t border-line px-6 py-5 shadow-[0_-8px_25px_rgba(50,35,20,.04)]"><div className="space-y-2 text-xs"><div className="flex justify-between text-muted"><span>Subtotal</span><span>₹{subtotal}</span></div>{couponApplied&&<div className="flex justify-between text-leaf"><span>First meal discount</span><span>−₹{discount}</span></div>}<div className="flex justify-between font-extrabold text-base pt-2 border-t border-line"><span>Total</span><span>₹{total}</span></div></div><button onClick={()=>setCheckoutDone(true)} className="mt-4 w-full rounded-full bg-spice hover:bg-spice-dark text-white py-4 text-xs font-extrabold flex items-center justify-center gap-2 transition">Continue · ₹{total} <ArrowRight size={16}/></button><p className="text-center text-[9px] text-muted mt-3">Secure checkout · Made fresh after you order</p></div>}
        </>}
      </aside>
    </div>}
  </div>
}

function PauseIcon(){return <Clock3 size={15}/>}
function MessageIcon(){return <span className="text-sm">✆</span>}
export default App
