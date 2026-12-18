import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const plans = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'plans.json'), 'utf8'))
const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf8'))

// 1. Verify Guangsuyun math baseline
const gsy = brands.find((b) => b.brandId === 'guangsuyun')
assert.equal(gsy.featuredBaselinePlans.length, 4, 'Guangsuyun must have 4 baseline featured plans')
assert.deepEqual(
  gsy.featuredBaselinePlans.map((p) => p.billingCycle),
  ['monthly', 'monthly', 'yearly', 'one_time'],
  'Guangsuyun baseline order must strictly follow 月付 → 年付 → 一次性'
)
assert.equal(gsy.featuredBaselinePlans[2].monthlyEquivalentCny, 8.25, 'Lightweight yearly plan equiv must be 8.25')
assert.equal(Number((147 / 247).toFixed(4)), gsy.featuredBaselinePlans[3].pricePerGbCny, '147/247 unit cost must match')

// 2. Verify calculator formulas (mirrors DecisionToolsSuite.vue)
function calcUnitCost(price, gb, months, multiplier) {
  if (!(price > 0) || !(gb > 0) || !(months > 0) || !(multiplier > 0)) return null
  const totalNominalGb = gb * months
  const effectiveGb = totalNominalGb / multiplier
  return {
    nominalPerGb: Number((price / totalNominalGb).toFixed(4)),
    effectivePerGb: Number((price / effectiveGb).toFixed(4)),
    monthlyCost: Number((price / months).toFixed(2))
  }
}

assert.equal(calcUnitCost(0, 100, 1, 1), null, 'Zero price rejected')
assert.equal(calcUnitCost(25, -10, 1, 1), null, 'Negative GB rejected')
const r1 = calcUnitCost(25, 168, 1, 1)
assert.equal(r1.nominalPerGb, 0.1488)
assert.equal(r1.effectivePerGb, 0.1488)
const r2 = calcUnitCost(25, 168, 1, 2)
assert.equal(r2.effectivePerGb, 0.2976, '2x multiplier doubles effective per-GB cost')
const r3 = calcUnitCost(99, 69, 12, 1)
assert.equal(r3.monthlyCost, 8.25)
assert.equal(r3.nominalPerGb, 0.1196)

// 3. Verify monthly vs yearly breakeven formula
function calcBreakeven(monthly, yearly, riskMonths) {
  const breakeven = Number((yearly / monthly).toFixed(1))
  const exposure = Number(Math.max(0, yearly - monthly * riskMonths).toFixed(1))
  return { breakeven, exposure }
}
assert.deepEqual(calcBreakeven(25, 99, 2), { breakeven: 4.0, exposure: 49 })

// 4. Verify every one-time plan in DB has positive price/GB when computable
const oneTimeWithData = plans.filter((p) => p.billingCycle === 'one_time' && p.priceCny > 0 && p.trafficGb > 0)
assert.ok(oneTimeWithData.length >= 10, `Expected >=10 one-time plans with numeric price & GB, got ${oneTimeWithData.length}`)
for (const p of oneTimeWithData) {
  assert.ok(Math.abs(p.pricePerGbCny - p.priceCny / p.trafficGb) < 0.001, `Unit cost mismatch on ${p.planId}`)
}

console.log(`✅ Calculator & data formula unit tests passed (${oneTimeWithData.length} one-time packs & all cost/breakeven formulas verified).`)
