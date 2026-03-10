/**
 * 银行金融消费领域范围校验
 * 仅回答：银行信用卡、消费贷款、金融理财、银行手续费、利率、金融消费安全
 */

const DOMAIN_KEYWORDS = [
  '信用卡', '银行卡', '分期', '额度', '积分', '账单', '还款', '透支', '取现',
  '消费贷款', '贷款', '借款', '房贷', '车贷', '信用贷', '利率', '年化', '利息', '费率',
  '理财', '基金', '保险', '投资', '财富', '存款', '储蓄',
  '手续费', '收费', '服务费', '管理费', '违约金',
  '金融安全', '诈骗', '反欺诈', '消费者保护', '征信', '合规', '监管', '银保监', '央行',
]

/**
 * 判断问题是否属于银行金融消费领域
 */
export function isWithinBankingDomain(query: string): boolean {
  const q = query.trim()
  if (!q) return false
  const lower = q.toLowerCase()
  return DOMAIN_KEYWORDS.some((k) => lower.includes(k.toLowerCase()))
}

export const OUT_OF_SCOPE_REPLY =
  '该问题不属于银行金融消费领域，我无法回答。'
