// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

// 作品数据（单语：中英界面共用同一份英文作品列表）。每个作品的介绍在 src/content/works/<slug>.md。
const SECTIONS_EN: WorkSection[] = [
  {
    id: 'aquatic-education',
    no: '01',
    title: 'Aquatic Education & Lifesaving',
    tagline: 'Swim Instruction · Pedagogy · Lifesaving · Assessment',
    items: [{ name: 'Aquatic Education & Lifesaving', slug: 'aquatic-education' }],
  },
  {
    id: 'first-aid-education',
    no: '02',
    title: 'Emergency First Aid Education',
    tagline: 'CPR-C · First Aid · Emergency Response · Instruction',
    items: [{ name: 'Emergency First Aid Education', slug: 'first-aid-education' }],
  },
  {
    id: 'clinical-healthcare',
    no: '03',
    title: 'Clinical Healthcare Experience',
    tagline: 'Periodontics · Clinical Operations · Infection Control',
    items: [{ name: 'Clinical Healthcare Experience', slug: 'clinical-healthcare' }],
  },
  {
    id: 'camp-safety-leadership',
    no: '04',
    title: 'Imam Ali Camp Safety Leadership',
    tagline: 'Leadership · Risk Management · Community Service',
    items: [{ name: 'Imam Ali Camp Safety Leadership', slug: 'camp-safety-leadership' }],
  },
  {
    id: 'community-av',
    no: '05',
    title: 'Community Audiovisual Operations',
    tagline: 'AV Systems · Event Operations · Moderation',
    items: [{ name: 'Community Audiovisual Operations', slug: 'community-av' }],
  },
  {
    id: 'model-un',
    no: '06',
    title: 'Model United Nations & Crisis Analysis',
    tagline: 'Crisis Analysis · Diplomacy · Public Speaking · Critical Thinking',
    items: [{ name: 'Model United Nations & Crisis Analysis', slug: 'model-un' }],
  },
]

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works',
    closeLabel: '返回',
    openLabel: '展开作品',
    hint: '继续下滑',
    awardsLabel: '获奖',
    visitLabel: '访问作品',
    detailPlaceholder: '你的作品介绍',
    phImageLabel: '图片 / 视频',
    phButtonLabel: '跳转按钮',
    countLabel: (n) => `${n} 件作品`,
    sections: SECTIONS_EN,
  },
  en: {
    title: 'Selected Works & Initiatives',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Your work description',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: SECTIONS_EN,
  },
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
