export type FaqQuestion = { id: string; question: string; answer: string[]; source: string };
export type FaqTopic = { title: string; icon: "box" | "quote" | "clock"; questions: FaqQuestion[] };

export const faqTopics: FaqTopic[] = [
  { title: "服务与交接", icon: "box", questions: [
    { id: "operated", question: "美国自营仓和第三方仓有什么区别？", answer: ["自营说明仓库由谁运营；美国第三方仓储物流说明向其他企业提供仓储或履约服务，两者并非互斥。PNPLINE 自营美国仓库。", "比较服务商时，请确认实际运营团队、货物接收条件、所需操作及可提供的库存记录。"], source: "V4 FAQ 1; 2026-11-19 keyword coverage" },
    { id: "choose", question: "美国海外仓怎么选？", answer: ["选择美国海外仓服务商时，先核对产品接收条件、仓库交接、计费项目与异常处理方式，再比较是否适合您的业务。", "跨境电商美国海外仓方案应围绕实际订单类型、库存规模和目的地规划，并在合作前明确各方责任。"], source: "2026-11-19 keyword coverage; existing service scope" },
    { id: "fba-fbm", question: "单件订单和 FBA 补货有什么区别？", answer: ["FBA 补货：暂存或处理货物，再按计划发往亚马逊仓库。", "单件订单：从美国仓拣货、包装并直接发给买家，包括 Amazon FBM 订单。", "如果两种都需要，请分别说明各自的流程。"], source: "V4 FAQ 2 + existing FAQ 2" },
    { id: "partial", question: "能否只用一项服务，或使用自己的货代？", answer: ["请说明需要哪些运输、仓储、履约或单证支持，以及其他服务商负责哪些环节。提供货物信息后，可进一步确认服务范围、收货单证和交接责任。"], source: "V4 FAQ 3 + existing FAQ 1" },
    { id: "special", question: "可以接收特殊产品或处理特殊包装要求吗？", answer: ["请说明产品和存储、贴标或包装要求。收货前需确认能否接收以及是否需要额外操作。"], source: "existing FAQ 4" },
    { id: "receiving-documents", question: "美国海外仓入库需要哪些资料？", answer: ["请提供货物名称、SKU、数量、纸箱或托盘形式、尺寸重量与预计到仓时间，并核对随货清单及运输单证。", "包装、标签、预约及产品专项资料需按本票货物和收货要求确认。"], source: "2026-11-19 keyword coverage; warehouse receiving checks" },
    { id: "factory-storage", question: "工厂美国海外仓备货需要先确认什么？", answer: ["先说明产品、生产与发货计划、预计库存以及批发或零售客户的收货要求，核对批量到仓和分批出库的安排。", "品牌出海美国仓储方案还需结合销售计划，明确存储周期、库存记录、包装标签及退货处理范围。"], source: "2026-11-19 keyword coverage; factory and B2B channel" }
  ] },
  { title: "报价准备", icon: "quote", questions: [
    { id: "uncertain", question: "货量或运输方式未定时，需要提供什么？", answer: ["可以先提供产品和销售计划。已知的起运地、目的地、预计月货量和所需服务请一并提供，未确定的事项可标记为「不确定」。信息进一步明确后再确认方案和费用。"], source: "V4 FAQ 4 + existing FAQ 3" },
    { id: "ior", question: "美国进口记录人 IOR 是什么？", answer: ["进口记录人（IOR）承担进口申报相关责任，并需确认关税安排。请与受托报关行核对本票货物的责任主体和所需资料。", "如果不确定是否需要 IOR 支持，可在表单中选择「不确定」，说明产品和交易情况，再确认可提供的支持与各方责任。"], source: "V4 FAQ 5; existing import-planning roles" },
    { id: "fees", question: "美国海外仓费用包含哪些项目？", answer: ["请以具体报价为准。核对收货、仓储、一件代发、FBA 补货和配送等所需服务的费用。美国 FBA 补货费用需结合暂存、贴标、装箱或打托及预约交付要求确认。美国海外仓退货处理费用需按检查、重新贴标和重新入库等操作单独核对。", "确认报价是否包含关税、其他税费和附加费，并核对最低收费、长期存储及特殊操作的计费条件。"], source: "V4 FAQ 6 + existing FAQ 5; 2026-11-19 SEO copy" },
    { id: "storage-fee", question: "美国海外仓仓储费怎么算？", answer: ["先确认以托盘、库位或体积等哪种单位计费，再核对占用空间、存储时长、最低收费和长期存储条件。", "询价时请提供产品及包装尺寸、预计库存和周转计划。具体计费单位与金额以确认后的报价为准。"], source: "2026-11-19 keyword coverage; existing pricing basis" },
    { id: "shipping-documents", question: "中国发货到美国需要准备哪些单证？", answer: ["通常需先梳理商业发票、装箱信息、运输单证，以及货物材质、用途、原产地等产品资料。", "与您委托的报关行核对商品归类、进口记录人和产品特定要求；具体单证以本票货物及实际要求为准。"], source: "2026-11-19 keyword coverage; existing import document checks" }
  ] },
  { title: "出库与系统", icon: "clock", questions: [
    { id: "timing", question: "货物什么时候可以出库或交付？", answer: ["美国海外仓尾程派送与美国本土包裹配送的安排取决于收货状态、操作要求、运输方式及目的地。请在方案中确认适用条件和时间。"], source: "V4 FAQ 7; 2026-11-19 keyword coverage" },
    { id: "records", question: "如何查看库存、订单进度和系统对接情况？", answer: ["请说明您需要的记录、销售平台和现有系统，再根据实际情况核对可用功能、账户权限、更新方式及支持的对接方式。"], source: "V4 FAQ 8" },
    { id: "fulfillment-process", question: "美国海外仓一件代发流程是什么？", answer: ["先确认 SKU、订单格式与包装规则，再依次接收订单、拣货核验、包装贴标，并将包裹交给配送环节。", "启动前核对所需记录、异常处理和交接责任；平台对接方式与可用功能以确认方案为准。"], source: "2026-11-19 keyword coverage; existing outbound flow" },
    { id: "fba-process", question: "美国 FBA 补货流程是什么？", answer: ["先制定发货计划，再按要求暂存备货、贴标、装箱或打托，并预约交付亚马逊仓库。", "选择美国 FBA 备货仓时，需核对批次与库存安排；美国 FBA 贴标服务需在操作前确认 SKU 标签、纸箱或托盘要求。"], source: "2026-11-19 keyword coverage; existing FBA outbound flow" }
  ] }
];

export const faqs: [string, string][] = faqTopics.flatMap(topic =>
  topic.questions.map(item => [item.question, item.answer.join(" ")] as [string, string])
);
