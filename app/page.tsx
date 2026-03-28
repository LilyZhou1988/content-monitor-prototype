"use client";

import { useMemo, useState } from "react";

type Platform = "全部" | "抖音" | "小红书" | "微博" | "B站" | "YouTube" | "X";
type TabKey = "content" | "report" | "settings";
type ReportView = "daily" | "topics";

type ContentItem = {
  id: string;
  platform: Exclude<Platform, "全部">;
  author: string;
  publishedAt: string;
  title: string;
  summary: string;
  heat: number;
  metrics: string;
  keywords: string[];
  aiTags: string[];
};

type DayInsight = {
  hotWords: string[];
  breakoutCreator: string;
  attentionPoint: string;
};

type ContentDay = {
  date: string;
  label: string;
  totalCount: number;
  breakoutCount: number;
  heatBars: number[];
  insight: DayInsight;
  items: ContentItem[];
};

type TopicIdea = {
  id: string;
  title: string;
  summary: string;
  sourceDate: string;
  platforms: string[];
};

type ReportDay = {
  date: string;
  teaser: string;
  analyzedCount: number;
  topicCount: number;
  focus: string;
  patterns: string[];
  suggestions: string[];
  topics: TopicIdea[];
};

type CreatorCard = {
  id: string;
  name: string;
  platform: string;
  positioning: string;
  cadence: string;
  status: "稳定跟踪" | "新加入" | "需复核";
};

type Category = {
  id: string;
  name: string;
  tagline: string;
  platforms: Exclude<Platform, "全部">[];
  keywords: string[];
  creators: CreatorCard[];
  lastRun: string;
  nextRun: string;
  runTime: string;
  lookback: string;
  analysisRange: string;
  contentDays: ContentDay[];
  reportDays: ReportDay[];
};

