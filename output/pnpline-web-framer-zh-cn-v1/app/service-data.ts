export const services = [
  { title: "中美跨境物流", copy: "PNPLINE 物流团队按货量和到仓时间，协调从中国起运到美国收货地点的运输与交接。", detail: "提供起运地、货物信息和美国目的地，我们将沟通运输路线和各环节的责任分工。", icon: "ship", image: "freight" ,category:"运输",region:"中国 → 美国",countries:["中国", "美国"],scope:["整箱", "拼箱", "空运"],cta:"了解运输服务", details:[{href:"/china-us-freight/",label:"中美运输详情"},{href:"/import-support/",label:"进口清关支持"}]},
  { title: "美国自营海外仓", copy: "PNPLINE 在 Carson 和 Katy 运营美国自营海外仓。可根据货量和收货地区选择仓点，安排美国仓配一体化服务。", detail: "明确入库形式、存储要求和您业务所需的库存操作。", icon: "warehouse", image: "warehouse" ,category:"仓储",region:"美国 · 自营仓",countries:["美国"],scope:["收货", "存储", "库存管理"],cta:"比较仓点与入库流程", details:[{href:"/us-warehouse/",label:"海外仓详情"},{href:"/warehouse-pricing/",label:"仓储费用"}]},
  { title: "一件代发与 FBA 补货", copy: "美国海外仓一件代发按订单寄给买家，FBA 补货按批次发往亚马逊仓库。", detail: "启动前确认订单类型、贴标、包装和补货要求。", icon: "box", image: "storage" ,category:"履约",region:"美国仓 · 订单出库",countries:["美国"],scope:["拣货", "包装", "贴标"],cta:"比较两种出库方式", details:[{href:"/fulfillment/",label:"一件代发详情"},{href:"/fba-replenishment/",label:"FBA 补货详情"}]},
  { title: "美国尾程派送与退货", copy: "零售订单可按包裹寄送，企业和零售商可按收货要求批量收货。退货需先确认接收仓和验货要求。", detail: "根据目的地和货物情况，规划包裹配送、平台补货或批量交付。", icon: "truck", image: "delivery" ,category:"配送",region:"美国境内 · 最终交付",countries:["美国"],scope:["包裹配送", "渠道补货", "批量交付"],cta:"查看配送与退货流程", details:[{href:"/b2b-delivery/",label:"B2B 配送详情"},{href:"/returns-relabeling/",label:"退货换标详情"}]}
];

export const serviceTargets = ['freight-options', 'warehouse', 'fulfillment-options', 'b2b'] as const;
