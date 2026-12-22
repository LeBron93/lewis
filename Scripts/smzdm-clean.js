let body=$response.body;try{let o=JSON.parse(body);if(o.data){delete o.data.xinren_fuli;o.data.featured_activitys=[];body=JSON.stringify(o);}}catch(e){}$done({body});
