'use client';
import { useState } from 'react';
import Link from 'next/link';
import { supabase, configured } from '../../lib/supabase';
export default function Login(){
 const [mode,setMode]=useState<'email'|'phone'>('email'),[action,setAction]=useState<'login'|'signup'>('signup');
 const [identity,setIdentity]=useState(''),[password,setPassword]=useState(''),[otp,setOtp]=useState(''),[sent,setSent]=useState(false),[message,setMessage]=useState('');
 async function submit(e:React.FormEvent){e.preventDefault();if(!configured){setMessage('أضف إعدادات Supabase أولًا.');return;}
  if(mode==='email'){
   const result=action==='signup'?await supabase.auth.signUp({email:identity,password}):await supabase.auth.signInWithPassword({email:identity,password});
   setMessage(result.error?.message||(action==='signup'?'تم إنشاء الحساب. راجع بريدك لتأكيده إذا كان تأكيد البريد مفعّلًا.':'تم تسجيل الدخول.'));
  } else if(!sent){const {error}=await supabase.auth.signInWithOtp({phone:identity});setMessage(error?.message||'تم إرسال رمز التحقق.');if(!error)setSent(true);}
  else {const {error}=await supabase.auth.verifyOtp({phone:identity,token:otp,type:'sms'});setMessage(error?.message||'تم التحقق وتسجيل الدخول.');}
 }
 return <main className="wrap"><Link className="logo" href="/">فائض<span>.</span></Link><section className="card" style={{maxWidth:480,margin:'50px auto'}}><h1>حسابك على فائض</h1><div className="row"><button type="button" className="btn secondary" onClick={()=>{setMode('email');setSent(false)}}>البريد الإلكتروني</button><button type="button" className="btn secondary" onClick={()=>{setMode('phone');setSent(false)}}>رقم الهاتف</button></div>{mode==='email'&&<div className="row" style={{marginTop:12}}><button type="button" className="btn secondary" onClick={()=>setAction('signup')}>إنشاء حساب</button><button type="button" className="btn secondary" onClick={()=>setAction('login')}>دخول</button></div>}<form onSubmit={submit}><label>{mode==='email'?'البريد الإلكتروني':'رقم الهاتف مع مفتاح الدولة'}</label><input className="field" required value={identity} onChange={e=>setIdentity(e.target.value)} placeholder={mode==='email'?'name@example.com':'+201xxxxxxxxx'}/>{mode==='email'&&<><label>كلمة المرور</label><input className="field" type="password" minLength={6} required value={password} onChange={e=>setPassword(e.target.value)}/></>}{mode==='phone'&&sent&&<><label>رمز التحقق</label><input className="field" required value={otp} onChange={e=>setOtp(e.target.value)} /></>}<button className="btn">{mode==='phone'?(sent?'تأكيد الرمز':'إرسال رمز التحقق'):(action==='signup'?'إنشاء حساب':'تسجيل الدخول')}</button></form><p className="muted">يتطلب تسجيل الهاتف تفعيل SMS Provider في Supabase. وقد يتطلب البريد إعداد SMTP.</p><p>{message}</p></section></main>
}