const categories: Category[] = [
  {
    id: "claudecode",
    name: "ClaudeCode 选题监控",
    tagline: "追踪 AI 编程工作流、工具链更新与实战案例",
    platforms: ["X", "YouTube", "B站", "小红书"],
    keywords: ["Claude Code", "AI coding agent", "cursor 替代", "编程工作流", "agentic dev", "prompt engineering"],
    creators: [
      { id: "c1", name: "AI Code Lab", platform: "YouTube", positioning: "拆解 AI 编程工具链与效率流", cadence: "近 7 天更新 4 次", status: "稳定跟踪" },
      { id: "c2", name: "代码汤", platform: "B站", positioning: "中文开发者视角的工具评测", cadence: "近 7 天更新 3 次", status: "稳定跟踪" },
      { id: "c3", name: "Build With Agents", platform: "X", positioning: "海外 agent 工作流观察", cadence: "近 7 天更新 11 条", status: "新加入" }
    ],
    lastRun: "今天 08:00",
    nextRun: "明天 08:00",
    runTime: "每天 08:00 自动执行",
    lookback: "回看最近 7 天内容走势",
    analysisRange: "每天分析热度前 10 条内容",
    contentDays: [
      {
        date: "03-28",
        label: "今天",
        totalCount: 28,
        breakoutCount: 6,
        heatBars: [5, 7, 9, 6, 8, 10, 7],
        insight: {
          hotWords: ["多代理协作", "终端工作流", "模型对比"],
          breakoutCreator: "Build With Agents",
          attentionPoint: "围绕“从 0 到 1 实战”的案例比纯功能介绍更容易形成传播。"
        },
        items: [
          {
            id: "cc-328-1",
            platform: "X",
            author: "Build With Agents",
            publishedAt: "09:20",
            title: "I replaced three coding tools with one Claude Code workflow",
            summary: "作者用真实项目演示从需求拆解到提交 PR 的完整代理式开发流程，讨论点集中在效率收益和协作边界。",
            heat: 96,
            metrics: "2.3k 点赞 · 418 转发",
            keywords: ["Claude Code", "agentic dev"],
            aiTags: ["工作流拆解", "真实案例", "高讨论度"]
          },
          {
            id: "cc-328-2",
            platform: "B站",
            author: "代码汤",
            publishedAt: "11:40",
            title: "Claude Code 与 Cursor 到底怎么选？我用一个重构任务实测",
            summary: "用同一个重构任务横向对比两个工具的交互模式、可控性和输出质量，评论区围绕成本和适配团队展开。",
            heat: 91,
            metrics: "8.1 万播放 · 5.9k 点赞",
            keywords: ["cursor 替代", "Claude Code"],
            aiTags: ["对比评测", "争议话题", "适合跟进"]
          },
          {
            id: "cc-328-3",
            platform: "小红书",
            author: "DevFlow Daily",
            publishedAt: "14:15",
            title: "AI 编程代理真正能替你做掉哪些重复工作？",
            summary: "用清单式结构总结需求整理、代码搜索、测试补齐、PR 总结等场景，收藏率明显高于平均水平。",
            heat: 84,
            metrics: "4.8k 点赞 · 3.1k 收藏",
            keywords: ["AI coding agent", "编程工作流"],
            aiTags: ["清单内容", "收藏驱动", "适合改写"]
          },
          {
            id: "cc-328-4",
            platform: "YouTube",
            author: "AI Code Lab",
            publishedAt: "18:30",
            title: "Shipping a feature with Claude Code in 25 minutes",
            summary: "视频以时间挑战形式展示从规划到验收的过程，重点在命令分派方式和人工 review 节点。",
            heat: 88,
            metrics: "3.9 万观看 · 2.6k 点赞",
            keywords: ["Claude Code", "prompt engineering"],
            aiTags: ["挑战形式", "过程感强", "转化高"]
          }
        ]
      },
      {
        date: "03-27",
        label: "昨天",
        totalCount: 33,
        breakoutCount: 8,
        heatBars: [3, 6, 8, 9, 8, 7, 10],
        insight: {
          hotWords: ["成本对比", "团队协作", "测试补齐"],
          breakoutCreator: "AI Code Lab",
          attentionPoint: "“省多少时间”类标题依然有效，但用户更想看可复制的动作模板。"
        },
        items: [
          {
            id: "cc-327-1",
            platform: "YouTube",
            author: "AI Code Lab",
            publishedAt: "10:05",
            title: "The hidden review loop every AI coder needs",
            summary: "聚焦 AI 编程中最容易被忽视的人类 review 环节，评论里大量讨论团队协作的责任边界。",
            heat: 94,
            metrics: "4.5 万观看 · 3.8k 点赞",
            keywords: ["AI coding agent", "编程工作流"],
            aiTags: ["方法论", "团队场景", "讨论热"]
          },
          {
            id: "cc-327-2",
            platform: "X",
            author: "ShipFast AI",
            publishedAt: "15:10",
            title: "Claude Code cut our bugfix loop from 2h to 20m",
            summary: "团队分享 bugfix 流程前后对比，重点是测试和问题定位协同。",
            heat: 90,
            metrics: "1.7k 点赞 · 291 转发",
            keywords: ["Claude Code", "agentic dev"],
            aiTags: ["效率提升", "团队案例", "高转发"]
          }
        ]
      },
      {
        date: "03-26",
        label: "周三",
        totalCount: 21,
        breakoutCount: 4,
        heatBars: [2, 4, 7, 5, 6, 8, 5],
        insight: {
          hotWords: ["提示词模板", "代码审查", "提交流程"],
          breakoutCreator: "代码汤",
          attentionPoint: "“现成模板”类内容更适合转化为选题包和资料型内容。"
        },
        items: [
          {
            id: "cc-326-1",
            platform: "B站",
            author: "代码汤",
            publishedAt: "13:20",
            title: "我整理了 12 个 Claude Code 常用命令模板",
            summary: "偏工具包导向，适合做二次加工型内容，收藏和转发都不错。",
            heat: 82,
            metrics: "5.2 万播放 · 4.2k 收藏",
            keywords: ["Claude Code", "prompt engineering"],
            aiTags: ["模板汇总", "资料向", "可衍生"]
          }
        ]
      }
    ],
    reportDays: [
      {
        date: "03-28",
        teaser: "实战案例内容强势领跑，用户更愿意看完整工作流而非单点功能介绍。",
        analyzedCount: 10,
        topicCount: 4,
        focus: "昨天到今天热度最高的内容都在强调‘真实项目里怎么用’，尤其是对比不同 AI 编程工具在同一任务中的表现。简单介绍功能的帖子热度明显弱于有过程、有结果、有取舍的案例。",
        patterns: ["爆款标题普遍包含明确结果，例如节省时间、替代几个工具、完成一个具体功能。", "高互动内容都会交代人的介入节点，用户对‘完全自动化’并不买账。", "跨平台上表现最稳的是对比型和模板型内容，既能引发争论，又便于收藏。"],
        suggestions: ["优先跟进‘同任务多工具对比’选题，重点突出选择标准而非赢家结论。", "把零散 prompt 技巧打包成可直接复用的工作流模板，提升收藏率。", "在内容里加入 review 节点和失败案例，会让表达更可信。"],
        topics: [
          {
            id: "cc-topic-1",
            title: "同一个重构任务，Claude Code 和 Cursor 的决策差异",
            summary: "值得做，因为用户正处在工具选择期，最关心不是功能表，而是实际任务里谁更省心。爆点在于同题对打天然有争议，增长空间在于后续还能延展成不同任务场景的系列内容。",
            sourceDate: "03-28",
            platforms: ["B站", "X"]
          },
          {
            id: "cc-topic-2",
            title: "一套 AI 编程工作流里，哪些步骤必须保留人工 review",
            summary: "值得做，因为团队型用户越来越关心可控性。爆点在于反直觉地告诉用户不是越自动越好，增长空间在于能衍生出团队协作规范、代码审查模板等二次内容。",
            sourceDate: "03-28",
            platforms: ["YouTube", "小红书"]
          },
          {
            id: "cc-topic-3",
            title: "12 个 Claude Code 高频指令，如何拼成可复制流程",
            summary: "值得做，因为模板类内容天然适合收藏和转发。爆点在于即拿即用，增长空间在于后续可延展为不同开发场景的模板包。",
            sourceDate: "03-28",
            platforms: ["B站", "小红书"]
          },
          {
            id: "cc-topic-4",
            title: "AI 代理帮你修 Bug 时，最容易出错的 3 个环节",
            summary: "值得做，因为问题定位和测试补齐是刚需。爆点在于反例和翻车经验，增长空间在于适合做案例拆解、直播复盘和长文教程。",
            sourceDate: "03-28",
            platforms: ["YouTube", "X"]
          }
        ]
      },
      {
        date: "03-27",
        teaser: "成本和协作边界成为讨论核心，方法论型内容正在升温。",
        analyzedCount: 10,
        topicCount: 3,
        focus: "用户已经不满足于‘能不能用 AI 写代码’，而开始问‘团队里怎么用才不翻车’。这意味着内容需要从个人效率转向协作机制。",
        patterns: ["团队案例比个人体验更容易建立信任。", "只讲速度的内容热度开始下滑，讲质量控制的内容在提升。", "评论区经常追问成本、审核、权限边界。"],
        suggestions: ["增加团队协作视角。", "多做 QA 型内容回应质疑。", "把成本和收益放进同一张对比图里。"],
        topics: [
          { id: "cc-topic-5", title: "AI 编程团队落地的 5 个 review 规则", summary: "值得做，因为团队开始从兴趣阶段进入落地阶段。爆点是规则清单具备即用性，增长空间在于能切分为短内容和长内容两个层次。", sourceDate: "03-27", platforms: ["YouTube", "X"] },
          { id: "cc-topic-6", title: "工具成本怎么算：订阅费、试错成本和人工复核成本", summary: "值得做，因为用户正在比较投入产出。爆点是把隐性成本说透，增长空间在于可结合企业案例进行升级表达。", sourceDate: "03-27", platforms: ["B站", "小红书"] },
          { id: "cc-topic-7", title: "为什么 AI 写得更快，但团队不一定更快", summary: "值得做，因为它有反常识冲突感。爆点在于结论有张力，增长空间在于适合做观点型、辩论型、直播型内容。", sourceDate: "03-27", platforms: ["X", "B站"] }
        ]
      }
    ]
  },
  {
    id: "vibecoding",
    name: "VibeCoding 选题监控",
    tagline: "追踪轻开发、个人产品和快速验证类内容",
    platforms: ["抖音", "小红书", "微博", "B站"],
    keywords: ["VibeCoding", "0 代码做产品", "副业项目", "AI 搭应用", "独立开发"],
    creators: [
      { id: "v1", name: "产品练习生", platform: "小红书", positioning: "从 idea 到 MVP 的运营记录", cadence: "近 7 天更新 5 次", status: "稳定跟踪" },
      { id: "v2", name: "半糖开发", platform: "抖音", positioning: "快速做原型和副业项目", cadence: "近 7 天更新 6 次", status: "稳定跟踪" },
      { id: "v3", name: "增长便利店", platform: "微博", positioning: "观察 AI 产品冷启动案例", cadence: "近 7 天更新 9 条", status: "需复核" }
    ],
    lastRun: "今天 08:00",
    nextRun: "明天 08:00",
    runTime: "每天 08:00 自动执行",
    lookback: "回看最近 14 天爆文变化",
    analysisRange: "每天分析热度前 10 条内容",
    contentDays: [
      {
        date: "03-28",
        label: "今天",
        totalCount: 35,
        breakoutCount: 9,
        heatBars: [4, 7, 8, 10, 8, 9, 10],
        insight: { hotWords: ["MVP", "副业验证", "三天上线"], breakoutCreator: "半糖开发", attentionPoint: "‘3 天做出一个能收费的产品’类叙事依旧最容易引发转发。" },
        items: [
          { id: "vb-328-1", platform: "抖音", author: "半糖开发", publishedAt: "09:00", title: "我用 AI 搭了个接单工具，第三天就有人付费", summary: "以收入截图和搭建过程串起叙事，评论区围绕可复制性和难度展开。", heat: 95, metrics: "31 万播放 · 1.8 万点赞", keywords: ["副业项目", "AI 搭应用"], aiTags: ["结果导向", "收入证明", "高传播"] },
          { id: "vb-328-2", platform: "小红书", author: "产品练习生", publishedAt: "12:50", title: "从 idea 到 MVP，我把 VibeCoding 流程做成了一张图", summary: "图解型内容，收藏率高，适合被转成教程和模板。", heat: 87, metrics: "6.2k 点赞 · 5.4k 收藏", keywords: ["VibeCoding", "独立开发"], aiTags: ["图解流程", "模板感", "收藏高"] },
          { id: "vb-328-3", platform: "微博", author: "增长便利店", publishedAt: "16:10", title: "最近 20 个 AI 副业项目，真正跑出数据的只有这 4 类", summary: "偏观察盘点，适合做数据型选题。", heat: 82, metrics: "2.1k 点赞 · 516 收藏", keywords: ["副业项目", "0 代码做产品"], aiTags: ["数据盘点", "方向筛选", "适合汇总"] }
        ]
      },
      {
        date: "03-27",
        label: "昨天",
        totalCount: 29,
        breakoutCount: 7,
        heatBars: [3, 5, 7, 8, 7, 9, 8],
        insight: { hotWords: ["用户验证", "首单", "低成本试错"], breakoutCreator: "产品练习生", attentionPoint: "用户更愿意相信‘小步快跑’而不是一步到位的大产品故事。" },
        items: [
          { id: "vb-327-1", platform: "小红书", author: "产品练习生", publishedAt: "10:30", title: "别急着做完整产品，先把第一笔验证做出来", summary: "观点简洁，配合案例，评论区提问转化路径很多。", heat: 89, metrics: "5.4k 点赞 · 4.1k 收藏", keywords: ["副业项目", "独立开发"], aiTags: ["观点型", "转化路径", "易模仿"] }
        ]
      },
      {
        date: "03-26",
        label: "周三",
        totalCount: 23,
        breakoutCount: 5,
        heatBars: [2, 4, 6, 7, 5, 7, 6],
        insight: { hotWords: ["原型测试", "产品截图", "冷启动"], breakoutCreator: "增长便利店", attentionPoint: "带截图和数据前后对比的帖子更容易获得信任。" },
        items: [
          { id: "vb-326-1", platform: "微博", author: "增长便利店", publishedAt: "19:30", title: "为什么大多数 AI 小工具死在冷启动，而不是开发阶段", summary: "复盘型内容，对选题分析很有价值。", heat: 79, metrics: "1.2k 点赞 · 230 转发", keywords: ["AI 搭应用", "独立开发"], aiTags: ["复盘", "冷启动", "可拆解"] }
        ]
      }
    ],
    reportDays: [
      {
        date: "03-28",
        teaser: "收入结果、时间承诺和流程图内容最能驱动收藏与转发。",
        analyzedCount: 10,
        topicCount: 4,
        focus: "VibeCoding 赛道里，‘做出东西’已经不够，用户更在意多久做出、有没有第一笔验证、流程能不能照着走。结果截图与简化流程是目前最强的内容组合。",
        patterns: ["带明确时间承诺的标题转化更强，例如 3 天、1 周、24 小时。", "用户天然偏好流程图、步骤拆解和模板类表达。", "带收入证明或验证数据的内容，讨论度和转发率明显更高。"],
        suggestions: ["做‘从 idea 到首单’连续叙事，强化真实验证。", "把复杂搭建过程压缩成 5 步模板，提高可复制感。", "加入失败尝试与筛选标准，提升内容可信度。"],
        topics: [
          { id: "vb-topic-1", title: "3 天做出能收费的 AI 小工具，到底靠哪一步破局", summary: "值得做，因为结果导向叙事天然抓人。爆点在于时间和付费结果双重刺激，增长空间在于能继续拆成选题、脚本、直播复盘多个层次。", sourceDate: "03-28", platforms: ["抖音", "小红书"] },
          { id: "vb-topic-2", title: "VibeCoding 从 idea 到 MVP 的 5 步流程图", summary: "值得做，因为图解型内容更适合收藏传播。爆点在于低理解门槛，增长空间在于后续能衍生模板下载、训练营、案例拆解内容。", sourceDate: "03-28", platforms: ["小红书", "微博"] },
          { id: "vb-topic-3", title: "AI 副业项目里，哪些方向最容易跑出第一笔验证", summary: "值得做，因为用户最焦虑的是选错方向。爆点在于替用户做筛选，增长空间在于可以持续做榜单、趋势、案例更新。", sourceDate: "03-28", platforms: ["微博", "B站"] },
          { id: "vb-topic-4", title: "为什么很多人不是做不出来，而是没人愿意用", summary: "值得做，因为它切中冷启动痛点。爆点在于反常识和失败复盘，增长空间在于很适合延展成增长、获客、验证策略系列。", sourceDate: "03-28", platforms: ["微博", "小红书"] }
        ]
      },
      {
        date: "03-27",
        teaser: "验证逻辑比堆功能更重要，轻量试错内容开始吃香。",
        analyzedCount: 10,
        topicCount: 3,
        focus: "用户希望看到更短路径的验证方式，而不是功能越来越多的大而全演示。‘先证明有人要，再继续做’成为高频共识。",
        patterns: ["讲路径和决策点的内容更容易收藏。", "把产品截图和用户反馈放在一起，信任感会增强。", "首单、首个用户、首个复购都是强信号。"],
        suggestions: ["减少功能堆叠叙事。", "增加验证前后差异截图。", "聚焦首个正反馈的形成过程。"],
        topics: [
          { id: "vb-topic-5", title: "先找首个用户，再决定要不要继续开发", summary: "值得做，因为它对抗了很多新手的惯性误区。爆点在于观点鲜明，增长空间在于可接入大量真实案例做系列化表达。", sourceDate: "03-27", platforms: ["小红书", "抖音"] },
          { id: "vb-topic-6", title: "一个 MVP 该展示哪些截图，才能让用户立刻懂", summary: "值得做，因为截图表达是低门槛高价值内容。爆点在于立刻能用，增长空间在于可延展模板、示例库、对照分析。", sourceDate: "03-27", platforms: ["小红书", "B站"] },
          { id: "vb-topic-7", title: "为什么你的 AI 小工具总在冷启动阶段失速", summary: "值得做，因为很多人卡在这个节点。爆点在于指出常见误区，增长空间在于可衍生解决方案、复盘清单和运营动作建议。", sourceDate: "03-27", platforms: ["微博", "B站"] }
        ]
      }
    ]
  }
];

