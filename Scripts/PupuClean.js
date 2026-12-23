const url=$request.url;let body=$response.body;
try{const j=JSON.parse(body);
 const bad=/惊喜|神券|领券|秒杀|热招|招聘|广告/;
 const clean=o=>{if(Array.isArray(o))return o.filter(x=>!(x&&typeof x==='object'&&bad.test(JSON.stringify(x).slice(0,2000))&&x.component_name!=='shopping_cart_entry')).map(clean);if(o&&typeof o==='object'){for(const k in o)o[k]=clean(o[k]);}return o;};
 if(url.includes('scenes/v6/layout')||url.includes('member_card')||url.includes('search'))body=JSON.stringify(clean(j));
}catch(e){}
$done({body});
