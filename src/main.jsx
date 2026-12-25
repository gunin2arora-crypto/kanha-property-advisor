import React, {useState, useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {AiConnect} from '@tensorpass/aiconnect';
import {AiConnectProvider, useAiConnect, useAiChat} from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import {properties, searchProperties, propertyTools, SYSTEM} from './catalog.js';
import './style.css';

const siteKey = import.meta.env.VITE_TENSORPASS_SITE_KEY?.trim();
const client = new AiConnect({...(siteKey ? {siteKey}:{}), signInCallback:new URL('callback.html',window.location.href).pathname});
function Listing({p,onAsk}) {
  return <article className="listing">
    <div className="listing-top"><span className="location">{p.area}</span><span className="id">{p.id}</span></div>
    <div className="price">{p.priceCr===null?'Price on request':'₹'+p.priceCr+' Cr'}</div>
    <div className="specs"><span>{p.bhk} BHK</span><span>{p.yards===null?'Size unconfirmed':p.yards+' sq. yd.'}</span><span>{p.floor??'Floor unconfirmed'}</span></div>
    <p>{p.baths} bathrooms · {p.lift?'Lift · ':''}{p.parking?'Parking':''}</p>
    <p className="notes">{p.notes}</p>
    <button className="textbutton" onClick={()=>onAsk('Tell me about '+p.id+' in '+p.area+'.')}>Ask about this home <span aria-hidden="true">↗</span></button>
  </article>;
}
function App() {
  const {state,openPicker,client:aiClient}=useAiConnect();
  const {turns,send,busy,error,connected}=useAiChat({system:SYSTEM,tools:propertyTools});
  const [area,setArea]=useState('');
  const [budget,setBudget]=useState('');
  const [question,setQuestion]=useState('');
  const [connectionError,setConnectionError]=useState('');
  const inputRef=useRef(null), logRef=useRef(null);
  useEffect(()=>{if(logRef.current)logRef.current.scrollTop=logRef.current.scrollHeight},[turns,busy]);
  const filtered=searchProperties({...(area?{area}:{}),...(budget?{maxPriceCr:Number(budget)}:{})});
  function prefill(text){setQuestion(text);inputRef.current?.focus();if(!connected)openPicker();}
  function submit(e){e.preventDefault();if(!question.trim()||busy)return;if(!connected){openPicker();return;}send(question.trim());setQuestion('');}
  async function disconnect(){try{setConnectionError('');if(state.account)await aiClient.signOut();else await aiClient.disconnect();}catch(e){setConnectionError(e instanceof Error?e.message:'Could not disconnect.');}}
  return <><header><a className="brand" href="./"><span className="brandmark">K</span><span>KANHA<strong>PROPERTIES</strong></span></a><span className="headertext">West Delhi · Builder floors</span><a className="navlink" href="#advisor">AI advisor ↗</a></header>
    <main>
      <section className="intro"><div className="intro-copy"><div className="eyebrow">PROPERTY DISCOVERY</div><h1>Find a home<br/>that fits your life.</h1><p>Explore builder floors in West Delhi, or connect your AI to find a match using our property catalogue.</p><div className="demo-note">Portfolio demo · Listing details are illustrative and not verified for availability.</div></div><div className="architecture" aria-hidden="true"><div className="building"><div/><div/><div/><div/><div/><div/></div><span>WEST DELHI<br/>RESIDENCES</span></div></section>
      <div className="workspace">
        <section className="catalog"><div className="section-heading"><div><h2>Explore listings</h2><p>{filtered.length} sample {filtered.length===1?'property':'properties'}</p></div></div>
          <div className="filters"><label>Locality<select value={area} onChange={e=>setArea(e.target.value)}><option value="">All locations</option>{[...new Set(properties.map(p=>p.area))].map(a=><option key={a}>{a}</option>)}</select></label><label>Maximum budget<select value={budget} onChange={e=>setBudget(e.target.value)}><option value="">Any budget</option><option value="3">₹3 Cr</option><option value="3.5">₹3.5 Cr</option><option value="5">₹5 Cr</option></select></label></div>
          <div className="listings">{filtered.map(p=><Listing key={p.id} p={p} onAsk={prefill}/>)}{!filtered.length&&<p className="empty">No confirmed matches for these filters. Try a broader search.</p>}</div>
          {budget&&<p className="small">Listings with unknown prices are excluded from budget filters.</p>}
        </section>
        <section className="advisor" id="advisor">
          <div className="advisor-head"><div><div className="eyebrow">POWERED BY TENSORPASS AI CONNECT</div><h2>Property advisor</h2></div><span className={'status '+(connected?'online':'')}>{connected?'Connected':'Not connected'}</span></div>
          <div className="connect-row">{connected?<><span>Using {state.providerName}{state.model?' · '+state.model:''}</span><button className="subtle" onClick={disconnect} disabled={busy}>Disconnect</button></>:<><span>Connect your own AI account to start.</span><button onClick={openPicker} className="primary">Connect AI</button></>}</div>
          {state.status==='error'&&<p role="alert" className="error">{state.message}</p>}{connectionError&&<p role="alert" className="error">{connectionError}</p>}
          <div className="log" ref={logRef} role="log" aria-live="polite">
            <div className="welcome"><div className="spark">✦</div><h3>Namaste! How can I help?</h3><p>Ask me about locations, budgets, amenities, or compare homes from our catalogue.</p><div className="suggestions">{['Find 3 BHK homes under ₹3 crore','Compare the Kirti Nagar listings','Which homes have dedicated parking?'].map(s=><button key={s} onClick={()=>prefill(s)} disabled={busy}>{s} ↗</button>)}</div></div>
            {turns.map((turn,index)=><div className="turn" key={index}><p className="user-message">{turn.question}</p>{turn.tools.map(({call,result})=><details className="tool" key={call.id}><summary>Catalog lookup · {call.name}</summary><pre>{JSON.stringify(call.arguments,null,2)}{'\n'}{typeof result==='string'?result:JSON.stringify(result,null,2)}</pre></details>)}{turn.answer&&<p className="answer">{turn.answer}</p>}</div>)}
            {busy&&<p className="small" role="status">Working on your question…</p>}{error&&<p className="error" role="alert">{error}</p>}
          </div>
          <form className="composer" onSubmit={submit}><label className="sr-only" htmlFor="question">Your property question</label><input id="question" ref={inputRef} value={question} onChange={e=>setQuestion(e.target.value)} maxLength={1000} placeholder="Ask about a property…" disabled={busy}/><button className="primary" disabled={!question.trim()||busy}>{connected?'Ask':'Connect'}</button></form>
          <p className="small disclaimer">AI responses may be inaccurate. Confirm details independently. Do not share personal or payment information. Questions and catalog results are sent to your selected AI provider.</p>
        </section>
      </div>
    </main><footer><span>Kanha Properties · Independent portfolio demo</span><a href="https://github.com/tensorpass/aiconnect" target="_blank" rel="noreferrer">AI Connect SDK ↗</a></footer></>;
}
createRoot(document.getElementById('root')).render(<AiConnectProvider client={client}><App/></AiConnectProvider>);
