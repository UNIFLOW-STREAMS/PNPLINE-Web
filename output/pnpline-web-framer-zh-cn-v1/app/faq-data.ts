export const faqLinks = {
  "services": "查看服务范围",
  "pricing": "核对费用项目",
  "warehouse": "查看仓点与入库流程",
  "fulfillment-options": "比较两种出库方式",
  "quote": "填写询价信息",
  "import-planning": "查看进口准备清单",
  "systems": "了解系统对接",
  "returns": "查看退货处理流程",
} as const;

export type FaqQuestion = { id: string; question: string; answer: string[]; related?: keyof typeof faqLinks; inquiry?: "us" | "kr"; source: string };
export type FaqTopic = { title: string; icon: "box" | "quote" | "clock"; questions: FaqQuestion[] };

export const faqTopics: FaqTopic[] = [
  { title: "服务与交接", icon: "box", questions: [
    { id: "operated", question: "美国自营仓和第三方仓有什么区别？", answer: ["“自营”说明谁运营仓库，“第三方”说明谁为卖家提供仓储和发货服务。两者可以同时成立。", "例如，PNPLINE 的美国仓由自己的团队运营。对委托 PNPLINE 存货、发货的卖家来说，这也是第三方仓储服务。"], related: "services", source: "V4 FAQ 1; 2026-11-19 keyword coverage" },
    { id: "choose", question: "美国海外仓怎么选？", answer: ["比较跨境电商美国海外仓方案时，先看仓库与到货港、主要收货地区的距离。再确认谁负责日常运营、能否接收您的商品、能做哪些仓内操作。", "请各家美国海外仓服务商按同一批货和相同订单量报价，分别列出仓储、出库和配送费用。", "判断仓库是否可靠，可先核对签约公司与实际运营方，再请对方用一笔订单演示如何查库存、追踪出库记录。"], related: "pricing", source: "2026-11-19 keyword coverage; existing service scope; KW-091 comparison checklist" },
    { id: "regions", question: "美西仓和美南仓怎么选？", answer: ["从洛杉矶港或长滩港提柜，可先考虑洛杉矶地区的 Carson 仓。货物经休斯顿港入境，可先考虑休斯顿以西的 Katy 仓。", "比较洛杉矶地区的海外仓时，请用同一批货和相同的收货邮编，分别核算从码头提柜、拆柜入库到派送的总费用。", "再按各 SKU 的备货量比较单仓和分仓成本。一般仓配服务没有统一的最低月订单量，可按当前月订单量和预计增量评估。分仓时还需分别确认各仓的货量要求、商品限制和调仓费用。"], related: "warehouse", source: "HQ Q01; Carson and Katy warehouse profiles; https://www.pnpline.com/faq.html; KW-089 comparison checklist" },
    { id: "fba-fbm", question: "单件订单和 FBA 补货有什么区别？", answer: ["一件代发按订单拣货、包装，直接寄给买家，包括 Amazon FBM 订单。FBA 补货则按入仓计划分批把货送到亚马逊仓库。", "两种方式都需要时，请分别提供预计订单量和补货批次。"], related: "fulfillment-options", source: "V4 FAQ 2 + existing FAQ 2" },
    { id: "partial", question: "能否只用一项服务，或使用自己的货代？", answer: ["请说明需要哪些运输、仓储、履约或单证支持，以及其他服务商负责哪些环节。提供货物信息后，可进一步确认服务范围、收货单证和交接责任。"], source: "V4 FAQ 3 + existing FAQ 1" },
    { id: "special", question: "可以接收特殊产品或处理特殊包装要求吗？", answer: ["请在发货前提供品名、单件及外箱尺寸、重量、数量和包装要求。仓库会根据可用库位逐票确认能否接收，以及是否需要额外操作。", "TikTok Shop 美国本土店的订单出库服务不接收大型家具等超大件商品。"], related: "quote", source: "HQ Q03 and Q04" },
    { id: "receiving-documents", question: "美国海外仓入库需要哪些资料？", answer: ["请准备品名、SKU、数量、箱数或托盘数、尺寸、重量与预计到仓时间，并核对随货清单和运输单证。", "如需预约入库、贴标或特殊包装，请提前确认收货要求和所需资料。", "为避免入库后发生争议，发货前先约定少货、破损或错标时由谁拍照、多久内反馈，以及退货或换标费用由谁承担。"], related: "warehouse", source: "2026-11-19 keyword coverage; warehouse receiving checks; KW-092 comparison checklist" },
    { id: "factory-storage", question: "工厂美国海外仓备货需要先确认什么？", answer: ["先说明产品、生产与发货计划、预计库存以及批发或零售客户的收货要求，核对批量到仓和分批出库的安排。", "品牌出海美国仓储方案还需结合销售计划，明确存储周期、库存记录、包装标签及退货处理范围。"], source: "2026-11-19 keyword coverage; factory and B2B channel" },
    { id: "kr-route", question: "中国到韩国物流能送到指定的韩国海外仓吗？", answer: ["请把国内提货城市、韩国仓库地址、品名、箱数、重量和预计发货日期发给韩国团队。如果仓库要求预约或贴标，请附上入库要求，先确认能否承运、在哪交接以及哪些费用需另付。"], inquiry: "kr", source: "HQ Q08; route subject to confirmation" },
    { id: "kr-orders", question: "想用韩国一件代发，需要先确认什么？", answer: ["请注明销售平台、日均订单量、商品尺寸和包装要求，并说明货物是否已在韩国。建议附上一份隐去买家信息的订单样例，询问能否按单拣货、打包并寄给买家。"], inquiry: "kr", source: "HQ Q08; order handling subject to confirmation" },
    { id: "kr-coupang", question: "咨询“Coupang海外仓”时，怎样说明发货方式？", answer: ["如果您说的“酷澎海外仓”是指向酷澎物流中心补货，请提供目的仓代码、箱数和预约要求。如果是卖家从韩国仓库直接发给买家，请注明订单量和配送地区，以便确认具体能否安排。"], inquiry: "kr", source: "HQ Q08; distinguish inbound delivery and seller fulfillment" },
  ] },
  { title: "报价准备", icon: "quote", questions: [
    { id: "uncertain", question: "货量或运输方式未定时，需要提供什么？", answer: ["可以先提供产品和销售计划。已知的起运地、目的地、预计月货量和所需服务请一并提供，未确定的事项可标记为「不确定」。信息进一步明确后再确认方案和费用。"], source: "V4 FAQ 4 + existing FAQ 3" },
    { id: "ior", question: "美国进口商（IOR）是什么？没有美国公司怎么清关？", answer: ["IOR（Importer of Record）也称进口记录人，负责确保进口申报信息准确，并承担相应的关税缴纳责任。委托报关行办理申报时，仍需确认谁是这批货物的 IOR。", "没有美国公司的卖家可在询价时提供品名、用途和交易信息。PNPLINE 会根据产品种类确认能否安排第三方代理进口申报。发货前，请与报关行核对申报主体、海关担保和税费。通过 PNPLINE 办理 IOR 代理服务的卖家，清关后可向 PNPLINE 索取美国海关进口报关摘要（CBP Entry Summary）和关税缴纳明细。"], related: "import-planning", inquiry: "us", source: "HQ Q06; 19 USC 1484; 19 CFR 141.1; https://www.pnpline.co.kr/customs-ior.html" },
    { id: "fees", question: "美国海外仓费用包含哪些项目？", answer: ["按所需服务逐项核对收货、仓储、出库和配送费用。FBA 补货可能涉及暂存、换标、装箱、打托和预约送仓。退货还要确认是否需要验货、重新贴标或入库。", "请核对最低收费和长期存储的计费条件，并确认报价是否包含关税、其他税费和附加费。"], related: "pricing", source: "V4 FAQ 6 + existing FAQ 5; 2026-11-19 SEO copy" },
    { id: "storage-fee", question: "美国海外仓仓储费怎么算？", answer: ["先看报价按托盘、库位还是体积计费，再根据占用空间和存放时间估算。请同时核对最低收费及长期存储附加费的起算时间。", "询价时请提供包装尺寸、预计库存和周转计划。具体计费单位与金额以确认后的报价为准。"], related: "pricing", source: "2026-11-19 keyword coverage; existing pricing basis" },
    { id: "shipping-documents", question: "中国发货到美国需要准备哪些单证？", answer: ["通常要先准备商业发票、装箱单和运输单证，并整理商品材质、用途与原产地等资料。", "发货前，请与受托报关行核对商品归类、进口记录人及该批货物需要的其他文件。"], related: "import-planning", source: "2026-11-19 keyword coverage; existing import document checks" },
    { id: "us-ocean-tax", question: "这批货能按“美国海运双清包税”报价吗？", answer: ["请提供品名、原产地、货值、起运港和收货地址，先询问该商品和航线能否按这种方式报价。请逐项核对谁负责进出口申报、报价包含哪些税费、税款有差额时由谁结算，以及谁能提供缴税凭证。"], inquiry: "us", source: "HQ Q06; quote scope unconfirmed" },
    { id: "us-stock-tax", question: "看到“美国小额豁免取消”，海外仓备货前要确认什么？", answer: ["如果您打算从小包直发改为批量进口，请提供商品材质、用途、原产地、单价和预计进口日期，向报关行核实这批货适用的申报方式和美国关税。海外仓备货还要考虑入库、仓储和本地配送费用，询价时请附上每批数量和预计存放时间。"], inquiry: "us", source: "T20; shipment-specific inquiry only" },
    { id: "us-entry", question: "T86取消后怎么发货？", answer: ["请说明原来的发货方式、每票货值、品名和收货人类型，并注明是继续直发买家，还是先送到美国仓库。发货前请与报关行确认当前可用的申报方式、所需单证和税费。"], inquiry: "us", source: "T20; confirm current entry options with broker" },
  ] },
  { title: "出库与系统", icon: "clock", questions: [
    { id: "timing", question: "货物什么时候可以出库或交付？", answer: ["美国尾程快递用于寄送包裹。预计出库和送达时间取决于收货状态、仓内操作、配送方式及目的地，请按订单确认。"], source: "V4 FAQ 7; 2026-11-19 keyword coverage" },
    { id: "return-check", question: "退货后能直接重新入库吗？", answer: ["先核对退货单号、SKU 和数量，再按约定检查商品与包装。需要换标或重新包装时，请一并提供标签和操作要求。", "能否重新入库取决于检查结果和卖家的处理指示。请提前约定哪些商品需要隔离，以及如何核对库存变动。"], related: "returns", source: "PNPLINE returns and reverse logistics; returns section" },
    { id: "records", question: "如何查看库存、订单进度和系统对接情况？", answer: ["可先按仓点和 SKU 核对入库、出库及库存记录，再按订单查看发货状态和运单号。", "请提供销售平台、ERP 名称和需要的字段，以便确认账户权限、数据更新方式和接口要求。"], related: "systems", source: "HQ Q07; WMS and OMS" },
    { id: "fulfillment-process", question: "美国海外仓一件代发流程是什么？", answer: ["先确认 SKU、订单格式与包装规则。仓库收到订单后，按单拣货、核对商品、包装贴标，再把包裹交给承运商寄往买家。", "发货前请约定如何传递订单、核对出库记录，以及缺货或地址有误时如何处理。"], related: "fulfillment-options", source: "2026-11-19 keyword coverage; existing outbound flow" },
    { id: "fba-process", question: "美国 FBA 补货流程是什么？", answer: ["先确定亚马逊入仓计划和每批补货量，再由 FBA 中转仓按需暂存、贴标、装箱或打托，按预约要求送到亚马逊仓库。", "咨询美国 FBA 贴标换标时，请提供 SKU 标签及纸箱或托盘要求，并说明是首次贴标还是更换旧标。"], related: "fulfillment-options", source: "2026-11-19 keyword coverage; existing FBA outbound flow" }
  ] }
];

export const faqs: [string, string][] = faqTopics.flatMap(topic =>
  topic.questions.map(item => [item.question, item.answer.join(" ")] as [string, string])
);
