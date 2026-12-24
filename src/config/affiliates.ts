/**
 * jichangssr.vip｜集中式机场收录与推广链接配置（已确认 12 家品牌）
 *
 * 商业主推顺序：
 * 1. 边缘节点（全站主推）
 * 2. 极连云（重点次推）
 * 3. 光年梯（重点次推）
 * 4–12. 其他已收录合作品牌
 */

export interface AffiliateEntry {
  slug: string;
  brandName: string;
  commercialPriority: number;
  isFeaturedPrimary: boolean;
  promoUrl: string;
  promoUrls?: string[];
  status: 'CONFIRMED';
  disclosureLabel: string;
}

export const COMMERCIAL_DISCLOSURE =
  '商业披露：本站全站主推「边缘节点」，重点次推「极连云」与「光年梯」。商业展示顺序不代表客观性能排名，第三方公开参考资料与待核实字段均独立标注。';

export const affiliateRegistry: Record<string, AffiliateEntry> = {
  'bianyuan-jiedian': {
    slug: 'bianyuan-jiedian',
    brandName: '边缘节点',
    commercialPriority: 1,
    isFeaturedPrimary: true,
    promoUrl: '/go/bianyuan-jiedian/',
    promoUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    status: 'CONFIRMED',
    disclosureLabel: '全站主推 #01 · 官方合作',
  },
  jilianyun: {
    slug: 'jilianyun',
    brandName: '极连云',
    commercialPriority: 2,
    isFeaturedPrimary: false,
    promoUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    status: 'CONFIRMED',
    disclosureLabel: '重点次推 #02 · 官方合作',
  },
  guangnianti: {
    slug: 'guangnianti',
    brandName: '光年梯',
    commercialPriority: 3,
    isFeaturedPrimary: false,
    promoUrl: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
    status: 'CONFIRMED',
    disclosureLabel: '重点次推 #03 · 官方合作',
  },
  sujie: {
    slug: 'sujie',
    brandName: '速界',
    commercialPriority: 4,
    isFeaturedPrimary: false,
    promoUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #04 · 官方合作',
  },
  kuaili: {
    slug: 'kuaili',
    brandName: '快狸',
    commercialPriority: 5,
    isFeaturedPrimary: false,
    promoUrl: 'https://yj2081.kuailiaff.com/#/?code=531W9eSU'.replace('#/?', '#/register?'),
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #05 · 官方合作',
  },
  kexinyun: {
    slug: 'kexinyun',
    brandName: '可信云',
    commercialPriority: 6,
    isFeaturedPrimary: false,
    promoUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #06 · 官方合作',
  },
  yunjiexian: {
    slug: 'yunjiexian',
    brandName: '云界线',
    commercialPriority: 7,
    isFeaturedPrimary: false,
    promoUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #07 · 官方合作',
  },
  dalaoyun: {
    slug: 'dalaoyun',
    brandName: '大佬云',
    commercialPriority: 8,
    isFeaturedPrimary: false,
    promoUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #08 · 官方合作',
  },
  huanqiuti: {
    slug: 'huanqiuti',
    brandName: '环球梯',
    commercialPriority: 9,
    isFeaturedPrimary: false,
    promoUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #09 · 官方合作',
  },
  shandianshu: {
    slug: 'shandianshu',
    brandName: '闪电鼠',
    commercialPriority: 10,
    isFeaturedPrimary: false,
    promoUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #10 · 官方合作',
  },
  liulianyun: {
    slug: 'liulianyun',
    brandName: '榴莲云',
    commercialPriority: 11,
    isFeaturedPrimary: false,
    promoUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #11 · 官方合作',
  },
  'shenxing-jiasu': {
    slug: 'shenxing-jiasu',
    brandName: '神行加速',
    commercialPriority: 12,
    isFeaturedPrimary: false,
    promoUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    status: 'CONFIRMED',
    disclosureLabel: '收录品牌 #12 · 官方合作',
  },
};

export function getAffiliateConfig(slug: string): AffiliateEntry | undefined {
  return affiliateRegistry[slug];
}
