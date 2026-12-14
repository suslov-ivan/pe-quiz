const number = new Intl.NumberFormat('ru')
const plural = new Intl.PluralRules('ru')
const questionForms: Partial<Record<Intl.LDMLPluralRule, string>> = { one: 'вопрос', few: 'вопроса', many: 'вопросов' }
export const questionLabel = (count: number) =>
  number.format(count) + ' ' + (questionForms[plural.select(count)] ?? 'вопроса')
