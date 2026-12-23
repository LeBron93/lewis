// 汽车之家净化：去广告/热搜词/热榜/猜你想选/销量榜，我的页精简，首页 tab 与功能按钮可选
const url = $request.url;
const arg = Object.assign({tab_mall:false,tab_hot:false,tab_chejiahao:false,tab_wanche:false,tab_follow:false,tab_live:false,tab_chengdu:false}, (typeof $argument === 'object' && $argument) ? $argument : {});
let body;
try { body = JSON.parse($response.body); } catch (e) { $done({}); throw e; }
const r = body.result || {};

function keepBySwitch(list, map, titleKey) {
  if (!Array.isArray(list)) return list;
  return list.filter(x => {
    const t = x[titleKey] || x.title || x.name || '';
    const k = map[t];
    if (!k) return true;
    return !(arg[k] === false || arg[k] === 'false' || arg[k] === 0);
  });
}

if (/news\/homenavigation/.test(url)) {
  const map = {'商城':'tab_mall','推荐':'tab_recommend','新车':'tab_newcar','原创':'tab_original','热榜':'tab_hot','视频':'tab_video','车家号':'tab_chejiahao','玩车':'tab_wanche','关注':'tab_follow','新能源':'tab_newenergy','直播':'tab_live','成都':'tab_chengdu'};
  (r.metalist || []).forEach(m => { m.list = keepBySwitch(m.list, map, 'title'); });
} else if (/news\/indexfunction/.test(url)) {
  const map = {'销量排行':'fn_sales','选新车':'fn_newcar','二手车':'fn_used','条件选车':'fn_filter','车型对比':'fn_compare','新车特卖':'fn_sale','我要卖车':'fn_sell','品牌空间':'fn_brand','加油/洗车':'fn_oil','新车上市':'fn_launch','车辆行情':'fn_price','汽车口碑':'fn_koubei','摩托车':'fn_moto','车友会':'fn_club','全部':'fn_all'};
  (r.components || []).forEach(c => {
    if (c.data) c.data.rcmtools = keepBySwitch(c.data.rcmtools, map, 'title');
  });
} else if (/news\/searchwords/.test(url)) {
  r.list = []; r.wordgroups = []; r.placeholder = '搜你想搜的';
} else if (/club\/index\/search_words/.test(url)) {
  r.list = [];
} else if (/search\/api\/middlepage\/simple/.test(url)) {
  r.brand = []; r.level = []; r.price = []; r.ranklist = [];
} else if (/news\/newsranklistv2/.test(url)) {
  r.hotranklist = [];
} else if (/news\/brandhotrank/.test(url)) {
  r.brandlist = [];
} else if (/shouye_v10\.0\.0\/news\/feed/.test(url)) {
  r.adlist = []; r.insertlist = []; r.searchhotword = '';
  if (Array.isArray(r.newslist)) r.newslist = r.newslist.filter(x => {
    const s = JSON.stringify(x);
    return !/广告|推广|换新四重礼/.test(s.slice(0, 2000)) || /cardtype":(10200|12800|15900|17100|15200)/.test(s);
  });
} else if (/news\/indexfocusimgs|news\/rcmfocusimgs/.test(url)) {
  if (Array.isArray(r.components)) r.components = [];
  if (Array.isArray(r.focusimglist)) r.focusimglist = [];
} else if (/usercenter\/get\/signinData/.test(url)) {
  r.signinShow = 0; r.daysSigninShow = 0; delete r.daysSigninData; delete r.signinData;
} else if (/usercenter\/get\/signinPop/.test(url)) {
  r.isShow = 0; r.isShowDaysSign = 0;
} else if (/carcard\/mycardv8/.test(url)) {
  r.nocaricons = []; r.nocarwelfare = null; r.newNoCarText = '';
} else if (/carcard\/mycardExtOperation/.test(url)) {
  Object.keys(r).forEach(k => { r[k] = null; });
} else if (/usercenter\/getservicecards/.test(url)) {
  r.icons = []; r.title = '';
} else if (/usercenter\/gethotactcards/.test(url)) {
  body.result = {};
} else if (/app-ops-product-api\/pageCard\/queryPageCardData/.test(url)) {
  r.cards = [];
} else if (/vip\/growth\/userright\/info/.test(url)) {
  body.result = {};
}
$done({ body: JSON.stringify(body) });
