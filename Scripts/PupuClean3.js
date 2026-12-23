const url=$request.url;let body=$response.body;
try{const j=JSON.parse(body);
 if(url.includes('advertisement')||url.includes('recommendation/hub')||url.includes('hot_keywords')||url.includes('media/launch')||url.includes('member_card')){j.data=Array.isArray(j.data)?[]:{};}
 else{const bad=/惊喜|神券|领券|秒杀|热招|招聘/;
 const clean=o=>{if(Array.isArray(o))return o.filter(x=>!(x&&typeof x==='object'&&bad.test(JSON.stringify(x).slice(0,2000)))).map(clean);if(o&&typeof o==='object'){for(const k in o)o[k]=clean(o[k]);}return o;};
 clean(j);}
 body=JSON.stringify(j);
}catch(e){}
$done({body});
