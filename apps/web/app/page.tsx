'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase, configured } from '../lib/supabase';

type Listing = { id:string; title:string; description:string; price:number|null; listing_type:string; condition:string; city:string|null; governorate:string|null; created_at:string };
export default function Home() {
  const [items,setItems] = useState<Listing[]>([]);
  const [query,setQuery] = useState('');
  const [loading,setLoading] = useState(true);
  useEffect(()=>{ if(!configured){setLoading(false);return;} supabase.from('listings').select('id,title,description,price,listing_type,condition,city,governorate,created_at').eq('status','active').order('created_at',{ascending:false}).limit(30).then(({data})=>{setItems((data||[]) as Listing[]);setLoading(false);}); },[]);
  const filtered = items.filter(x=>x.title.toLowerCase().includes(query.toLowerCase()));
  return <main className="wrap">
    <header className="nav"><Link className="logo" href="/">فائض<span>.</span></Link><div className="row"><Link href="/login">تسجيل الدخول</Link><Link className="btn" href="/new">+ أضف إعلان</Link></div></header>
    <section className="hero"><h1>كل حاجة ليها قيمة عند حد تاني</h1><p className="muted">بيع، اشتري، بدّل، أو اعرض حاجة مجانًا — من مكان واحد.</p><div className="row"><input className="field" style={{maxWidth:440,margin:0}} placeholder="بتدور على إيه؟" value={query} onChange={e=>setQuery(e.target.value)}/><Link className="btn" href="/new">اعرض فائضك</Link></div></section>
    {!configured && <p className="error">اربط المشروع ببيانات Supabase من ملف البيئة لتظهر الإعلانات الحقيقية.</p>}
    <section className="section"><h2>أحدث الإعلانات</h2>{loading?<p>جاري التحميل...</p>:filtered.length===0?<p className="muted">مفيش إعلانات ظاهرة حاليًا. ابدأ بأول إعلان على فائض.</p>:<div className="grid">{filtered.map(x=><article className="card" key={x.id}><div className="muted">{x.governorate||'مصر'}{x.city?` • ${x.city}`:''}</div><h3>{x.title}</h3><p className="muted">{x.description.slice(0,100)}</p><div className="row"><span className="price">{x.listing_type==='free'?'مجاني':x.price!=null?`${x.price.toLocaleString('ar-EG')} ج.م`:'تبديل'}</span><span className="muted">{x.condition==='new'?'جديد':x.condition==='used'?'مستعمل':'فائض'}</span></div></article>)}</div>}</section>
    <footer className="muted">فائض FAID © {new Date().getFullYear()} — سوق إعادة الاستخدام والتبادل في مصر</footer>
  </main>;
}
