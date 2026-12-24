import React,{useEffect,useState} from 'react';
import {SafeAreaView,View,Text,TextInput,Pressable,FlatList,StyleSheet,Alert} from 'react-native';
import {createClient} from '@supabase/supabase-js';
import {StatusBar} from 'expo-status-bar';
const url=process.env.EXPO_PUBLIC_SUPABASE_URL||'';
const key=process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY||'';
const supabase=createClient(url||'https://placeholder.supabase.co',key||'placeholder');
type Item={id:string;title:string;description:string;price:number|null;listing_type:string;governorate:string|null;city:string|null};
export default function App(){
 const [items,setItems]=useState<Item[]>([]),[title,setTitle]=useState(''),[description,setDescription]=useState(''),[price,setPrice]=useState('');
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[notice,setNotice]=useState(''); 
 const ready=Boolean(url&&key);
 async function load(){if(!ready)return;const {data,error}=await supabase.from('listings').select('id,title,description,price,listing_type,governorate,city').eq('status','active').order('created_at',{ascending:false}).limit(40);if(error)setNotice(error.message);else setItems((data||[]) as Item[]);}
 useEffect(()=>{load();},[]);
 async function login(){if(!ready){Alert.alert('إعداد ناقص','أضف متغيرات Supabase في ملف .env');return;}const {error}=await supabase.auth.signInWithPassword({email,password});setNotice(error?.message||'تم تسجيل الدخول');}
 async function publish(){if(!ready){Alert.alert('إعداد ناقص','أضف متغيرات Supabase في ملف .env');return;}const {data:{user}}=await supabase.auth.getUser();if(!user){setNotice('سجّل الدخول بالبريد أولًا.');return;}const {error}=await supabase.from('listings').insert({owner_id:user.id,title,description,price:Number(price||0),listing_type:'sale',condition:'used',status:'active'});setNotice(error?.message||'تم النشر');if(!error){setTitle('');setDescription('');setPrice('');load();}}
 return <SafeAreaView style={s.screen}><StatusBar style="dark"/><FlatList data={items} keyExtractor={x=>x.id} ListHeaderComponent={<View>
  <Text style={s.logo}>فائض<Text style={{color:'#F5B94C'}}>.</Text></Text><Text style={s.tag}>كل حاجة ليها قيمة عند حد تاني</Text>
  {!ready&&<Text style={s.warning}>اربط التطبيق بمشروع Supabase لإظهار البيانات الحقيقية.</Text>}
  <Text style={s.heading}>تسجيل الدخول بالبريد</Text><TextInput style={s.input} placeholder="البريد الإلكتروني" autoCapitalize="none" value={email} onChangeText={setEmail}/><TextInput style={s.input} placeholder="كلمة المرور" secureTextEntry value={password} onChangeText={setPassword}/><Pressable style={s.button} onPress={login}><Text style={s.buttonText}>دخول</Text></Pressable>
  <Text style={s.heading}>أضف إعلان للبيع</Text><TextInput style={s.input} placeholder="عنوان الإعلان" value={title} onChangeText={setTitle}/><TextInput style={s.input} placeholder="وصف مختصر" value={description} onChangeText={setDescription}/><TextInput style={s.input} placeholder="السعر بالجنيه" keyboardType="numeric" value={price} onChangeText={setPrice}/><Pressable style={s.button} onPress={publish}><Text style={s.buttonText}>نشر الإعلان</Text></Pressable>
  <Text style={s.heading}>أحدث الإعلانات</Text>{notice?<Text style={s.notice}>{notice}</Text>:null}
 </View>} renderItem={({item})=><View style={s.card}><Text style={s.itemTitle}>{item.title}</Text><Text style={s.muted}>{item.description}</Text><Text style={s.price}>{item.listing_type==='free'?'مجاني':`${item.price??'تبديل'} ج.م`}</Text><Text style={s.muted}>{[item.governorate,item.city].filter(Boolean).join(' • ')}</Text></View>} ListEmptyComponent={<Text style={s.muted}>لا توجد إعلانات بعد.</Text>} contentContainerStyle={{padding:18}}/></SafeAreaView>
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:'#F5F5F2'},logo:{fontSize:34,fontWeight:'800',color:'#173C32',textAlign:'right'},tag:{color:'#687A73',textAlign:'right',marginBottom:20},heading:{fontSize:20,fontWeight:'800',color:'#173C32',textAlign:'right',marginTop:22,marginBottom:8},input:{backgroundColor:'white',borderWidth:1,borderColor:'#D8DFDA',borderRadius:12,padding:12,marginBottom:9,textAlign:'right'},button:{backgroundColor:'#F5B94C',padding:13,borderRadius:12,alignItems:'center',marginBottom:8},buttonText:{fontWeight:'800',color:'#173C32'},card:{backgroundColor:'white',padding:16,borderRadius:16,marginTop:12,borderWidth:1,borderColor:'#E5E9E5'},itemTitle:{fontWeight:'800',fontSize:18,textAlign:'right',color:'#173C32'},muted:{color:'#687A73',textAlign:'right',marginTop:5},price:{fontWeight:'800',color:'#173C32',fontSize:17,textAlign:'right',marginTop:8},warning:{color:'#A32929',textAlign:'right',marginVertical:10},notice:{color:'#17613C',textAlign:'right',marginVertical:8}})