const tabs: { key: TabKey; label: string }[] = [
  { key: "content", label: "内容" },
  { key: "report", label: "选题分析与报告" },
  { key: "settings", label: "监控设置" }
];

function formatCount(value: number) {
  return `${value} 条`;
}

export default function Home() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [activeTab, setActiveTab] = useState<TabKey>("content");
  const [activePlatform, setActivePlatform] = useState<Platform>("全部");
  const [reportView, setReportView] = useState<ReportView>("daily");
  const activeCategory = useMemo(() => categories.find((category) => category.id === activeCategoryId) ?? categories[0], [activeCategoryId]);
  const [selectedDate, setSelectedDate] = useState(activeCategory.contentDays[0].date);
  const [selectedReportDate, setSelectedReportDate] = useState(activeCategory.reportDays[0].date);

  const changeCategory = (categoryId: string) => {
    const nextCategory = categories.find((item) => item.id === categoryId);
    if (!nextCategory) return;
    setActiveCategoryId(categoryId);
    setActivePlatform("全部");
    setActiveTab("content");
    setSelectedDate(nextCategory.contentDays[0].date);
    setSelectedReportDate(nextCategory.reportDays[0].date);
    setReportView("daily");
  };

  const activeDay = activeCategory.contentDays.find((day) => day.date === selectedDate) ?? activeCategory.contentDays[0];
  const visibleItems = activePlatform === "全部" ? activeDay.items : activeDay.items.filter((item) => item.platform === activePlatform);
  const activeReport = activeCategory.reportDays.find((day) => day.date === selectedReportDate) ?? activeCategory.reportDays[0];
  const topicPool = activeCategory.reportDays.flatMap((day) => day.topics.map((topic) => ({ ...topic, teaser: day.teaser })));

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-card">
          <p className="eyebrow">Content Radar</p>
          <h1>内容监控工具原型</h1>
          <p className="muted">多分类管理关键词、博主与平台监控任务，并由 AI 输出选题报告与运营洞察。</p>
        </div>
        <div className="summary-panel">
          <span>最近一次运行</span>
          <strong>{activeCategory.lastRun}</strong>
          <span>下一次自动运行</span>
          <strong>{activeCategory.nextRun}</strong>
        </div>
        <div className="sidebar-section">
          <div className="section-head">
            <h2>监控分类</h2>
            <button className="ghost-button" type="button">+ 新建分类</button>
          </div>
          <div className="category-list">
            {categories.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button key={category.id} className={`category-card ${isActive ? "active" : ""}`} onClick={() => changeCategory(category.id)} type="button">
                  <div className="category-head"><strong>{category.name}</strong><span>{category.contentDays[0].breakoutCount} 个爆款</span></div>
                  <p>{category.tagline}</p>
                  <div className="category-meta"><span>{category.platforms.length} 平台</span><span>{category.keywords.length} 关键词</span><span>{category.creators.length} 博主</span></div>
                  <div className="category-run">最近运行 {category.lastRun}</div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
      <section className="workspace">
        <header className="workspace-header">
          <div>
            <p className="eyebrow">当前工作台</p>
            <h2>{activeCategory.name}</h2>
            <p className="muted">{activeCategory.tagline}</p>
          </div>
          <div className="workspace-stats">
            <div className="stat-pill"><span>平台</span><strong>{activeCategory.platforms.join(" / ")}</strong></div>
            <div className="stat-pill"><span>关键词</span><strong>{activeCategory.keywords.length}</strong></div>
            <div className="stat-pill"><span>对标博主</span><strong>{activeCategory.creators.length}</strong></div>
          </div>
        </header>
        <nav className="tab-bar">
          {tabs.map((tab) => (
            <button key={tab.key} className={`tab-button ${activeTab === tab.key ? "active" : ""}`} onClick={() => setActiveTab(tab.key)} type="button">
              {tab.label}
            </button>
          ))}
        </nav>
        {activeTab === "content" && (
          <section className="panel-stack">
            <div className="panel">
              <div className="section-head">
                <div><h3>平台筛选</h3><p className="muted">直接切换平台查看当天采集到的内容表现。</p></div>
              </div>
              <div className="chip-row">
                {(["全部", ...activeCategory.platforms] as Platform[]).map((platform) => (
                  <button key={platform} className={`chip ${activePlatform === platform ? "active" : ""}`} onClick={() => setActivePlatform(platform)} type="button">
                    {platform}
                  </button>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="section-head">
                <div><h3>时间线浏览</h3><p className="muted">用带热度预览的日期卡片快速定位值得看的日期。</p></div>
              </div>
              <div className="date-rail">
                {activeCategory.contentDays.map((day) => (
                  <button key={day.date} className={`date-card ${selectedDate === day.date ? "active" : ""}`} onClick={() => setSelectedDate(day.date)} type="button">
                    <div className="date-top"><strong>{day.date}</strong><span>{day.label}</span></div>
                    <div className="date-meta"><span>{formatCount(day.totalCount)}</span><span>{day.breakoutCount} 个爆款</span></div>
                    <div className="heat-bars" aria-hidden="true">
                      {day.heatBars.map((bar, index) => (
                        <span key={`${day.date}-${index}`} style={{ height: `${bar * 7}px` }} />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="content-layout">
              <div className="panel content-panel">
                <div className="section-head">
                  <div><h3>{activeDay.date} 内容流<span className="subtle-count"> {activePlatform === "全部" ? activeDay.totalCount : visibleItems.length} 条</span></h3><p className="muted">按时间倒序展示，便于快速判断热点和内容结构。</p></div>
                </div>
                <div className="content-list">
                  {visibleItems.map((item) => (
                    <article key={item.id} className="content-card">
                      <div className="content-card-top">
                        <div className="content-source"><span className="platform-badge">{item.platform}</span><span>{item.author}</span><span>{item.publishedAt}</span></div>
                        <div className="heat-score">热度 {item.heat}</div>
                      </div>
                      <h4>{item.title}</h4>
                      <p>{item.summary}</p>
                      <div className="meta-row"><span>{item.metrics}</span><span>命中关键词：{item.keywords.join(" / ")}</span></div>
                      <div className="tag-row">
                        {item.aiTags.map((tag) => <span key={tag} className="soft-tag">{tag}</span>)}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <aside className="panel insight-panel">
                <div className="section-head">
                  <div><h3>当天速览</h3><p className="muted">不读完所有内容，也能快速抓到今天的关注焦点。</p></div>
                </div>
                <div className="insight-grid">
                  <div className="mini-stat"><span>今日采集</span><strong>{activeDay.totalCount}</strong></div>
                  <div className="mini-stat"><span>爆款内容</span><strong>{activeDay.breakoutCount}</strong></div>
                </div>
                <div className="detail-block"><span>热点词</span><div className="tag-row">{activeDay.insight.hotWords.map((word) => <span key={word} className="soft-tag">{word}</span>)}</div></div>
                <div className="detail-block"><span>增长最快账号</span><strong>{activeDay.insight.breakoutCreator}</strong></div>
                <div className="detail-block"><span>建议关注点</span><p>{activeDay.insight.attentionPoint}</p></div>
              </aside>
            </div>
          </section>
        )}
        {activeTab === "report" && (
          <section className="panel-stack">
            <div className="panel panel-inline">
              <div><h3>AI 选题分析与报告</h3><p className="muted">默认展示最新报告，也支持按选题汇总查看近几天可跟进方向。</p></div>
              <div className="chip-row">
                <button className={`chip ${reportView === "daily" ? "active" : ""}`} onClick={() => setReportView("daily")} type="button">按日期看报告</button>
                <button className={`chip ${reportView === "topics" ? "active" : ""}`} onClick={() => setReportView("topics")} type="button">按选题看汇总</button>
              </div>
            </div>
            {reportView === "daily" ? (
              <div className="report-layout">
                <aside className="panel report-list">
                  <div className="section-head">
                    <div><h3>报告时间线</h3><p className="muted">先看最新摘要，再决定是否回看历史日期。</p></div>
                  </div>
                  <div className="report-summary-list">
                    {activeCategory.reportDays.map((day) => (
                      <button key={day.date} className={`report-summary-card ${selectedReportDate === day.date ? "active" : ""}`} onClick={() => setSelectedReportDate(day.date)} type="button">
                        <div className="date-top"><strong>{day.date}</strong><span>{day.topicCount} 个选题</span></div>
                        <p>{day.teaser}</p>
                        <div className="category-meta"><span>分析 {day.analyzedCount} 条</span><span>产出 {day.topicCount} 条</span></div>
                      </button>
                    ))}
                  </div>
                </aside>
                <div className="panel report-body">
                  <div className="report-hero">
                    <div><p className="eyebrow">最新展示</p><h3>{activeReport.date} AI 报告</h3></div>
                    <div className="hero-metrics"><span>分析内容 {activeReport.analyzedCount}</span><span>建议选题 {activeReport.topicCount}</span></div>
                  </div>
                  <div className="report-section"><h4>昨日热点焦点</h4><p>{activeReport.focus}</p></div>
                  <div className="two-column-grid">
                    <div className="report-section"><h4>爆款共性拆解</h4><ul className="plain-list">{activeReport.patterns.map((pattern) => <li key={pattern}>{pattern}</li>)}</ul></div>
                    <div className="report-section"><h4>建议跟进方向</h4><ul className="plain-list">{activeReport.suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}</ul></div>
                  </div>
                  <div className="report-section">
                    <h4>可执行选题卡片</h4>
                    <div className="topic-grid">
                      {activeReport.topics.map((topic) => (
                        <article key={topic.id} className="topic-card">
                          <div className="topic-meta"><span>{topic.sourceDate}</span><span>{topic.platforms.join(" / ")}</span></div>
                          <h5>{topic.title}</h5>
                          <p>{topic.summary}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="panel">
                <div className="section-head">
                  <div><h3>最近选题汇总</h3><p className="muted">把近几天 AI 产出的方向合并成可回看的选题池。</p></div>
                </div>
                <div className="topic-grid">
                  {topicPool.map((topic) => (
                    <article key={topic.id} className="topic-card">
                      <div className="topic-meta"><span>{topic.sourceDate}</span><span>{topic.platforms.join(" / ")}</span></div>
                      <h5>{topic.title}</h5>
                      <p>{topic.summary}</p>
                      <div className="topic-note">{topic.teaser}</div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
        {activeTab === "settings" && (
          <section className="settings-grid">
            <div className="panel">
              <div className="section-head"><div><h3>监控平台</h3><p className="muted">按分类独立配置采集来源。</p></div></div>
              <div className="platform-grid">{activeCategory.platforms.map((platform) => <div key={platform} className="platform-card active"><strong>{platform}</strong><span>已启用</span></div>)}</div>
            </div>
            <div className="panel">
              <div className="section-head"><div><h3>对标关键词</h3><p className="muted">按主题维护关键词组合，方便扩展和清理。</p></div></div>
              <div className="keyword-groups">
                <div className="detail-block"><span>核心主题词</span><div className="tag-row">{activeCategory.keywords.slice(0, 3).map((keyword) => <span key={keyword} className="soft-tag strong">{keyword}</span>)}</div></div>
                <div className="detail-block"><span>延展场景词</span><div className="tag-row">{activeCategory.keywords.slice(3).map((keyword) => <span key={keyword} className="soft-tag">{keyword}</span>)}</div></div>
              </div>
            </div>
            <div className="panel">
              <div className="section-head"><div><h3>对标博主 / 账号</h3><p className="muted">重点关注持续产出高热内容的账号。</p></div></div>
              <div className="creator-list">
                {activeCategory.creators.map((creator) => (
                  <article key={creator.id} className="creator-card">
                    <div className="creator-head"><strong>{creator.name}</strong><span className="soft-tag">{creator.platform}</span></div>
                    <p>{creator.positioning}</p>
                    <div className="category-meta"><span>{creator.cadence}</span><span>{creator.status}</span></div>
                  </article>
                ))}
              </div>
            </div>
            <div className="panel">
              <div className="section-head"><div><h3>运行策略</h3><p className="muted">系统设置完成后，每天定时执行一次。</p></div></div>
              <div className="strategy-list">
                <div className="strategy-item"><span>执行频率</span><strong>{activeCategory.runTime}</strong></div>
                <div className="strategy-item"><span>回看周期</span><strong>{activeCategory.lookback}</strong></div>
                <div className="strategy-item"><span>AI 分析范围</span><strong>{activeCategory.analysisRange}</strong></div>
                <div className="strategy-item"><span>最近同步摘要</span><strong>昨日采集 {activeCategory.contentDays[0].totalCount} 条内容，生成 {activeCategory.reportDays[0].topicCount} 个选题建议</strong></div>
              </div>
              <div className="settings-actions">
                <button className="primary-button" type="button">保存当前设置</button>
                <button className="ghost-button" type="button">立即试运行</button>
              </div>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}
