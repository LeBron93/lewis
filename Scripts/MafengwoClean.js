const arg=(typeof $argument==='object'&&$argument)?$argument:{};
const url=$request.url;let body=$response.body;
try{const j=JSON.parse(body);
 if(url.includes('discovery/get_header')){
  const map={'关注':'tab_follow','发现':'tab_find','成都':'tab_city'};
  if(j.data&&Array.isArray(j.data.top_tab_list)){j.data.top_tab_list=j.data.top_tab_list.filter(t=>arg[map[t.name]]!==false);if(j.data.top_tab_list[0])j.data.top_tab_id=j.data.top_tab_list[0].id;}
 }
 if(url.includes('search/get_shortcut')){
  if(j.data&&Array.isArray(j.data.tab_list))j.data.tab_list=j.data.tab_list.filter(t=>!false);
 }
 const clean=o=>{if(Array.isArray(o))return o.filter(x=>!(x&&(x.is_ad===1||x.is_ad===true||x.ad_info||x.type==='ad'))).map(clean);if(o&&typeof o==='object'){for(const k in o)o[k]=clean(o[k]);}return o;};
 body=JSON.stringify(clean(j));
}catch(e){}
$done({body});
