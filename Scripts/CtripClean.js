// 携程精简：首页信息流 / 搜索提示词热榜 / 底栏社区·行程·AI / 行程信息流 / 我的页面钱包及以下
// HAR 里没有首页/搜索/我的业务接口（只有 tripAds 等），故按内容关键词清理 m.ctrip.com 的 soa2 响应。
const arg = {};
try { String($argument || "").split("&").forEach(kv => { const [k, v] = kv.split("="); if (k) arg[k] = v !== "false"; }); } catch (e) {}
const on = k => arg[k] !== false;

const KEEP = /(机票|酒店|火车票|汽车票|船票|门票|旅游|度假|签证|租车|接送机|收藏|浏览历史|积分|优惠券|待付款|未出行|退款|售后|待点评|全部订单|常用信息|报销凭证|礼品卡|出行清单|购物车|扫一扫|签到|客服|设置|尊敬的会员|首页|消息|我的)/;
const MY_DROP = /(我的钱包|生意人贷|拿去花|信用贷|银行优惠|现金|返现|旅行足迹|老友亲情卡|加盟合作|我的发布|携程社区|有奖任务|新手福利|创作中心|立即参与|精选话题|查额度|最高可借|最高额度)/;
const SEARCH_DROP = /(热搜|热榜|热门搜索|搜索发现|猜你想搜|搜索提示|推荐搜索|大家都在搜|hot_?word|hot_?search|suggest|preset_?word)/i;
const FEED_DROP = /(信息流|猜你喜欢|为你推荐|精选推荐|热门推荐|旅行灵感|精选话题|话题|社区|笔记|攻略推荐|目的地推荐|feed|recommend|discover)/i;
const TAB_DROP = /^(社区|行程|AI|ai|智能助手|AI助手|小助手)$/;

function textOf(v, depth) {
  if (depth > 4 || v == null) return "";
  if (typeof v === "string") return v;
  if (typeof v !== "object") return "";
  let s = "";
  for (const k in v) {
    if (/^(title|name|label|text|desc|subtitle|tabName|moduleName|sectionTitle|type|code|key|id)$/i.test(k) && typeof v[k] === "string") s += " " + v[k];
    else if (depth < 2) s += " " + textOf(v[k], depth + 1);
    if (s.length > 600) break;
  }
  return s;
}
function nameOf(v) {
  if (!v || typeof v !== "object") return "";
  for (const k of ["tabName", "name", "title", "label", "text"]) if (typeof v[k] === "string") return v[k].trim();
  return "";
}

function clean(node, ctx) {
  if (Array.isArray(node)) {
    // 我的页面：钱包及以下整段截断（数组里出现「我的钱包」区块，后面的都不要）
    if (on("my")) {
      const idx = node.findIndex(it => /我的钱包/.test(textOf(it, 0)));
      if (idx >= 0) node = node.slice(0, idx);
    }
    const out = [];
    for (const item of node) {
      const t = textOf(item, 0);
      const nm = nameOf(item);
      if (on("tab") && TAB_DROP.test(nm)) continue;
      if (on("my") && MY_DROP.test(t) && (/我的钱包/.test(t) || !/(全部订单|常用信息|礼品卡|购物车)/.test(t))) continue;
      if (on("search") && ctx.search && SEARCH_DROP.test(t)) continue;
      if ((on("home") && ctx.home || on("trip") && ctx.trip) && FEED_DROP.test(t) && !KEEP.test(nm)) continue;
      out.push(clean(item, ctx));
    }
    return out;
  }
  if (node && typeof node === "object") {
    for (const k in node) {
      if (on("search") && ctx.search && SEARCH_DROP.test(k)) { delete node[k]; continue; }
      if ((on("home") && ctx.home || on("trip") && ctx.trip) && /^(feed|feedList|recommend|recommendList|discover|topicList|noteList|community)$/i.test(k)) { delete node[k]; continue; }
      if (on("my") && /^(wallet|myWallet|finance|loan|credit)$/i.test(k)) { delete node[k]; continue; }
      node[k] = clean(node[k], ctx);
    }
    return node;
  }
  return node;
}

try {
  const url = ($request && $request.url) || "";
  try { console.log("[CtripClean] start " + url.split("?")[0]); } catch (e) {}
  const body = $response && $response.body;
  if (!body || body.length < 2) { $done({}); }
  else {
    const obj = JSON.parse(body);
    const raw = body;
    const ctx = {
      search: /search|suggest|hot/i.test(url) || /热搜|热榜|猜你想搜|搜索发现/.test(raw),
      home: /home|index|main|discover|feed/i.test(url) || /猜你喜欢|旅行灵感|精选话题/.test(raw),
      trip: /trip|itinerary|journey|order/i.test(url),
    };
    // 只在命中目标内容时才改，避免动到预订等业务响应
    const hit = /我的钱包|旅行足迹|我的发布|热搜|热榜|猜你想搜|搜索发现|猜你喜欢|旅行灵感|精选话题|社区|行程/.test(raw) || ctx.search || ctx.home || /tab|config/i.test(url);
    try { console.log("[CtripClean] " + url.split("?")[0] + " len=" + raw.length + " hit=" + hit + " keys=" + Object.keys(obj).slice(0,8).join(",")); } catch (e) {}
    if (!hit) $done({});
    else $done({ body: JSON.stringify(clean(obj, ctx)) });
  }
} catch (e) { try { console.log("[CtripClean] error " + e); } catch (e2) {} $done({}); }
