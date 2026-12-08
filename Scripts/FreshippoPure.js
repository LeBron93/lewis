// 盒马页面精简：Surge JQ 规则的 Loon JS 等价实现
(function () {
  var url = $request.url;
  var body = $response.body;
  try {
    var obj = JSON.parse(body);
    var d = obj && obj.data;
    if (d && typeof d === 'object') {
      if (/queryindexpage/.test(url) && d.pageType === '1' && Array.isArray(d.scenes)) {
        d.scenes = d.scenes.filter(function (s) { return s && typeof s === 'object' && s.bizCode === 'three_row_circle'; });
      } else if (/querytabfeedstream/.test(url) && d.pageType === '5' && Array.isArray(d.scenes)) {
        d.scenes = d.scenes.filter(function (s) { return s && typeof s === 'object' && s.sceneType === '100028'; });
      } else if (/(querychannelpage|querysinglepage)/.test(url) && d.pageType === '216' && Array.isArray(d.scenes)) {
        var keep = ['shop_walk_top_picture', 'shop_walk_shop_util', 'shop_walk_bistro'];
        d.scenes = d.scenes.filter(function (s) { return s && typeof s === 'object' && keep.indexOf(s.bizCode) !== -1; });
      } else if (/querymypage/.test(url) && Array.isArray(d.scenes)) {
        var keepTypes = ['400029', '400005', '400010', '400002', '400004', '400015'];
        d.scenes = d.scenes.filter(function (s) { return s && typeof s === 'object' && keepTypes.indexOf(s.sceneType) !== -1; });
      } else if (/shopdecideapi/.test(url) && Array.isArray(d.groupList)) {
        var keepTabs = ['HOME', 'CLASSIFY', 'CART', 'MY'];
        d.groupList.forEach(function (g) {
          var tc = g && g.ext && g.ext.tabConfig;
          if (tc && typeof tc === 'object') {
            if (Array.isArray(tc.normalTabList)) tc.normalTabList = tc.normalTabList.filter(function (t) { return t && keepTabs.indexOf(t.code) !== -1; });
            if (Array.isArray(tc.normalTabListB)) tc.normalTabListB = tc.normalTabListB.filter(function (t) { return t && keepTabs.indexOf(t.code) !== -1; });
          }
        });
      }
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
})();
