const url=$request.url;let body=$response.body;
try{const j=JSON.parse(body);
 if(url.includes('advertisement')||url.includes('recommendation/hub')||url.includes('hot_keywords')||url.includes('media/launch')||url.includes('member_card')||url.includes('marketing/homepage')||url.includes('marketing/scenes/hub')||url.includes('coupon/indexes')||url.includes('flashsale')||url.includes('recommendation')){j.data=Array.isArray(j.data)?[]:{};}
 else if(url.includes('scenes/v6/layout')&&j.data&&j.data.containers){j.data.containers.forEach(c=>{c.components=(c.components||[]).filter(x=>x.component_name==='shopping_cart_entry'||[5,50,100].includes(x.component_type));});}
 body=JSON.stringify(j);
}catch(e){}
$done({body});
