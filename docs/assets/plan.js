// From payload-block-experiments v0.3.0, MIT. Copyright (c) 2026 ramsomewhere.
const count = (n) => Number.isSafeInteger(n) && n >= 0;
const probability = (p) => p > 0 && p < 1 && Number.isFinite(p);
// Invert the positive half of the standard normal CDF. Integrating its
// density gives Phi(z) = .5 + phi(z) * (z + z^3/3 + z^5/15 + ...).
function quantile(p) {
    if (!(p > 0.5 && p < 1))
        throw RangeError('Choose a less extreme alpha or power.');
    let lo = 0, hi = 9;
    for (let i = 0; i < 50; i++) {
        const z = (lo + hi) / 2;
        let term = z, sum = z;
        for (let j = 3; j < 401; j += 2) {
            term *= (z * z) / j;
            sum += term;
            if (term <= sum * Number.EPSILON)
                break;
        }
        if (0.5 + (Math.exp((-z * z) / 2) * sum) / Math.sqrt(2 * Math.PI) < p)
            lo = z;
        else
            hi = z;
    }
    return hi;
}
/** Fleiss normal approximation, two-sided, fixed horizon, two independent arms. */
export function samplePlan(input) {
    const { baseline, mde, alpha, power, variantShare: w, perDay, windowDays } = input;
    const target = baseline + mde;
    if (!probability(baseline) || !probability(mde) || !probability(target))
        throw RangeError('Baseline and absolute increase must be positive and add up to less than 100%.');
    if (!probability(alpha) || !probability(power) || power <= 0.5)
        throw RangeError('Use an alpha between 0% and 100% and power above 50% and below 100%.');
    if (!probability(w) || !count(perDay) || !perDay || !count(windowDays))
        throw RangeError('Both arms need traffic. Enter a positive whole number of assignments per day.');
    const pooled = baseline * (1 - w) + target * w;
    const underNull = (pooled * (1 - pooled)) / (w * (1 - w));
    const underAlternative = (baseline * (1 - baseline)) / (1 - w) + (target * (1 - target)) / w;
    const n = ((quantile(1 - alpha / 2) * Math.sqrt(underNull) +
        quantile(power) * Math.sqrt(underAlternative)) /
        mde) **
        2;
    const control = Math.ceil((1 - w) * n), variant = Math.ceil(w * n);
    const total = control + variant;
    const enrollmentDays = Math.ceil(total / perDay);
    const days = enrollmentDays + windowDays;
    if (!count(total) || !count(days) || !control || !variant)
        throw RangeError('The design exceeds numeric precision. Try a larger detectable effect.');
    const sparse = Math.min(control * baseline, control * (1 - baseline), variant * target, variant * (1 - target)) < 10;
    return { control, variant, total, enrollmentDays, days, sparse };
}
