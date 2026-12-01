// 47 条来自原站内置资料库 + 31 条来自单独的官方原文检索（一网通办 16 区 / 青浦街镇 / 嘉定多点）
export const locations = [
 {
  "id": "loc-sh-pudong",
  "title": "浦东新区城市管理综合行政执法局农业执法大队动物检疫申报点",
  "description": "已匹配浦东官方答复中的办理点；公开网页已核对，当前受理时间及本次猫咪材料尚待电话确认。",
  "category": "permit",
  "city": "上海",
  "district": "浦东新区",
  "address": "上海市浦东新区唐镇繁昌路56号4号楼104室",
  "phone": "021-58594873",
  "hours": null,
  "status": "historical",
  "notes": "按实际饲养地匹配浦东申报点，不按虹桥站所在区改办。地址来自2025-08-11官方答复，未电话确认。",
  "locationRole": "declaration_point",
  "publishedAt": "2025-08-11",
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-pudong"
  ]
 },
 {
  "id": "loc-sh-changning",
  "title": "长宁区动物检疫申报点",
  "description": "官方搬迁公告与2026年指南指向新渔东路办理点；春节值班时段不用于当前安排。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "address": "上海市长宁区新渔东路186—188号1楼",
  "phone": "021-62388023",
  "hours": "周一至周五 09:00-11:00 / 13:30-16:30",
  "status": "verified",
  "notes": "2025-09-04 官方搬迁公告确认现址；电话 021-62388023 与旧址一致。zwdt 页面仍显示泉口路 88 号，属未同步。",
  "locationRole": "declaration_point",
  "publishedAt": "2026-02-14",
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-changning-location",
   "src-sh-zwdt-长宁区"
  ]
 },
 {
  "id": "loc-sh-hongkou",
  "title": "虹口区动物检疫合格证申报点",
  "description": "出发前请联系确认当前受理范围、时间与材料。",
  "category": "permit",
  "city": "上海",
  "district": "虹口区",
  "address": "三河路338号",
  "phone": "021-25657574",
  "hours": null,
  "status": "published",
  "notes": "出发前请联系确认当前受理范围、时间与材料。",
  "locationRole": "declaration_point",
  "publishedAt": "2026-01-08",
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-hongkou"
  ]
 },
 {
  "id": "loc-station-hongqiao",
  "title": "上海虹桥站中铁快运营业部",
  "description": "官方通用规则要求前往出发站中铁快运营业部；本轮未核实虹桥当前具体地址、入口或营业时间。请由95572联系确认，勿凭空导航。",
  "category": "station",
  "city": "上海",
  "district": null,
  "address": null,
  "phone": "95572",
  "hours": null,
  "status": "needs_confirmation",
  "notes": "官方通用规则要求前往出发站中铁快运营业部；本轮未核实虹桥当前具体地址、入口或营业时间。请由95572联系确认，勿凭空导航。",
  "locationRole": "station",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-rail-20260408"
  ]
 },
 {
  "id": "loc-station-beijingnan",
  "title": "北京南站中铁快运营业部",
  "description": "具体交接入口、时间及材料验收仍需营业部确认；未取得实时仓位。",
  "category": "station",
  "city": "北京",
  "district": null,
  "address": null,
  "phone": "95572",
  "hours": null,
  "status": "needs_confirmation",
  "notes": "具体交接入口、时间及材料验收仍需营业部确认；未取得实时仓位。",
  "locationRole": "station",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-rail-20260408"
  ]
 },
 {
  "id": "loc-bj-dongcheng",
  "title": "东城区动物卫生监督所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "东城区",
  "address": "东城区王家园胡同37号院1号楼",
  "phone": "010-64005129",
  "hours": "上午：9：00-11：30，下午：13：30-17：00，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-xicheng",
  "title": "西城区动物卫生监督所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "西城区",
  "address": "西城区白纸坊西街17号院9号楼一层底商",
  "phone": "010-66182420",
  "hours": "上午：9：00-11：50，下午：13：30-17：30，法定节假日、休息日除外",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-shijingshan",
  "title": "石景山区动物卫生监督所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "石景山区",
  "address": "石景山区体育场南路6号院1号楼",
  "phone": "010-68872489",
  "hours": "上午：9：00-12：00，下午：14：00-17：30（法定节假日、休息日提前联系）",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-chaoyang",
  "title": "朝阳区动植物疫病预防控制中心",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "朝阳区",
  "address": "朝阳区星火东路将台洼甲5号",
  "phone": "010-84594042",
  "hours": "上午：9：00-11：30，下午：13：30-17：00，节假日无休",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-haidian",
  "title": "海淀区农业综合执法大队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "海淀区",
  "address": "海淀区东北旺南路29号首农蓝海中心B座716A室",
  "phone": "010-82785158",
  "hours": "工作日上午：9:00-11：30，下午：14：00-17：00",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-fengtai",
  "title": "丰台区农业综合执法大队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "丰台区",
  "address": "丰台区程庄路北里18号",
  "phone": "010-63892496 / 010-63848343",
  "hours": "上午：9：00-11：30，下午：13：30-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-mentougou",
  "title": "门头沟区农业综合执法大队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "门头沟区",
  "address": "门头沟区石龙北路33号农林大厦配楼",
  "phone": "010-69842425",
  "hours": "上午：9：00-11：30，下午：13：30-17：00，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-tongzhou",
  "title": "北京市通州区农业综合执法大队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "通州区",
  "address": "通州区设计小镇智汇园22号楼410",
  "phone": "010-61513672",
  "hours": "上午：9：00-11：30，下午：13：30-17：00，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-fangshan",
  "title": "琉璃河官方兽医室",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "房山区",
  "address": "房山区琉璃河镇李庄村琉璃河综合检查站南200米路东",
  "phone": "010-89389803",
  "hours": "上午：9：00-11：30，下午：13：30-17：30",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-fangshan-2",
  "title": "西潞官方兽医室",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "房山区",
  "address": "房山区西潞街道金光路1号",
  "phone": "010-61351304",
  "hours": "上午：9：00-11：30，下午：13：30-17：30",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-fangshan-3",
  "title": "大石窝官方兽医室",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "房山区",
  "address": "房山区大石窝镇动物防疫站院内",
  "phone": "010-61385177",
  "hours": "上午：9：00-11：30，下午：13：30-17：30",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-fangshan-4",
  "title": "佛子庄官方兽医室",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "房山区",
  "address": "房山区西潞街道金光路1号",
  "phone": "010-61351304",
  "hours": "上午：9：00-11：30，下午：13：30-17：30",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-shunyi",
  "title": "顺义区农业综合执法大队一分队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "顺义区",
  "address": "顺义区赵全营镇原兽医卫生防检站",
  "phone": "010-69441556",
  "hours": "上午：9:00-12：00，下午：13：00-17：00，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-shunyi-2",
  "title": "顺义区农业综合执法大队二分队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "顺义区",
  "address": "顺义区府前西街3号",
  "phone": "010-69441776",
  "hours": "上午：9:00-12：00，下午：13：00-17：01，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-shunyi-3",
  "title": "顺义区农业综合执法大队三分队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "顺义区",
  "address": "顺义区杨镇农业服务中心",
  "phone": "010-69441559",
  "hours": "上午：9:00-12：00，下午：13：00-17：02，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-shunyi-4",
  "title": "顺义区农业综合执法大队四分队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "顺义区",
  "address": "顺义区木林镇原兽医卫生防检站",
  "phone": "010-69441553",
  "hours": "上午：9:00-12：00，下午：13：00-17：03，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-shunyi-5",
  "title": "顺义区农业综合执法大队五分队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "顺义区",
  "address": "顺义区张镇、大孙各庄镇原兽医卫生防检站",
  "phone": "010-69441661",
  "hours": "上午：9:00-12：00，下午：13：00-17：04，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-daxing",
  "title": "大兴区农业综合执法大队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "大兴区",
  "address": "大兴区永华南里甲15号楼11层1104室",
  "phone": "010-81298392",
  "hours": "工作日上午：9：00-11：30，下午：13：30-18：00  （法定节假日、休息日提前预约）",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-changping",
  "title": "昌平区农业综合执法大队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "昌平区",
  "address": "昌平区新储路18号院",
  "phone": "010-89708172",
  "hours": "上午：8：30-11：30，下午：14：00-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-pinggu",
  "title": "平谷区峪口官方兽医室",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "平谷区",
  "address": "平谷区峪口镇峪口村",
  "phone": "010-61902836",
  "hours": "24小时",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-pinggu-2",
  "title": "平谷区东高村官方兽医室",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "平谷区",
  "address": "平谷区东高村镇侯家庄村",
  "phone": "010-89921139",
  "hours": "24小时",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-pinggu-3",
  "title": "平谷区南独乐河官方兽医室",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "平谷区",
  "address": "平谷区南独乐河镇南独乐河村",
  "phone": "010-60926357",
  "hours": "24小时",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-huairou",
  "title": "北京市怀柔区农业综合执法大队",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "怀柔区",
  "address": "北京市怀柔区府前西街1号院1号楼1801室",
  "phone": "010-69659780",
  "hours": "上午：8：30-11：30，下午：13：30-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-huairou-2",
  "title": "北京市怀柔区农业农村局雁栖所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "怀柔区",
  "address": "北京市怀柔区范崎路雁栖派出所东侧",
  "phone": "010-61642515",
  "hours": "上午：8：30-11：30，下午：13：30-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-huairou-3",
  "title": "北京市怀柔区农业农村局杨宋所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "怀柔区",
  "address": "北京市怀柔区杨宋镇张自口村北辰路27号",
  "phone": "010-61675061",
  "hours": "上午：8：30-11：30，下午：13：30-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-huairou-4",
  "title": "北京市怀柔区农业农村局城区所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "怀柔区",
  "address": "北京市怀柔区东关二区233号",
  "phone": "010-51593026",
  "hours": "上午：8：30-11：30，下午：13：30-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-huairou-5",
  "title": "北京市怀柔区农业农村局汤河口所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "怀柔区",
  "address": "北京市怀柔区汤河口镇汤河口村东",
  "phone": "010-89671697",
  "hours": "上午：8：30-11：30，下午：13：30-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-bj-huairou-6",
  "title": "北京市怀柔区农业农村局桥梓所",
  "description": "北京市2026版官方检疫申报点名录已列明本机构。请按实际饲养地确认受理范围与当前预约安排。",
  "category": "permit",
  "city": "北京",
  "district": "怀柔区",
  "address": "北京市怀柔区桥梓镇前桥梓村东",
  "phone": "010-69676976",
  "hours": "上午：8：30-11：30，下午：13：30-17：30，法定节假日、休息日提前预约",
  "status": "published",
  "notes": "该信息为官方网页核对，未完成电话确认。部分乡镇地址精度有限；请先问清所属受理点、门牌及当日安排，再导航。名录未标注单独发布日期。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-bj-directory"
  ]
 },
 {
  "id": "loc-sh-jiading-industrial",
  "title": "嘉定区工业区动物检疫申报点",
  "description": "上海一网通办公开申报点；请先确认本次家庭猫犬是否由此受理及所需材料。",
  "category": "permit",
  "city": "上海",
  "district": "嘉定区",
  "address": "上海市嘉定区菊园新区嘉唐公路596号4幢1楼办公室101室",
  "phone": "021-59961210",
  "hours": "10月至次年4月：工作日08:30—11:00、13:00—16:30；5月至9月下午13:30—17:00。节假日除外，当前安排电话确认。",
  "status": "published",
  "notes": "同区多个申报点按职责和实际受理范围确认，不能仅按距离选择。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-jiading-declaration"
  ]
 },
 {
  "id": "loc-sh-jiading-anting",
  "title": "嘉定区安亭动物检疫申报点",
  "description": "上海一网通办公开申报点；请先确认本次家庭猫犬是否由此受理及所需材料。",
  "category": "permit",
  "city": "上海",
  "district": "嘉定区",
  "address": "上海市嘉定区安亭镇宝安公路4523号1楼办公室101室",
  "phone": "021-69991051",
  "hours": "10月至次年4月：工作日08:30—11:00、13:00—16:30；5月至9月下午13:30—17:00。节假日除外，当前安排电话确认。",
  "status": "published",
  "notes": "同区多个申报点按职责和实际受理范围确认，不能仅按距离选择。",
  "locationRole": "declaration_point",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-jiading-declaration"
  ]
 },
 {
  "id": "loc-sh-huangpu-consultation",
  "title": "黄浦区市场监督管理局（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "黄浦区",
  "address": null,
  "phone": "021-63151590",
  "hours": "工作日09:00—11:00、13:30—16:30",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-xuhui-consultation",
  "title": "徐汇区市场监督管理局（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "徐汇区",
  "address": null,
  "phone": "021-24092222 转3980",
  "hours": "工作日08:30—11:30、13:30—17:00",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-jingan-consultation",
  "title": "静安区市场监督管理局（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "静安区",
  "address": null,
  "phone": "021-56351201",
  "hours": "工作日08:30—11:00、13:30—16:30",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-putuo-consultation",
  "title": "普陀区市场监督管理局（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "普陀区",
  "address": null,
  "phone": "021-52564588 转7325",
  "hours": "工作日08:30—11:30、13:30—17:00",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-yangpu-consultation",
  "title": "杨浦区市场监督管理局（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "杨浦区",
  "address": null,
  "phone": "021-55491861",
  "hours": "工作日08:30—11:30、14:00—17:00",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-minhang-consultation",
  "title": "闵行区农业农村委员会执法大队（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "闵行区",
  "address": null,
  "phone": "021-64907106 / 021-54283152",
  "hours": "工作日08:30—11:00、13:00—16:30；夏季时段见原文",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-baoshan-consultation",
  "title": "宝山区农业农村委员会执法大队（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "宝山区",
  "address": null,
  "phone": "021-56450560",
  "hours": "周一至周六08:30—11:30、13:00—17:00",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-fengxian-consultation",
  "title": "奉贤区农业农村委员会执法大队（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "奉贤区",
  "address": null,
  "phone": "021-67112512",
  "hours": "工作日08:30—11:00、13:00—16:30",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-songjiang-consultation",
  "title": "松江区农业农村委员会执法大队（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "松江区",
  "address": null,
  "phone": "021-67835122 / 021-67835123",
  "hours": "工作日08:30—11:00、13:00—16:30",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-jinshan-consultation",
  "title": "金山区农业农村委员会执法大队（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "金山区",
  "address": null,
  "phone": "021-67322196 / 021-67322187",
  "hours": "工作日08:30—11:00、13:30—16:30",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-qingpu-consultation",
  "title": "青浦区农业农村委员会执法大队（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": null,
  "phone": "021-69714407",
  "hours": "工作日08:30—11:30、13:00—17:00；夏季时段见原文",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "loc-sh-chongming-consultation",
  "title": "崇明区农业农村委员会执法大队（动物检疫咨询）",
  "description": "官方已公布检疫咨询电话；现场受理地址尚未核实，请先通过此号码确认具体申报点。",
  "category": "permit",
  "city": "上海",
  "district": "崇明区",
  "address": null,
  "phone": "021-69623621",
  "hours": "工作日08:30—11:15、13:00—16:30；夏季时段见原文",
  "status": "historical",
  "notes": "来源内容更新于2025-07-20；这是咨询机构，不把普通办公地点当作宠物现场受理点。",
  "locationRole": "consultation",
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "sourceIds": [
   "src-sh-quarantine-hotlines"
  ]
 },
 {
  "id": "v3-31",
  "title": "嘉定区农业农村委执法大队（本部）",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "嘉定区",
  "address": "上海市嘉定区新成路街道新成路881号 12号楼 1楼办公室 101室",
  "phone": "021-59924818",
  "hours": "同上",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-嘉定区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-32",
  "title": "嘉定区动物检疫申报点（工业区/外冈/华亭/徐行 四点同址）",
  "description": "四点同址不同号，按饲养地所属街镇选号",
  "category": "permit",
  "city": "上海",
  "district": "嘉定区",
  "address": "上海市嘉定区菊园新区嘉唐公路596号 4幢 1楼办公室 101室",
  "phone": "工业区 021-59961210｜外冈 021-59503229｜华亭 021-59971807｜徐行 021-59555216",
  "hours": "5/1–9/30 08:30-11:00 / 13:30-17:00；10/1–4/30 08:30-11:00 / 13:00-16:30",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-嘉定区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "四点同址不同号，按饲养地所属街镇选号｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-33",
  "title": "安亭动物检疫申报点",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "嘉定区",
  "address": "上海市嘉定区安亭镇宝安公路4523号 1楼办公室 101室",
  "phone": "021-69991051",
  "hours": "同上",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-嘉定区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-34",
  "title": "奉贤区政务服务中心 产业服务大厅",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "奉贤区",
  "address": "上海市奉贤区南桥镇望园南路1529弄 1-3号 C幢2楼 产业服务大厅 C201-C215号窗口",
  "phone": "021-67112610 / 021-67182481",
  "hours": "周一至周五 08:30-11:30 / 13:00-17:00",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-奉贤区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-35",
  "title": "宝山区农业农村委执法大队 检疫申报点",
  "description": "与名录咨询号 021-56450560 不同，以本窗口号为准",
  "category": "permit",
  "city": "上海",
  "district": "宝山区",
  "address": "上海市宝山区杨行镇铁山路1050号 2号楼 执法大队 121室（检疫申报点）",
  "phone": "021-36513512 / 021-56450861",
  "hours": "周一至周五 08:30-11:30 / 13:30-17:00",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-宝山区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "与名录咨询号 021-56450560 不同，以本窗口号为准｜办结/预约：2 个工作日",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-36",
  "title": "崇明区政务服务中心 综合事务服务区",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "崇明区",
  "address": "上海市崇明区城桥镇翠竹路1501号 1楼 综窗6号-29号",
  "phone": "021-69623647",
  "hours": "周一至周五 08:30-11:30 / 13:00-17:00",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-崇明区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-37",
  "title": "徐汇区动物检疫受理窗口",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "徐汇区",
  "address": "上海市徐汇区漕河泾街道南宁路969号 徐汇区政务服务中心 一楼法人事项综合受理大厅 A01-A18号窗口",
  "phone": "021-58910910",
  "hours": "周一至周五 09:00-16:30（中午不休息）",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-徐汇区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-38",
  "title": "普陀区政务服务中心 综合服务大厅窗口",
  "description": "开证前须先到申普宠物医院普陀分院体检出14天报告书",
  "category": "permit",
  "city": "上海",
  "district": "普陀区",
  "address": "上海市普陀区长风新村街道同普路602号 普陀区政务服务中心 一楼综合服务大厅 A01-A26号窗口",
  "phone": "021-22234500 / 021-52564588转7325",
  "hours": "周一至周五 09:00-11:30 / 13:30-16:30",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-普陀区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "开证前须先到申普宠物医院普陀分院体检出14天报告书｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-39",
  "title": "杨浦区检疫报检窗口（双阳路）",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "杨浦区",
  "address": "上海市杨浦区延吉新村街道双阳路297号 102室 1号窗口（检疫报检）",
  "phone": "021-55491861",
  "hours": "周一至周五 08:30-11:30 / 14:00-17:00",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-杨浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-40",
  "title": "松江区政务服务中心 综合窗口",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "松江区",
  "address": "上海市松江区永丰街道松礼路81号 政务服务中心 2楼 sj042-sj046号窗口",
  "phone": "021-67835123 / 021-67835122",
  "hours": "周一至周五 08:45-11:30 / 13:00-16:30",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-松江区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：—",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-42",
  "title": "浦东新区动物检疫（全区通办·全程网办）",
  "description": "属地管理，只受理浦东境内动物；猫无需抗体报告；A证≤5天，B证24小时",
  "category": "permit",
  "city": "上海",
  "district": "浦东新区",
  "address": "上海市浦东新区惠南镇城南路1366号 政务服务中心惠南分中心 1-13号窗口（全程网办，不在窗口办理）",
  "phone": "021-58594873",
  "hours": "周一至周日 09:00-17:00（法定节假日除外，中午不休息）",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-浦东新区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "属地管理，只受理浦东境内动物；猫无需抗体报告；A证≤5天，B证24小时｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-44",
  "title": "虹口区政务服务中心 综合受理大厅",
  "description": "与名录'三河路338号 / 021-25657574'两套并存",
  "category": "permit",
  "city": "上海",
  "district": "虹口区",
  "address": "上海市虹口区嘉兴路街道三河路59号 二楼 综合受理大厅 A5-A10号窗口",
  "phone": "021-31079758",
  "hours": "周一至周五 08:30-16:30（11:30-12:30 仅咨询）",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-虹口区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "与名录'三河路338号 / 021-25657574'两套并存｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-45",
  "title": "金山区政务服务中心 D区 / 执法大队动物检疫科",
  "description": "两处可选",
  "category": "permit",
  "city": "上海",
  "district": "金山区",
  "address": "①山阳镇龙山路555号 政务服务中心二楼 D区 01-08号窗口；②朱泾镇人民路39号 执法大队动物检疫科",
  "phone": "021-57922208",
  "hours": "周一至周五 08:30-11:30 / 13:00-17:00",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-金山区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "两处可选｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-47",
  "title": "长宁区动物检疫申报点（zwdt 页面旧址）",
  "description": "与官方搬迁公告冲突；一网通办办事页未同步，按旧址保留作对照。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "address": "上海市长宁区新泾镇泉口路88号 长宁区动物检疫申报点 1号窗口",
  "phone": "021-62388023",
  "hours": "周一至周五 09:00-11:00 / 13:30-16:30",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-长宁区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "historical",
  "notes": "⚠ 一网通办办事页仍写此地址，但 2025-09-04 官方搬迁公告已迁址（见现址那条）。判定为页面未同步，仅留作对照。",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-48",
  "title": "闵行区农业农村委执法大队 动物检疫窗口",
  "description": "邮编 201108",
  "category": "permit",
  "city": "上海",
  "district": "闵行区",
  "address": "上海市闵行区颛桥镇沪闵路2633号（地铁5号线北桥站附近）5号楼 103室",
  "phone": "021-54283152 / 021-64907106",
  "hours": "9/16–6/14 工作日 08:30-11:30 / 13:00-16:30；6/15–9/13 下午 13:30-16:30",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-闵行区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "邮编 201108｜办结/预约：提前至少 3 个工作日预约",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-49",
  "title": "静安区彭浦市场监督管理所 1号窗口",
  "description": "",
  "category": "permit",
  "city": "上海",
  "district": "静安区",
  "address": "上海市静安区彭浦镇灵石路731号 彭浦市场监督管理所 1号窗口",
  "phone": "021-56351201",
  "hours": "周一至周五 08:30-11:30 / 13:30-17:00（取号 8:15-11:15 / 13:15-16:30）",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-静安区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-50",
  "title": "黄浦区动物检疫受理窗口（市场监管一所）",
  "description": "2018年'申普宠物医院徐家汇路565号'口径已被本窗口取代",
  "category": "permit",
  "city": "上海",
  "district": "黄浦区",
  "address": "上海市黄浦区打浦桥街道南塘浜路68号 市场监督管理局市场监督管理一所 4楼服务大厅 1号窗口",
  "phone": "021-63151590",
  "hours": "周一至周五 09:00-11:00 / 14:00-16:00",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-huangpu-2018"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "historical",
  "notes": "2018年'申普宠物医院徐家汇路565号'口径已被本窗口取代｜办结/预约：当场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-51",
  "title": "青浦区 华新镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区新凤北路205号",
  "phone": "021-59796720",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-52",
  "title": "青浦区 夏阳街道受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区青松路245号",
  "phone": "021-33861232",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-53",
  "title": "青浦区 徐泾镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区京华路蟠龙居委会三楼",
  "phone": "021-59760620",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-54",
  "title": "青浦区 朱家角镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区沈砖公路548号",
  "phone": "021-59240770",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-55",
  "title": "青浦区 白鹤镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区建屯路130号1号楼",
  "phone": "021-59211003",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-56",
  "title": "青浦区 盈浦街道受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区胜利路23号",
  "phone": "021-59733292",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-57",
  "title": "青浦区 练塘镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区朱枫公路3533弄9号",
  "phone": "021-59257375",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-58",
  "title": "青浦区 赵巷镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区赵中路69号",
  "phone": "021-59754587",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-59",
  "title": "青浦区 重固镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区福泉山路526号",
  "phone": "021-59781278",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-60",
  "title": "青浦区 金泽镇受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区金中路2号",
  "phone": "021-59261108",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-61",
  "title": "青浦区 香花桥街道受理点",
  "description": "青浦由街镇开证；来源 一网通办青浦办事页",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区新胜路1755号",
  "phone": "021-69730152",
  "hours": "随街镇作息，按街镇号确认",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦由街镇开证；来源 一网通办青浦办事页｜办结/预约：现场办结",
  "locationRole": "declaration_point"
 },
 {
  "id": "v3-62",
  "title": "申普宠物医院普陀分院（前置体检点）",
  "description": "出《出区境动物健康状况及免疫情况报告书》，14天有效，免费",
  "category": "permit",
  "city": "上海",
  "district": "普陀区",
  "address": "上海市普陀区大渡河路1501号 213-1至215室",
  "phone": null,
  "hours": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-普陀区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "出《出区境动物健康状况及免疫情况报告书》，14天有效，免费｜办结/预约：—",
  "locationRole": "clinic"
 },
 {
  "id": "v3-63",
  "title": "青浦区政务服务中心（仅咨询，由街镇开证）",
  "description": "青浦须到所属街镇受理点办证，见下 11 条",
  "category": "permit",
  "city": "上海",
  "district": "青浦区",
  "address": "上海市青浦区夏阳街道外青松公路6189号 政务服务中心二楼 K1-12号窗口（仅咨询）",
  "phone": "021-69714407",
  "hours": "9/14–6/14 08:30-11:30 / 13:00-17:00；6/15–9/14 下午 13:30-17:00",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-青浦区"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "verified",
  "notes": "青浦须到所属街镇受理点办证，见下 11 条｜办结/预约：现场办结",
  "locationRole": "consultation"
 },
 {
  "id": "v3-64",
  "title": "申普宠物医院（黄浦检疫申报场所·2018）",
  "description": "2018口径，已被南塘浜路68号取代，仅线索",
  "category": "permit",
  "city": "上海",
  "district": "黄浦区",
  "address": "上海市黄浦区徐家汇路565号",
  "phone": "021-53018000",
  "hours": "预约后按时前往",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-huangpu-2018"
  ],
  "publishedAt": null,
  "checkedAt": "D0+1",
  "status": "historical",
  "notes": "2018口径，已被南塘浜路68号取代，仅线索｜办结/预约：—",
  "locationRole": "declaration_point"
 }
];
