// 40 条原站内置规则 + 10 条由官方原文单独确认/修正的规则
export const rules = [
 {
  "id": "rail-weight-max",
  "title": "单只体重上限15公斤",
  "description": "2026公开版对单只宠物设置15公斤上限。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "pet.weight.max",
  "condition": {
   "field": "weightKg",
   "operator": "gt",
   "value": 15
  },
  "action": "若超过上限，先联系承运方确认其他运输选择。",
  "severity": "block",
  "threshold": 15,
  "unit": "kg"
 },
 {
  "id": "rail-shoulder-max",
  "title": "肩高上限40厘米",
  "description": "需测量宠物肩高，不能只凭体型标签。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "pet.shoulder.max",
  "condition": {
   "field": "shoulderCm",
   "operator": "gt",
   "value": 40
  },
  "action": "肩高超出公开上限时暂停常规托运准备。",
  "severity": "block",
  "threshold": 40,
  "unit": "cm"
 },
 {
  "id": "rail-length-max",
  "title": "身长上限52厘米",
  "description": "按宠物实际身长核对公开尺寸要求。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "pet.length.max",
  "condition": {
   "field": "bodyLengthCm",
   "operator": "gt",
   "value": 52
  },
  "action": "身长超限时先向承运方核实。",
  "severity": "block",
  "threshold": 52,
  "unit": "cm"
 },
 {
  "id": "rail-domestic-cats-dogs",
  "title": "服务对象为家庭驯养猫犬",
  "description": "本服务不是其他动物的通用运输入口。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "pet.species.scope",
  "condition": {
   "field": "species",
   "operator": "not_in",
   "value": [
    "cat",
    "dog"
   ]
  },
  "action": "其他动物请直接咨询官方运输渠道。",
  "severity": "block"
 },
 {
  "id": "rail-together-count",
  "title": "一个人最多处理3只",
  "description": "同行 2 只 + 单独托运 1 只，合计 3 只；超过 3 只需要多位成人同行，证件要一起办。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "trip.together.count",
  "condition": {
   "all": [
    {
     "field": "mode",
     "operator": "eq",
     "value": "together"
    },
    {
     "field": "petCount",
     "operator": "gt",
     "value": 3
    }
   ]
  },
  "action": "超出数量先核实官方可办理方案。",
  "severity": "block"
 },
 {
  "id": "rail-alone-count",
  "title": "单独行每人每趟最多1只",
  "description": "宠物单独行与主人同行额度不同。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "trip.alone.count",
  "condition": {
   "all": [
    {
     "field": "mode",
     "operator": "eq",
     "value": "alone"
    },
    {
     "field": "petCount",
     "operator": "gt",
     "value": 1
    }
   ]
  },
  "action": "不要将同行额度用于宠物单独行。",
  "severity": "block"
 },
 {
  "id": "rail-together-booking",
  "title": "同行预约以官方窗口为准",
  "description": "2026年4月公开版区分当日12时前后最早可约日期。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "booking.together.window",
  "condition": {
   "field": "mode",
   "operator": "eq",
   "value": "together"
  },
  "action": "进入12306宠物托运查看本次可预约日期，未开放不等于无仓位。",
  "severity": "info",
  "window": {
   "beforeNoonEarliest": "次日",
   "afterNoonEarliest": "第三日",
   "cutoffLocalTime": "12:00",
   "timezone": "Asia/Shanghai"
  }
 },
 {
  "id": "rail-alone-booking",
  "title": "单独行提前2至5天预约",
  "description": "对应预约方式以官方当前界面为准。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408",
   "src-rail-20260701"
  ],
  "publishedAt": "2026-07-01",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "booking.alone.window",
  "condition": {
   "field": "mode",
   "operator": "eq",
   "value": "alone"
  },
  "action": "在官方12306或中铁快运入口检查预约。",
  "severity": "info",
  "window": {
   "minDays": 2,
   "maxDays": 5
  }
 },
 {
  "id": "rail-permit-required",
  "title": "交接时携带有效检疫证明",
  "description": "预约成功不代表材料已完成。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "document.permit.required",
  "condition": {
   "field": "permitStatus",
   "operator": "neq",
   "value": "ready"
  },
  "action": "确认属地办理点及材料；取得证明后检查实际有效期。",
  "severity": "warning"
 },
 {
  "id": "rail-separate-carriage",
  "title": "人宠同车也要分开运输",
  "description": "宠物置于专用箱与快运柜，不进入旅客座位空间。",
  "category": "station",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": "2026-04-08",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "station.separate.carriage",
  "condition": null,
  "action": "按营业部约定完成交接，不将宠物直接带入旅客客舱。",
  "severity": "info"
 },
 {
  "id": "rail-live-inventory",
  "title": "仓位与费用必须实时查询",
  "description": "本应用未接入铁路实时仓位或票价接口。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408",
   "src-rail-20260701"
  ],
  "publishedAt": "2026-07-01",
  "checkedAt": "2026-11-20",
  "status": "needs_confirmation",
  "ruleKey": "booking.live.required",
  "condition": null,
  "action": "在12306/中铁快运核实车次、区间、仓位和价格，再记录结果。",
  "severity": "warning"
 },
 {
  "id": "pet-age-15-weeks",
  "title": "15周龄是需关注的历史边界",
  "description": "2025承运说明为出生“不超过15周”，并非“不足15周”。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20250410"
  ],
  "publishedAt": "2025-04-10",
  "checkedAt": "2026-11-20",
  "status": "historical",
  "ruleKey": "pet.age.historical",
  "condition": {
   "field": "ageWeeks",
   "operator": "lte",
   "value": 15
  },
  "action": "暂停准备投入，核对当前铁路须知；以出生日期和出行日计算。",
  "severity": "warning",
  "threshold": 15,
  "unit": "weeks"
 },
 {
  "id": "pet-pregnancy",
  "title": "孕期状态需先核实",
  "description": "2025承运方公开说明列为不承运情形。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20250410"
  ],
  "publishedAt": "2025-04-10",
  "checkedAt": "2026-11-20",
  "status": "historical",
  "ruleKey": "pet.pregnancy.historical",
  "condition": {
   "field": "pregnant",
   "operator": "eq",
   "value": "yes"
  },
  "action": "先联系承运方与兽医，不输出符合承运条件。",
  "severity": "warning"
 },
 {
  "id": "pet-lactation",
  "title": "哺乳期独立于产后7天",
  "description": "不能把哺乳期缩短成只有分娩后7天。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20250410"
  ],
  "publishedAt": "2025-04-10",
  "checkedAt": "2026-11-20",
  "status": "historical",
  "ruleKey": "pet.lactation.historical",
  "condition": {
   "field": "lactating",
   "operator": "eq",
   "value": "yes"
  },
  "action": "先确认当前承运要求。",
  "severity": "warning"
 },
 {
  "id": "pet-postpartum",
  "title": "分娩后7天内需单独识别",
  "description": "该历史限制与哺乳期是两个条件。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20250410"
  ],
  "publishedAt": "2025-04-10",
  "checkedAt": "2026-11-20",
  "status": "historical",
  "ruleKey": "pet.postpartum.historical",
  "condition": {
   "field": "postpartumDays",
   "operator": "lte",
   "value": 7
  },
  "action": "按实际日期记录，并核实当前须知。",
  "severity": "warning"
 },
 {
  "id": "pet-unwell",
  "title": "不适状态不能由工具判断适运",
  "description": "公开规则要求健康；个体状态由兽医和承运方确认。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408",
   "src-rail-20250410"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "pet.health.review",
  "condition": {
   "field": "healthStatus",
   "operator": "neq",
   "value": "well"
  },
  "action": "出现不适、术后恢复或不确定情况时先咨询，不做诊断。",
  "severity": "warning"
 },
 {
  "id": "pet-protected-wild-cat",
  "title": "保护野生猫类不属于普通宠物托运",
  "description": "2025承运方说明排除国家保护动物范畴内的野生猫类。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20250410"
  ],
  "publishedAt": "2025-04-10",
  "checkedAt": "2026-11-20",
  "status": "historical",
  "ruleKey": "pet.wildcat.historical",
  "condition": {
   "field": "protectedWild",
   "operator": "eq",
   "value": "yes"
  },
  "action": "联系有管辖权机构，不按家庭宠物流程办理。",
  "severity": "warning"
 },
 {
  "id": "pet-restricted-dog",
  "title": "犬类品种及混种需核对",
  "description": "2025承运方说明涉及烈性犬及相应混种；当前名单需官方复核。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20250410"
  ],
  "publishedAt": "2025-04-10",
  "checkedAt": "2026-11-20",
  "status": "historical",
  "ruleKey": "pet.dogbreed.historical",
  "condition": {
   "field": "species",
   "operator": "eq",
   "value": "dog"
  },
  "action": "填具体品种及已知混种情况；未知不默认通过。",
  "severity": "warning"
 },
 {
  "id": "pet-shortnose-rail",
  "title": "短鼻类猫犬：需主动告知现场工作人员",
  "description": "官方问答原文：因短鼻类猫犬呼吸道较短，对运输过程中温湿度和呼吸条件要求较高，若托运的为短鼻类，请主动告知现场工作人员加以关注。这是告知义务，不是禁运；明确禁运短鼻的是航空公司，不能迁移到铁路。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-shortnose-qa"
  ],
  "publishedAt": "2026-09-01",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "pet.shortnose.rail.disclose",
  "condition": {
   "field": "shortNose",
   "operator": "eq",
   "value": "yes"
  },
  "action": "向本次中铁快运营业部核实；不套用航空禁令，也不默认允许。",
  "severity": "warning"
 },
 {
  "id": "air-shortnose",
  "title": "航空短鼻限制不能直接迁移高铁",
  "description": "南航页面对短鼻猫犬行李运输设限制。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "aviation",
  "sourceIds": [
   "src-csair-shortnose"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "pet.shortnose.aviation",
  "condition": null,
  "action": "仅供区分运输方式，不能作为高铁自动禁运依据。",
  "severity": "info"
 },
 {
  "id": "permit-local-jurisdiction",
  "title": "办证按宠物属地确认",
  "description": "出发车站所在区不自动等于检疫申报归属区。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-moa-quarantine",
   "src-sh-hongkou",
   "src-sh-crossdistrict"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "permit.jurisdiction",
  "condition": null,
  "action": "先填实际饲养/居住区，再确认对应受理机构。",
  "severity": "warning"
 },
 {
  "id": "permit-three-days",
  "title": "运输动物应提前3天申报检疫",
  "description": "《动物检疫管理办法》第八条要求运输动物提前三天向所在地动物卫生监督机构申报检疫；申报与出证时间分别核对。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-moa-quarantine",
   "src-bj-permit"
  ],
  "publishedAt": "2022-09-07",
  "checkedAt": "2026-11-25",
  "status": "published",
  "ruleKey": "permit.declare.window",
  "condition": null,
  "action": "按出发日倒推申报准备节点；具体现场检查、出证时间、证明起讫及有效期由受理机构确认。",
  "severity": "info",
  "window": {
   "leadDays": 3
  },
  "excerpt": "应当提前三天向所在地动物卫生监督机构申报检疫",
  "clause": "第八条第二款",
  "lawTitle": "动物检疫管理办法",
  "scopeText": "全国；运输动物、动物产品的检疫申报",
  "effectiveAt": "2022-12-01"
 },
 {
  "id": "changning-local-cat",
  "title": "长宁本地猫材料分支",
  "description": "公开指南列身份证明、区内居住材料、有效免疫材料、运载信息及现场检查。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-sh-changning"
  ],
  "publishedAt": "2026-02-14",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "permit.changning.cat.local",
  "condition": {
   "all": [
    {
     "field": "species",
     "operator": "eq",
     "value": "cat"
    },
    {
     "field": "originStatus",
     "operator": "eq",
     "value": "local"
    }
   ]
  },
  "action": "按长宁当前受理点确认该分支材料。",
  "severity": "info"
 },
 {
  "id": "changning-inbound-cat",
  "title": "长宁外地猫材料另行核对",
  "description": "公开指南要求居住相关材料、来源地检疫信息、运载信息及现场检查等。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-sh-changning"
  ],
  "publishedAt": "2026-02-14",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "permit.changning.cat.inbound",
  "condition": {
   "all": [
    {
     "field": "species",
     "operator": "eq",
     "value": "cat"
    },
    {
     "field": "originStatus",
     "operator": "eq",
     "value": "inbound"
    }
   ]
  },
  "action": "不要把本地猫材料直接套用于外地迁入情形。",
  "severity": "warning"
 },
 {
  "id": "changning-rabies-21",
  "title": "长宁免疫期为“超过21天”",
  "description": "这是长宁公开办证指引的地方要求，不能扩为全国铁路统一规则。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-sh-changning"
  ],
  "publishedAt": "2026-02-14",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "permit.changning.rabies.window",
  "condition": {
   "field": "rabiesElapsedDays",
   "operator": "lte",
   "value": 21
  },
  "action": "核对适用情形与当前口径；满21天与超过21天不等价。",
  "severity": "warning",
  "threshold": 21,
  "operator": "gt"
 },
 {
  "id": "changning-dog-materials",
  "title": "长宁犬材料分支",
  "description": "本地犬与外地犬要求有别，涉及登记/居住、免疫、抗体及来源资料。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-sh-changning"
  ],
  "publishedAt": "2026-02-14",
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "permit.changning.dog",
  "condition": {
   "field": "species",
   "operator": "eq",
   "value": "dog"
  },
  "action": "联系属地受理点确认完整材料，不沿用猫的清单。",
  "severity": "info"
 },
 {
  "id": "beijing-cat-materials",
  "title": "北京猫检疫材料按猫分支办理",
  "description": "2026版将猫与犬分别列项，不能统一套犬类免疫抗体清单。",
  "category": "permit",
  "city": "北京",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-bj-permit"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "permit.beijing.cat",
  "condition": {
   "field": "species",
   "operator": "eq",
   "value": "cat"
  },
  "action": "查看官方猫分支；代办、来源及特殊情形另核对。",
  "severity": "info"
 },
 {
  "id": "beijing-dog-materials",
  "title": "北京犬需核对免疫及抗体材料",
  "description": "2026指南对犬列有效免疫证明及免疫保护期内抗体报告。",
  "category": "permit",
  "city": "北京",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-bj-permit"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "published",
  "ruleKey": "permit.beijing.dog",
  "condition": {
   "field": "species",
   "operator": "eq",
   "value": "dog"
  },
  "action": "核对保护期、检测报告和对应区机构要求。",
  "severity": "info"
 },
 {
  "id": "crossdistrict-station",
  "title": "跨区办证与车站验收分两层",
  "description": "地方能签发不等于本次证明已获车站验收确认。",
  "category": "station",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-sh-crossdistrict",
   "src-rail-20260408"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "needs_confirmation",
  "ruleKey": "station.crossdistrict.check",
  "condition": null,
  "action": "确认签发归属后，再核对本次证明种类、起讫、日期及承运要求。",
  "severity": "warning"
 },
 {
  "id": "station-handover-time",
  "title": "到站按官方订单约定时间交接",
  "description": "不能将旧攻略到站时间当作所有车站统一口径。",
  "category": "station",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20260408"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "needs_confirmation",
  "ruleKey": "station.handover.appointment",
  "condition": null,
  "action": "查看预约订单或联系对应营业部确认交接地点与时间。",
  "severity": "warning"
 },
 {
  "id": "pet-unknown-breed",
  "title": "品种未知时保留待确认",
  "description": "未知、混种和别名需要明确记录，不能自动补成普通猫犬。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-rail-20250410"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-20",
  "status": "needs_confirmation",
  "ruleKey": "pet.breed.unknown",
  "condition": {
   "field": "breed",
   "operator": "in",
   "value": [
    "",
    "unknown",
    "不确定"
   ]
  },
  "action": "补充已知名称；不要仅用照片推断血统。",
  "severity": "warning"
 },
 {
  "id": "permit-carry-changning-cat",
  "title": "上海长宁区猫检疫携带资料清单",
  "description": "长宁公开指引区分本地猫与外地来源猫；没有确认来源情形时，分支材料保留条件提示。具体受理时间不沿用春节值班表。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "petType": "cat",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-changning"
  ],
  "publishedAt": "2026-02-14",
  "checkedAt": "2026-11-25",
  "status": "published",
  "ruleKey": "permit.carry.documents",
  "guideNote": "长宁公开指引区分本地猫与外地来源猫；没有确认来源情形时，分支材料保留条件提示。具体受理时间不沿用春节值班表。",
  "materials": [
   {
    "id": "identity",
    "title": "身份证",
    "detail": "长宁指引列有效身份证明，需带原件及复印件。",
    "label": "本区公开指引列明"
   },
   {
    "id": "residence",
    "title": "居住证明",
    "detail": "长宁猫办理分支列本区居住相关证明，需原件及复印件。可先备租房合同／居住证／房产证，认可种类请提前向受理点确认。",
    "label": "容易漏带 · 指引列明",
    "important": true
   },
   {
    "id": "vaccination",
    "title": "宠物疫苗本／狂犬免疫证明",
    "detail": "本地猫分支列有效期内的狂犬免疫证明，需原件及复印件；外地来源猫按对应分支核对材料。",
    "label": "本地猫分支列明",
    "conditional": true
   },
   {
    "id": "journey",
    "title": "本次车次与出发日期",
    "detail": "长宁指引列已确定的运载信息和日期；携带你这一趟的车次／订单资料，并核对如何填写。",
    "label": "本区公开指引列明"
   },
   {
    "id": "origin-permit",
    "title": "来源地检疫证明或编号",
    "detail": "长宁外地来源猫犬分支列入沪时来源地签发的检疫证明或编号。是否属于该情形、如何提交，先向受理点确认。",
    "label": "外地来源时核对",
    "conditional": true
   }
  ]
 },
 {
  "id": "permit-carry-changning-dog",
  "title": "上海长宁区犬检疫携带资料清单",
  "description": "长宁本地犬、外地来源犬分支不同。养犬登记、居住材料与来源证明按适用分支核对，不能直接套用猫的清单。",
  "category": "permit",
  "city": "上海",
  "district": "长宁区",
  "petType": "dog",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-changning"
  ],
  "publishedAt": "2026-02-14",
  "checkedAt": "2026-11-25",
  "status": "published",
  "ruleKey": "permit.carry.documents",
  "guideNote": "长宁本地犬、外地来源犬分支不同。养犬登记、居住材料与来源证明按适用分支核对，不能直接套用猫的清单。",
  "materials": [
   {
    "id": "identity",
    "title": "身份证",
    "detail": "长宁指引列有效身份证明，需带原件及复印件。",
    "label": "本区公开指引列明"
   },
   {
    "id": "residence",
    "title": "居住证明",
    "detail": "外地来源犬分支列本区居住相关证明及原件、复印件；租房合同／居住证／房产证等是否认可，先问受理点。",
    "label": "容易漏带 · 外地犬分支",
    "important": true,
    "conditional": true
   },
   {
    "id": "vaccination",
    "title": "宠物疫苗本／狂犬免疫证明",
    "detail": "长宁犬办理分支列有效狂犬免疫证明，需原件及复印件。",
    "label": "本区公开指引列明"
   },
   {
    "id": "journey",
    "title": "本次车次与出发日期",
    "detail": "长宁指引列已确定的运载信息和日期；携带你这一趟的车次／订单资料，并核对如何填写。",
    "label": "本区公开指引列明"
   },
   {
    "id": "dog-registration",
    "title": "养犬登记证",
    "detail": "本地犬分支要求登记在长宁区且有效的养犬登记证，并备原件及复印件。",
    "label": "本地犬分支列明",
    "conditional": true
   },
   {
    "id": "rabies-antibody",
    "title": "狂犬病免疫抗体检测报告",
    "detail": "犬办理分支列免疫有效保护期内出具的合格抗体检测报告，需原件及复印件。",
    "label": "本区公开指引列明"
   },
   {
    "id": "origin-permit",
    "title": "来源地检疫证明或编号",
    "detail": "长宁外地来源猫犬分支列入沪时来源地签发的检疫证明或编号。是否属于该情形、如何提交，先向受理点确认。",
    "label": "外地来源时核对",
    "conditional": true
   }
  ]
 },
 {
  "id": "permit-carry-putuo-cat",
  "title": "上海普陀区猫检疫携带资料清单",
  "description": "按普陀2025-02-13公开指引列项；医院检查报告和官方检疫证明是两份材料，有效期分开核对。具体材料、检查点与出证安排在本次办理前确认。",
  "category": "permit",
  "city": "上海",
  "district": "普陀区",
  "petType": "cat",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-25",
  "status": "published",
  "ruleKey": "permit.carry.documents",
  "guideNote": "按普陀2025-02-13公开指引列项；医院检查报告和官方检疫证明是两份材料，有效期分开核对。具体材料、检查点与出证安排在本次办理前确认。",
  "materials": [
   {
    "id": "identity",
    "title": "身份证（或适用的有效身份证件）",
    "detail": "普陀公开指引列申请人身份证或护照；原件、复印要求向窗口核对。",
    "label": "本区公开指引列明"
   },
   {
    "id": "residence",
    "title": "居住证明",
    "detail": "普陀指引举例：房产证、户口本、租赁合同、学生证等。居住证等其他材料是否认可，请先确认；不是要求把所有种类都带齐。",
    "label": "容易漏带 · 指引列明",
    "important": true
   },
   {
    "id": "vaccination",
    "title": "宠物疫苗本／有效免疫证明",
    "detail": "猫分支列狂犬病、猫瘟免疫证明；犬分支列狂犬病等犬类免疫证明。按你家宠物核对记录、有效期及出具机构资质。",
    "label": "本区公开指引列明"
   },
   {
    "id": "journey",
    "title": "本次车次／运输信息",
    "detail": "普陀指引要求明确运载方式，并提供火车车次等交通工具号。",
    "label": "本区公开指引列明"
   },
   {
    "id": "health-report",
    "title": "医院健康检查／疫病筛查报告",
    "detail": "普陀2025年指引列《出区境动物健康状况及免疫情况报告书》，并列该报告有效期14天。当前检查机构、流程与报告期限仍须确认；该报告不是检疫证明。",
    "label": "本区公开指引列明"
   }
  ]
 },
 {
  "id": "permit-carry-putuo-dog",
  "title": "上海普陀区犬检疫携带资料清单",
  "description": "按普陀2025-02-13公开指引列项；医院检查报告和官方检疫证明是两份材料，有效期分开核对。具体材料、检查点与出证安排在本次办理前确认。",
  "category": "permit",
  "city": "上海",
  "district": "普陀区",
  "petType": "dog",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-25",
  "status": "published",
  "ruleKey": "permit.carry.documents",
  "guideNote": "按普陀2025-02-13公开指引列项；医院检查报告和官方检疫证明是两份材料，有效期分开核对。具体材料、检查点与出证安排在本次办理前确认。",
  "materials": [
   {
    "id": "identity",
    "title": "身份证（或适用的有效身份证件）",
    "detail": "普陀公开指引列申请人身份证或护照；原件、复印要求向窗口核对。",
    "label": "本区公开指引列明"
   },
   {
    "id": "residence",
    "title": "居住证明",
    "detail": "普陀指引举例：房产证、户口本、租赁合同、学生证等。居住证等其他材料是否认可，请先确认；不是要求把所有种类都带齐。",
    "label": "容易漏带 · 指引列明",
    "important": true
   },
   {
    "id": "vaccination",
    "title": "宠物疫苗本／有效免疫证明",
    "detail": "猫分支列狂犬病、猫瘟免疫证明；犬分支列狂犬病等犬类免疫证明。按你家宠物核对记录、有效期及出具机构资质。",
    "label": "本区公开指引列明"
   },
   {
    "id": "journey",
    "title": "本次车次／运输信息",
    "detail": "普陀指引要求明确运载方式，并提供火车车次等交通工具号。",
    "label": "本区公开指引列明"
   },
   {
    "id": "health-report",
    "title": "医院健康检查／疫病筛查报告",
    "detail": "普陀2025年指引列《出区境动物健康状况及免疫情况报告书》，并列该报告有效期14天。当前检查机构、流程与报告期限仍须确认；该报告不是检疫证明。",
    "label": "本区公开指引列明"
   },
   {
    "id": "dog-registration",
    "title": "养犬登记证",
    "detail": "普陀公开指引列犬的养犬登记证；猫不需要这一项。",
    "label": "本区公开指引列明"
   },
   {
    "id": "rabies-antibody",
    "title": "狂犬病免疫抗体检测报告",
    "detail": "普陀犬分支列有效保护期内的合格抗体检测报告，猫不需要此抗体报告；提前确认检测与出报告安排。",
    "label": "本区公开指引列明"
   }
  ]
 },
 {
  "id": "permit-carry-beijing-cat",
  "title": "北京猫检疫携带资料清单",
  "description": "北京按犬、猫分别列材料。身份证和居住证明保留为出门准备提醒，具体本区居住材料、是否需额外检查报告，先向受理点核对。",
  "category": "permit",
  "city": "北京",
  "district": null,
  "petType": "cat",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-bj-permit"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-25",
  "status": "published",
  "ruleKey": "permit.carry.documents",
  "guideNote": "北京按犬、猫分别列材料。身份证和居住证明保留为出门准备提醒，具体本区居住材料、是否需额外检查报告，先向受理点核对。",
  "materials": [
   {
    "id": "application",
    "title": "检疫申报单",
    "detail": "北京2026版犬猫产地检疫指南列检疫申报单，按所在区的入口或现场要求填报。",
    "label": "本区公开指引列明"
   },
   {
    "id": "vaccination",
    "title": "宠物疫苗本／已有免疫记录",
    "detail": "可随身带已有记录备用。北京2026版普通猫材料分支未将犬的狂犬免疫证明与抗体报告列为同样必交项目，是否补充按所在区核对。",
    "label": "随身备用 · 猫犬分开核对"
   },
   {
    "id": "delegate",
    "title": "委托书（请人代办时）",
    "detail": "北京2026版指南明确代为申报应出具委托书；同时核对代办人证件要求。",
    "label": "仅代办时",
    "conditional": true
   },
   {
    "id": "origin-permit",
    "title": "原始检疫证明与完整进出场记录",
    "detail": "集贸市场继续运输、展示演出比赛后再运输等特定情形另列这些材料；普通家庭携宠不自动套用。",
    "label": "仅相应来源／用途情形",
    "conditional": true
   }
  ]
 },
 {
  "id": "permit-carry-beijing-dog",
  "title": "北京犬检疫携带资料清单",
  "description": "北京按犬、猫分别列材料。身份证和居住证明保留为出门准备提醒，具体本区居住材料、是否需额外检查报告，先向受理点核对。",
  "category": "permit",
  "city": "北京",
  "district": null,
  "petType": "dog",
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-bj-permit"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-25",
  "status": "published",
  "ruleKey": "permit.carry.documents",
  "guideNote": "北京按犬、猫分别列材料。身份证和居住证明保留为出门准备提醒，具体本区居住材料、是否需额外检查报告，先向受理点核对。",
  "materials": [
   {
    "id": "application",
    "title": "检疫申报单",
    "detail": "北京2026版犬猫产地检疫指南列检疫申报单，按所在区的入口或现场要求填报。",
    "label": "本区公开指引列明"
   },
   {
    "id": "vaccination",
    "title": "宠物疫苗本／有效狂犬免疫证明",
    "detail": "北京犬分支列有效期内狂犬免疫证明；按窗口要求带原件。",
    "label": "本区公开指引列明"
   },
   {
    "id": "rabies-antibody",
    "title": "狂犬病免疫抗体检测报告",
    "detail": "北京犬分支列免疫有效保护期内出具的免疫抗体检测报告原件，检测须合格。",
    "label": "本区公开指引列明"
   },
   {
    "id": "delegate",
    "title": "委托书（请人代办时）",
    "detail": "北京2026版指南明确代为申报应出具委托书；同时核对代办人证件要求。",
    "label": "仅代办时",
    "conditional": true
   },
   {
    "id": "origin-permit",
    "title": "原始检疫证明与完整进出场记录",
    "detail": "集贸市场继续运输、展示演出比赛后再运输等特定情形另列这些材料；普通家庭携宠不自动套用。",
    "label": "仅相应来源／用途情形",
    "conditional": true
   }
  ]
 },
 {
  "id": "permit-validity-actual-document",
  "title": "有效期限与目的地以本次证明载明为准",
  "description": "动物检疫管理办法第四十六条要求按证明载明的目的地运输，并在规定时间内到达。不能仅核对出发日，也不能由城市名称自动推算有效截止日。",
  "category": "permit",
  "city": "全国",
  "sourceIds": [
   "src-moa-quarantine"
  ],
  "publishedAt": "2022-09-07",
  "checkedAt": "2026-11-25",
  "status": "published",
  "transportMode": "domestic_transport",
  "ruleKey": "permit.validity.actual"
 },
 {
  "id": "permit-validity-shanghai-reference",
  "title": "上海各区公开表述有差异，先核对签发内容",
  "description": "长宁2026年指南列“最长7天”，普陀2025年跨省动物A证指引列“不超过5天”。这些是对应区和版本的公开表述，不能直接作为你这张证明的有效期；请按签发内容和本次受理确认安排。",
  "category": "permit",
  "city": "上海",
  "sourceIds": [
   "src-sh-changning",
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-25",
  "status": "published",
  "transportMode": "domestic_transport",
  "ruleKey": "permit.validity.reference",
  "automaticExpiryCalculation": false
 },
 {
  "id": "permit-validity-hz-gongshu-historical",
  "title": "杭州拱墅：5天是历史采访参考",
  "description": "2024-01-12杭州网采访曾提到拱墅办理点的检疫证明有效期5天、需在期内抵达。该采访尚未按当前受理口径复核，不作为杭州全市现行统一期限。",
  "category": "permit",
  "city": "杭州",
  "district": "拱墅区",
  "sourceIds": [
   "src-hz-gongshu-20240112"
  ],
  "publishedAt": "2024-01-12",
  "checkedAt": "2026-11-25",
  "status": "historical",
  "transportMode": "domestic_transport",
  "ruleKey": "permit.validity.reference",
  "automaticExpiryCalculation": false
 },
 {
  "id": "permit-validity-a5",
  "title": "动物A证（跨省）不超过5天，B证24小时",
  "description": "浦东与普陀两处官方原文一致：跨省调运的动物A证有效期最长5天、自出证当日计算；市内B证24小时。长宁旧表述的7天与此冲突，按5天排期。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-pudong-guide",
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.validity.a5"
 },
 {
  "id": "permit-cat-no-antibody",
  "title": "猫不需要狂犬抗体检测报告",
  "description": "浦东与普陀都明确：猫只需狂犬免疫且在保护期内，不需要抗体检测报告；犬才需要。检测本身要10-14天。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-pudong-guide",
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.cat.antibody.none"
 },
 {
  "id": "permit-rabies-window",
  "title": "免疫接种后超过21天、未满1年",
  "description": "普陀原文表述：免疫记录须显示接种后距离申报超过21天但未满一年。长宁另列21天门槛，与之吻合。刚打针当天办不了。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.rabies.window"
 },
 {
  "id": "permit-cat-vaccines",
  "title": "上海猫的免疫证明需含狂犬病与猫瘟",
  "description": "普陀原文：猫包括狂犬病、猫泛白细胞减少症（猫瘟）；犬包括狂犬病、犬瘟热、犬细小病毒、犬传染性肝炎。长宁只写狂犬，按两苗准备最稳。",
  "category": "permit",
  "city": "上海",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.cat.vaccines"
 },
 {
  "id": "permit-free",
  "title": "出具检疫证明与健康报告书均不收费",
  "description": "浦东写明“收费标准为免费”；普陀写明出具报告书与检疫证明均不收取费用。遇到收费要核实。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-pudong-guide",
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.fee.none"
 },
 {
  "id": "permit-local-jurisdiction-sh",
  "title": "动物检疫实行属地管理，不受理跨区申报",
  "description": "浦东原文：只受理浦东新区境内的动物检疫工作，不受理跨区域申报。其他区遵循同一属地原则，按饲养地所属区办理。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-pudong-guide"
  ],
  "publishedAt": "2024-01-23",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.jurisdiction.local"
 },
 {
  "id": "permit-exhibition-15days",
  "title": "展览、演出、比赛用途提前15天申报",
  "description": "一网通办申请期限：出售、运输动物及供屠宰、继续饲养的动物提前3天；参加展览、演出和比赛的动物提前15天；合法捕获野生动物的在捕获后3天内申报。",
  "category": "permit",
  "city": "全国",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-zwdt-虹口区"
  ],
  "publishedAt": null,
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.declare.exhibition"
 },
 {
  "id": "permit-paperless-scope",
  "title": "无纸化A证只覆盖五省，发往京沪要纸质版",
  "description": "自2025年1月1日起，上海出具的动物A证发往安徽、江苏、浙江、山东、河南为无纸化；发往其他省市纸质与无纸化并行，需要纸质版须提前与办理人员说明。出证后货主与承运人收到短信，并须按规定做落地报告。",
  "category": "permit",
  "city": "上海",
  "district": null,
  "transportMode": "domestic_transport",
  "sourceIds": [
   "src-sh-putuo-pet-permit"
  ],
  "publishedAt": "2025-02-13",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "permit.paperless.scope"
 },
 {
  "id": "rail-size-includes-crate",
  "title": "体型上限含运输箱",
  "description": "单只体重≤15kg、肩高≤40cm、身长≤52cm，均按含运输箱计算。箱体本身占尺寸，等于对宠物净尺寸要求更严。",
  "category": "railway",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-sh-crossdistrict"
  ],
  "publishedAt": "2026-04-10",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "pet.size.includes.crate"
 },
 {
  "id": "rail-ban-list",
  "title": "禁运：烈性犬、怀孕、3月龄以下幼宠",
  "description": "2026年4月官方口径：宠物范围仅限家庭驯养猫犬；烈性犬、怀孕宠物、3月龄以下幼宠禁止托运。短鼻猫犬在铁路公开文本中未列禁运，明确限制只见于航空公司规则。",
  "category": "breed",
  "city": "全国",
  "district": null,
  "transportMode": "high_speed_rail",
  "sourceIds": [
   "src-sh-crossdistrict"
  ],
  "publishedAt": "2026-04-10",
  "checkedAt": "2026-11-26",
  "status": "published",
  "ruleKey": "pet.ban.list"
 }
];
