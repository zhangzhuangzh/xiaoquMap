// 腾讯/高德地图(GCJ-02)坐标转百度地图(BD-09)坐标
function qqMapTransBMap(lng, lat) {
  let x_pi = 3.14159265358979324 * 3000.0 / 180.0;
  let x = lng;
  let y = lat;
  let z = Math.sqrt(x * x + y * y) + 0.00002 * Math.sin(y * x_pi);
  let theta = Math.atan2(y, x) + 0.000003 * Math.cos(x * x_pi);
  let lngs = z * Math.cos(theta) + 0.0065;
  let lats = z * Math.sin(theta) + 0.006;
  return { lng: lngs, lat: lats };
}
// index.js
// 坐标转换工具：WGS-84 <-> GCJ-02 <-> BD-09
// BD-09 -> GCJ-02
function bd09ToGcj02(bd_lng, bd_lat) {
  var x = bd_lng - 0.0065;
  var y = bd_lat - 0.006;
  var z = Math.sqrt(x * x + y * y) - 0.00002 * Math.sin(y * Math.PI);
  var theta = Math.atan2(y, x) - 0.000003 * Math.cos(x * Math.PI);
  var gg_lng = z * Math.cos(theta);
  var gg_lat = z * Math.sin(theta);
  return [gg_lng, gg_lat];
}
function wgs84ToGcj02(lng, lat) {
  function outOfChina(lng, lat) {
    return (lng < 72.004 || lng > 137.8347) || (lat < 0.8293 || lat > 55.8271);
  }
  if (outOfChina(lng, lat)) return [lng, lat];
  var a = 6378245.0, ee = 0.00669342162296594323;
  var dLat = transformLat(lng - 105.0, lat - 35.0);
  var dLng = transformLng(lng - 105.0, lat - 35.0);
  var radLat = lat / 180.0 * Math.PI;
  var magic = Math.sin(radLat);
  magic = 1 - ee * magic * magic;
  var sqrtMagic = Math.sqrt(magic);
  dLat = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
  dLng = (dLng * 180.0) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
  var mgLat = lat + dLat;
  var mgLng = lng + dLng;
  return [mgLng, mgLat];
}
function transformLat(x, y) {
  var ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
  ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
  ret += (20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin(y / 3.0 * Math.PI)) * 2.0 / 3.0;
  ret += (160.0 * Math.sin(y / 12.0 * Math.PI) + 320 * Math.sin(y * Math.PI / 30.0)) * 2.0 / 3.0;
  return ret;
}
function transformLng(x, y) {
  var ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
  ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
  ret += (20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin(x / 3.0 * Math.PI)) * 2.0 / 3.0;
  ret += (150.0 * Math.sin(x / 12.0 * Math.PI) + 300.0 * Math.sin(x / 30.0 * Math.PI)) * 2.0 / 3.0;
  return ret;
}
function gcj02ToBd09(lng, lat) {
  var x = lng, y = lat;
  var z = Math.sqrt(x * x + y * y) + 0.00002 * Math.sin(y * Math.PI);
  var theta = Math.atan2(y, x) + 0.000003 * Math.cos(x * Math.PI);
  var bdLng = z * Math.cos(theta) + 0.0065;
  var bdLat = z * Math.sin(theta) + 0.006;
  return [bdLng, bdLat];
}
function wgs84ToBd09(lng, lat) {
  const [gcjLng, gcjLat] = wgs84ToGcj02(lng, lat);
  return gcj02ToBd09(gcjLng, gcjLat);
}
Page({
  data: {
    showTip: false,
    provinceCityList: [
      { name: "天津市", cities: ["天津市"] },
      { name: "北京市", cities: ["北京市"] },
      { name: "上海市", cities: ["上海市"] },
      { name: "重庆市", cities: ["重庆市"] },
      { name: "河北省", cities: ["石家庄市","唐山市","秦皇岛市","邯郸市","邢台市","保定市","张家口市","承德市","沧州市","廊坊市","衡水市"] },
      { name: "山西省", cities: ["太原市","大同市","阳泉市","长治市","晋城市","朔州市","晋中市","运城市","忻州市","临汾市","吕梁市"] },
      { name: "辽宁省", cities: ["沈阳市","大连市","鞍山市","抚顺市","本溪市","丹东市","锦州市","营口市","阜新市","辽阳市","盘锦市","铁岭市","朝阳市","葫芦岛市"] },
      { name: "吉林省", cities: ["长春市","吉林市","四平市","辽源市","通化市","白山市","松原市","白城市","延边朝鲜族自治州"] },
      { name: "黑龙江省", cities: ["哈尔滨市","齐齐哈尔市","鸡西市","鹤岗市","双鸭山市","大庆市","伊春市","佳木斯市","七台河市","牡丹江市","黑河市","绥化市","大兴安岭地区"] },
      { name: "江苏省", cities: ["南京市","无锡市","徐州市","常州市","苏州市","南通市","连云港市","淮安市","盐城市","扬州市","镇江市","泰州市","宿迁市"] },
      { name: "浙江省", cities: ["杭州市","宁波市","温州市","嘉兴市","湖州市","绍兴市","金华市","衢州市","舟山市","台州市","丽水市"] },
      { name: "安徽省", cities: ["合肥市","芜湖市","蚌埠市","淮南市","马鞍山市","淮北市","铜陵市","安庆市","黄山市","滁州市","阜阳市","宿州市","巢湖市","六安市","亳州市","池州市","宣城市"] },
      { name: "福建省", cities: ["福州市","厦门市","莆田市","三明市","泉州市","漳州市","南平市","龙岩市","宁德市"] },
      { name: "江西省", cities: ["南昌市","景德镇市","萍乡市","九江市","新余市","鹰潭市","赣州市","吉安市","宜春市","抚州市","上饶市"] },
      { name: "山东省", cities: ["济南市","青岛市","淄博市","枣庄市","东营市","烟台市","潍坊市","济宁市","泰安市","威海市","日照市","莱芜市","临沂市","德州市","聊城市","滨州市","菏泽市"] },
      { name: "河南省", cities: ["郑州市","开封市","洛阳市","平顶山市","安阳市","鹤壁市","新乡市","焦作市","濮阳市","许昌市","漯河市","三门峡市","南阳市","商丘市","信阳市","周口市","驻马店市","济源市"] },
      { name: "湖北省", cities: ["武汉市","黄石市","十堰市","宜昌市","襄阳市","鄂州市","荆门市","孝感市","荆州市","黄冈市","咸宁市","随州市","恩施土家族苗族自治州","仙桃市","潜江市","天门市","神农架林区"] },
      { name: "湖南省", cities: ["长沙市","株洲市","湘潭市","衡阳市","邵阳市","岳阳市","常德市","张家界市","益阳市","郴州市","永州市","怀化市","娄底市","湘西土家族苗族自治州"] },
      { name: "广东省", cities: ["广州市","韶关市","深圳市","珠海市","汕头市","佛山市","江门市","湛江市","茂名市","肇庆市","惠州市","梅州市","汕尾市","河源市","阳江市","清远市","东莞市","中山市","潮州市","揭阳市","云浮市"] },
      { name: "广西壮族自治区", cities: ["南宁市","柳州市","桂林市","梧州市","北海市","防城港市","钦州市","贵港市","玉林市","百色市","贺州市","河池市","来宾市","崇左市"] },
      { name: "海南省", cities: ["海口市","三亚市","三沙市","儋州市"] },
      { name: "四川省", cities: ["成都市","自贡市","攀枝花市","泸州市","德阳市","绵阳市","广元市","遂宁市","内江市","乐山市","南充市","眉山市","宜宾市","广安市","达州市","雅安市","巴中市","资阳市","阿坝藏族羌族自治州","甘孜藏族自治州","凉山彝族自治州"] },
      { name: "贵州省", cities: ["贵阳市","六盘水市","遵义市","安顺市","毕节市","铜仁市","黔西南布依族苗族自治州","黔东南苗族侗族自治州","黔南布依族苗族自治州"] },
      { name: "云南省", cities: ["昆明市","曲靖市","玉溪市","保山市","昭通市","丽江市","普洱市","临沧市","楚雄彝族自治州","红河哈尼族彝族自治州","文山壮族苗族自治州","西双版纳傣族自治州","大理白族自治州","德宏傣族景颇族自治州","怒江傈僳族自治州","迪庆藏族自治州"] },
      { name: "西藏自治区", cities: ["拉萨市","日喀则市","昌都市","林芝市","山南市","那曲市","阿里地区"] },
      { name: "陕西省", cities: ["西安市","铜川市","宝鸡市","咸阳市","渭南市","延安市","汉中市","榆林市","安康市","商洛市"] },
      { name: "甘肃省", cities: ["兰州市","嘉峪关市","金昌市","白银市","天水市","武威市","张掖市","平凉市","酒泉市","庆阳市","定西市","陇南市","临夏回族自治州","甘南藏族自治州"] },
      { name: "青海省", cities: ["西宁市","海东市","海北藏族自治州","黄南藏族自治州","海南藏族自治州","果洛藏族自治州","玉树藏族自治州","海西蒙古族藏族自治州"] },
      { name: "宁夏回族自治区", cities: ["银川市","石嘴山市","吴忠市","固原市","中卫市"] },
      { name: "新疆维吾尔自治区", cities: ["乌鲁木齐市","克拉玛依市","吐鲁番市","哈密市","昌吉回族自治州","博尔塔拉蒙古自治州","巴音郭楞蒙古自治州","阿克苏地区","克孜勒苏柯尔克孜自治州","喀什地区","和田地区","伊犁哈萨克自治州","塔城地区","阿勒泰地区","石河子市","阿拉尔市","图木舒克市","五家渠市"] },
      { name: "香港特别行政区", cities: ["香港岛","九龙","新界"] },
      { name: "澳门特别行政区", cities: ["澳门半岛","氹仔","路环"] },
      { name: "台湾省", cities: ["台北市","高雄市","台中市","台南市","新北市","基隆市","新竹市","嘉义市","新竹县","苗栗县","彰化县","南投县","云林县","嘉义县","屏东县","宜兰县","花莲县","台东县","澎湖县","金门县","连江县"] }
    ],
    provinceList: [],
    cityList: [],
    selectedProvince: "",
    selectedCity: "",
    provinceCityIndex: [0, 0],
    estateName: "",
    streetName: "",
    longitude: 117.10, // 默认天津
    latitude: 39.10,
    markers: [],
    powerList: [
      {
        title: '云托管',
        tip: '不限语言的全托管容器服务',
        showItem: false,
        item: []
      }
      // ...可继续添加其它能力项...
    ],
    searchResultList: [],
    showSearchResult: false,
    selectedSearchItem: null,
    selectedStreet: "",
  },

  onLoad: function() {
    wx.getLocation({
      type: 'wgs84',
      success: (res) => {
        // 打印原始定位坐标
        console.log('原始定位 WGS-84:', res.longitude, res.latitude);
        // 转换为GCJ-02用于微信地图组件
        const [gcjLng, gcjLat] = wgs84ToGcj02(res.longitude, res.latitude);
        console.log('转换后 GCJ-02:', gcjLng, gcjLat);
        // 再转为BD-09用于百度API
        const [bdLng, bdLat] = gcj02ToBd09(gcjLng, gcjLat);
        console.log('转换后 BD-09:', bdLng, bdLat);
        this.setData({
          longitude: gcjLng,
          latitude: gcjLat,
          markers: [{
            id: 1,
            longitude: gcjLng,
            latitude: gcjLat,
            title: '当前位置',
            width: 32,
            height: 32
          }],
        });
        this.currentLocation = {
          longitude: gcjLng,
          latitude: gcjLat
        };
        // 逆地理解析获取城市名（百度API需用BD-09坐标）
        wx.request({
          url: "https://api.map.baidu.com/reverse_geocoding/v3/",
          data: {
            ak: "xYWn15KPWWsG37Rsnd3M3NPWKlrf3RUJ",
            output: "json",
            location: `${bdLat},${bdLng}`
          },
          success: (geoRes) => {
            if (geoRes.data.status === 0 && geoRes.data.result && geoRes.data.result.addressComponent) {
              const addressComp = geoRes.data.result.addressComponent;
              const cityName = addressComp.city.replace(/市$/, "");
              // 新增：获取行政街道（town）字段
              const adminStreet = addressComp.town || "";
              // 查找城市在省市列表中的索引
              let provinceIdx = 0, cityIdx = 0;
              for (let i = 0; i < this.data.provinceCityList.length; i++) {
                const cities = this.data.provinceCityList[i].cities;
                const idx = cities.findIndex(c => c.replace(/市$/, "") === cityName);
                if (idx !== -1) {
                  provinceIdx = i;
                  cityIdx = idx;
                  break;
                }
              }
              const provinceList = this.data.provinceCityList.map(item => item.name);
              const cityList = this.data.provinceCityList[provinceIdx].cities;
              this.setData({
                provinceList,
                cityList,
                selectedProvince: provinceList[provinceIdx],
                selectedCity: cityList[cityIdx],
                provinceCityIndex: [provinceIdx, cityIdx],
                administrativeStreet: adminStreet // 新增：存储行政街道
              });
            }
          }
        });
      },
      fail: () => {
        wx.showToast({ title: "定位失败，已显示默认位置", icon: "none" });
        // 默认初始化省市
        const provinceList = this.data.provinceCityList.map(item => item.name);
        const cityList = this.data.provinceCityList[0].cities;
        this.setData({
          provinceList,
          cityList,
          selectedProvince: provinceList[0],
          selectedCity: cityList[0],
          provinceCityIndex: [0, 0]
        });
      }
    });
  },

  onProvinceCityChange: function(e) {
    const val = e.detail.value;
    const provinceIdx = val[0];
    const cityIdx = val[1];
    const province = this.data.provinceList[provinceIdx];
    const cityList = this.data.provinceCityList[provinceIdx].cities;
    const city = cityList[cityIdx] || cityList[0];
    this.setData({
      selectedProvince: province,
      cityList,
      selectedCity: city,
      provinceCityIndex: [provinceIdx, cityIdx]
    });
  },

  onProvinceCityColumnChange: function(e) {
    const column = e.detail.column;
    const value = e.detail.value;
    let provinceCityIndex = this.data.provinceCityIndex.slice();
    provinceCityIndex[column] = value;
    if (column === 0) {
      // 省份变化，更新城市列表并重置城市选择
      const cityList = this.data.provinceCityList[value].cities;
      provinceCityIndex[1] = 0;
      this.setData({
        cityList,
        provinceCityIndex,
      });
    } else {
      this.setData({
        provinceCityIndex,
      });
    }
  },

  onInputEstate: function(e) {
    this.setData({ 
      estateName: e.detail.value,
      showSearchResult: false,
      searchResultList: [],
      selectedSearchItem: null,
      selectedStreet: ""
    });
    // 防抖自动搜索
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
    }
    this.searchTimer = setTimeout(() => {
      this.onSearchEstate();
    }, 1000);
  },

  onInputStreet: function(e) {
    this.setData({ streetName: e.detail.value });
  },

  jumpPage(e) {
    const { type, page } = e.currentTarget.dataset;
    console.log("jump page", type, page)
    if (type) {
      wx.navigateTo({
        url: `/pages/example/index?envId=${this.data.selectedEnv?.envId}&type=${type}`,
      });
    } else {
      wx.navigateTo({
        url: `/pages/${page}/index?envId=${this.data.selectedEnv?.envId}`,
      });
    }
  },

  // 搜索时使用 selectedProvince 和 selectedCity
  onSearchEstate: function() {
    const estate = this.data.estateName;
    // 只在选中城市中搜索
    const region = this.data.selectedCity || "全国";
    if (!estate) {
      wx.showToast({ title: "请输入小区名称", icon: "none" });
      return;
    }
    wx.request({
      url: "https://api.map.baidu.com/place/v2/suggestion",
      data: {
        query: estate,
        region: region,
        city_limit: true, // 只在选中城市内搜索
        output: "json",
        ak: "xYWn15KPWWsG37Rsnd3M3NPWKlrf3RUJ"
        // 不传 location 字段
      },
      success: (res) => {
        if (res.data.status === 0 && res.data.result && res.data.result.length > 0) {
          this.setData({
            searchResultList: res.data.result,
            showSearchResult: true
          });
        } else {
          wx.showToast({ title: "未找到相关地址", icon: "none" });
        }
      },
      fail: () => {
        wx.showToast({ title: "地图服务异常", icon: "none" });
      },
    });
  },

  onSelectSearchResult: function(e) {
    const idx = e.currentTarget.dataset.index;
    const item = this.data.searchResultList[idx];
    // 只显示街道信息（去除省市等前缀）
    let streetOnly = "";
    if (item.address) {
      // 尝试去除省市区等前缀，只保留街道及后续信息
      // 常见格式：省市区/县/镇/街道/小区名
      // 取最后一个“区”或“县”或“市”或“镇”或“街道”后的内容
      const match = item.address.match(/(?:区|县|市|镇|街道)(.*)/);
      if (match && match[1]) {
        streetOnly = match[1].replace(/^\s*-\s*/, '').trim();
      } else {
        // 若无法匹配，直接用原始address
        streetOnly = item.address;
      }
    }
    // 获取选中项的经纬度信息并在地图中定位标记，并同步行政街道到输入框
    if (item.location && typeof item.location.lng === "number" && typeof item.location.lat === "number") {
      // 打印百度API原始坐标
      console.log('百度API返回 BD-09:', item.location.lng, item.location.lat);
      // BD-09转GCJ-02
      const [gcjLng, gcjLat] = bd09ToGcj02(item.location.lng, item.location.lat);
      console.log('转换后 GCJ-02:', gcjLng, gcjLat);
      // 新增：调用百度逆地理API获取行政街道
      wx.request({
        url: "https://api.map.baidu.com/reverse_geocoding/v3/",
        data: {
          ak: "xYWn15KPWWsG37Rsnd3M3NPWKlrf3RUJ",
          output: "json",
          location: `${item.location.lat},${item.location.lng}`
        },
        success: (geoRes) => {
          let adminStreet = "";
          if (geoRes.data.status === 0 && geoRes.data.result && geoRes.data.result.addressComponent) {
            const addressComp = geoRes.data.result.addressComponent;
            adminStreet = addressComp.town || "";
            console.log('百度逆地理API addressComponent:', addressComp);
          } else {
            console.warn('百度逆地理API未返回行政街道');
          }
          this.setData({
            selectedSearchItem: item,
            estateName: item.name,
            selectedStreet: item.address || "",
            streetName: adminStreet || item.administrativeStreet || streetOnly,
            longitude: gcjLng,
            latitude: gcjLat,
            markers: [{
              id: 1,
              longitude: gcjLng,
              latitude: gcjLat,
              title: item.name,
              width: 32,
              height: 32
            }],
            showSearchResult: false
          });
          console.log('地图赋值 GCJ-02:', gcjLng, gcjLat);
        },
        fail: (err) => {
          console.error('百度逆地理API请求失败', err);
          // 回退原逻辑
          this.setData({
            selectedSearchItem: item,
            estateName: item.name,
            selectedStreet: item.address || "",
            streetName: item.administrativeStreet || streetOnly,
            longitude: gcjLng,
            latitude: gcjLat,
            markers: [{
              id: 1,
              longitude: gcjLng,
              latitude: gcjLat,
              title: item.name,
              width: 32,
              height: 32
            }],
            showSearchResult: false
          });
        }
      });
    } else {
      wx.showToast({ title: "未能获取该小区经纬度", icon: "none" });
    }
  },

  onClickDatabase(powerList,selectedItem) {
    wx.showLoading({
      title: '',
    });
    // 假设需要上传当前地图坐标给后台（如数据库），自动转换为百度坐标
    const gcjLng = this.data.longitude;
    const gcjLat = this.data.latitude;
    const bdCoord = qqMapTransBMap(gcjLng, gcjLat);
    console.log('上传百度坐标:', bdCoord.lng, bdCoord.lat);
    wx.cloud
      .callFunction({
        name: 'quickstartFunctions',
        data: {
          type: 'createCollection',
          bdLongitude: bdCoord.lng,
          bdLatitude: bdCoord.lat
        },
      })
      .then((resp) => {
        if (resp.result.success) {
          this.setData({
            haveCreateCollection: true,
          });
        }
        selectedItem.showItem = !selectedItem.showItem;
        this.setData({
          powerList,
        });
        wx.hideLoading();
      })
      .catch((e) => {
        wx.hideLoading();
        const { errCode, errMsg } = e
       if (errMsg.includes('Environment not found')) {
          this.setData({
            showTip: true,
            title: "云开发环境未找到",
            content: "如果已经开通云开发，请检查环境ID与 `miniprogram/app.js` 中的 `env` 参数是否一致。"
          });
          return;
        }
        wx.showToast({ title: "操作失败，请重试", icon: "none" });
      });
  }
});