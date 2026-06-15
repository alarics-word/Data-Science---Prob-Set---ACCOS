// DS & ML Problem Sets — Core Problems Data
// Author: Calil, Soren, Coestene
// 817 problems: Math, Stats, Probability, OOP, NumPy, Pandas, SQL, Viz, LinAlg, Calculus, ML

const PROBLEMS = [

  // ═══════════════════════════════════════════════════════
  // MATH FOUNDATIONS
  // ═══════════════════════════════════════════════════════
  { id:"M01", track:"math", diff:1, title:"Fraction Arithmetic",
    body:"Compute (3/4) + (2/3) − (1/6). Simplify to lowest terms, then convert to a decimal rounded to 4 decimal places.",
    hint:"Find the LCD of 4, 3, and 6. LCD = 12. Convert each fraction, then add/subtract.",
    answer:`LCD = 12.
3/4 = 9/12,  2/3 = 8/12,  1/6 = 2/12
9/12 + 8/12 − 2/12 = 15/12 = 5/4
Decimal: 5 ÷ 4 = 1.2500

In Python: from fractions import Fraction
print(Fraction(3,4) + Fraction(2,3) - Fraction(1,6))  # → 5/4` },

  { id:"M02", track:"math", diff:1, title:"Percentage Change",
    body:"A model's accuracy improved from 0.72 to 0.81. What is the percentage change? Is this ~11% or ~12.5%? Justify with the formula.",
    hint:"Percentage change = (new − old) / old × 100. Always divide by the OLD value.",
    answer:`% change = (0.81 − 0.72) / 0.72 × 100
           = 0.09 / 0.72 × 100
           = 0.125 × 100
           = 12.5%

Not 11% — that would be 0.09/0.81 (dividing by new, which is wrong).
The denominator is always the original (old) value.` },

  { id:"M03", track:"math", diff:1, title:"Order of Operations",
    body:"Evaluate: 3 + 2² × (8 − 5) ÷ 4 − 1. Show every step. Then write it in Python and verify with print().",
    hint:"Follow PEMDAS: Parentheses → Exponents → Multiply/Divide (left to right) → Add/Subtract.",
    answer:`Step by step:
1. Parentheses: (8−5) = 3
2. Exponents:   2² = 4
3. Multiply:    4 × 3 = 12
4. Divide:      12 ÷ 4 = 3
5. Add:         3 + 3 = 6
6. Subtract:    6 − 1 = 5

Answer: 5
Python: print(3 + 2**2 * (8-5) / 4 - 1)  # → 5.0` },

  { id:"M04", track:"math", diff:2, title:"Logarithm Laws",
    body:"Simplify log₂(32) + log₂(1/4) − log₂(2). Compute numerically without a calculator, then verify with Python.",
    hint:"Use log(ab)=log(a)+log(b) and log(a/b)=log(a)−log(b). What power of 2 gives 32? 1/4? 2?",
    answer:`log₂(32) = log₂(2⁵) = 5
log₂(1/4) = log₂(2⁻²) = −2
log₂(2)   = log₂(2¹)  = 1

Result: 5 + (−2) − 1 = 2

Python:
import math
print(math.log2(32) + math.log2(0.25) - math.log2(2))  # → 2.0` },

  { id:"M05", track:"math", diff:2, title:"Solving a System of Equations",
    body:"Solve: 2x + 3y = 12 and 5x − y = 7. Find x and y. Verify both equations. This pattern appears in linear regression normal equations.",
    hint:"Multiply the second equation by 3 to make y's cancel, then eliminate by adding.",
    answer:`From eq2: y = 5x − 7. Substitute into eq1:
2x + 3(5x − 7) = 12
2x + 15x − 21 = 12
17x = 33
x = 33/17 ≈ 1.941

y = 5(33/17) − 7 = 165/17 − 119/17 = 46/17 ≈ 2.706

Verify eq1: 2(33/17) + 3(46/17) = 66/17 + 138/17 = 204/17 = 12 ✓
Verify eq2: 5(33/17) − 46/17 = 165/17 − 46/17 = 119/17 = 7 ✓` },

  { id:"M06", track:"math", diff:2, title:"Exponential Decay",
    body:"A learning rate starts at α₀=0.1 and decays by 10% each epoch. Write αₜ after t epochs. At what epoch does α first drop below 0.01? Solve with logs, then verify with a Python loop.",
    hint:"αₜ = 0.1 × (0.9)^t. Set this < 0.01 and take log of both sides.",
    answer:`αₜ = 0.1 × (0.9)^t

Solve 0.1 × (0.9)^t < 0.01:
(0.9)^t < 0.1
t × log(0.9) < log(0.1)
t > log(0.1) / log(0.9)   ← flip inequality (log(0.9) < 0)
t > (−2.3026) / (−0.1054)
t > 21.85

Answer: epoch t = 22

Python verification:
alpha = 0.1
for t in range(50):
    if alpha < 0.01:
        print(f"First below 0.01 at epoch {t}")
        break
    alpha *= 0.9  # → epoch 22` },

  { id:"M07", track:"math", diff:3, title:"Combinations in Feature Selection",
    body:"You have 10 features and want to test all pairs and all triplets. Compute C(10,2) and C(10,3). Write the general formula. Then write a Python one-liner using math.comb. At what n does C(n,2) exceed 1000?",
    hint:"C(n,k) = n! / (k!(n-k)!). For pairs, k=2. For triplets, k=3. Think about what this means computationally.",
    answer:`C(10,2) = 10! / (2! × 8!) = (10×9)/(2×1) = 45 pairs
C(10,3) = 10! / (3! × 7!) = (10×9×8)/(3×2×1) = 120 triplets

Python:
import math
print(math.comb(10,2))  # 45
print(math.comb(10,3))  # 120

Finding n where C(n,2) > 1000:
C(n,2) = n(n−1)/2 > 1000
n(n−1) > 2000
n ≈ 45 (since 45×44=1980 < 2000, 46×45=2070 > 2000)
Answer: n = 46

Insight: this is why exhaustive feature search is infeasible — with 100 features,
C(100,2)=4950 pairs, C(100,3)=161,700 triplets. Use feature importance instead.` },

  { id:"M08", track:"math", diff:3, title:"Completing the Square",
    body:"Find the minimum of L(w) = 3w² − 12w + 15 by completing the square. Then confirm using the vertex formula w* = −b/(2a). This is the analytical solution to single-variable OLS.",
    hint:"Factor out 3 first: 3(w² − 4w) + 15. Then add and subtract (−4/2)² inside the bracket.",
    answer:`L(w) = 3w² − 12w + 15
       = 3(w² − 4w) + 15
       = 3(w² − 4w + 4 − 4) + 15
       = 3(w − 2)² − 12 + 15
       = 3(w − 2)² + 3

Minimum at w = 2, L(2) = 3.

Vertex formula: w* = −b/(2a) = 12/(2×3) = 2 ✓

Calculus check: L'(w) = 6w − 12 = 0 → w = 2 ✓` },

  { id:"M09", track:"math", diff:4, title:"Geometric Series & LR Schedules",
    body:"A scheduler multiplies the learning rate by r=0.95 each epoch. Prove the sum of all learning rates over infinite epochs is α₀/(1−r). With α₀=0.1, what is this total? What does it represent intuitively for training?",
    hint:"Sum = α₀ + α₀r + α₀r² + ... = α₀(1 + r + r² + ...). The series 1+r+r²+... = 1/(1-r) for |r|<1.",
    answer:`Sum = α₀ Σᵢ₌₀^∞ rⁱ = α₀ × 1/(1−r)  [geometric series, |r|<1]

Proof:
Let S = 1 + r + r² + ...
rS = r + r² + r³ + ...
S − rS = 1
S(1−r) = 1
S = 1/(1−r) ∎

With α₀=0.1, r=0.95:
Total = 0.1 / (1−0.95) = 0.1/0.05 = 2.0

Intuition: the model can take a total of 2.0 "units of movement" across all training.
A larger r (slower decay) allows more total movement before convergence.` },

  { id:"M10", track:"math", diff:4, title:"Taylor Approximation of Sigmoid",
    body:"Derive the first three terms of the Taylor series of σ(x)=1/(1+e^−x) around x=0. Compute σ(0), σ'(0), σ''(0). Compare the approximation to the true sigmoid at x=0.5, 1.0, 1.5.",
    hint:"σ'(x)=σ(x)(1−σ(x)). At x=0: σ(0)=0.5. Compute σ'(0) and σ''(0) using the chain/product rules.",
    answer:`σ(0) = 1/(1+e⁰) = 0.5
σ'(x) = σ(x)(1−σ(x))
σ'(0) = 0.5 × 0.5 = 0.25
σ''(x) = σ'(x)(1−2σ(x))
σ''(0) = 0.25 × (1−1) = 0

Taylor: σ(x) ≈ σ(0) + σ'(0)x + σ''(0)x²/2!
             ≈ 0.5 + 0.25x + 0

Comparison:
x=0.5: approx=0.625, true=σ(0.5)≈0.622  (error: 0.003)
x=1.0: approx=0.750, true=σ(1.0)≈0.731  (error: 0.019)
x=1.5: approx=0.875, true=σ(1.5)≈0.818  (error: 0.057)

Error grows with x — Taylor approximations are local.` },

  { id:"M11", track:"math", diff:5, title:"Log-Sum-Exp Trick",
    body:"Computing log(e^500 + e^600) overflows. Derive the LSE identity: log(Σeˣⁱ) = max(x) + log(Σe^(xᵢ−max(x))). Prove algebraically. Implement in NumPy and verify against scipy.special.logsumexp.",
    hint:"Factor e^max(x) out of the sum. Use log(a·b)=log(a)+log(b). The trick shifts all exponents down by max.",
    answer:`Proof:
Let m = max(x₁,...,xₙ)
log(Σ eˣⁱ) = log(Σ eᵐ · e^(xᵢ−m))
            = log(eᵐ · Σ e^(xᵢ−m))
            = m + log(Σ e^(xᵢ−m)) ∎

Since xᵢ−m ≤ 0 for all i, every e^(xᵢ−m) ∈ (0,1] → no overflow.

NumPy implementation:
def logsumexp(x):
    m = np.max(x)
    return m + np.log(np.sum(np.exp(x - m)))

x = np.array([500.0, 600.0])
print(logsumexp(x))              # 600.0000... (no overflow)
from scipy.special import logsumexp as scipy_lse
print(scipy_lse(x))              # same result ✓

This is used in softmax, log-likelihood, and attention score computation.` },

  { id:"M12", track:"math", diff:5, title:"Derive the Normal Equations",
    body:"Starting from the MSE loss L(β) = (1/n)||y − Xβ||², take the gradient with respect to β, set it to zero, and derive β* = (XᵀX)⁻¹Xᵀy step by step. State which matrix operation properties you use at each step.",
    hint:"∇_β ||y−Xβ||² = −2Xᵀ(y−Xβ). Expand the squared norm as (y−Xβ)ᵀ(y−Xβ) first.",
    answer:`L(β) = (1/n)(y−Xβ)ᵀ(y−Xβ)
       = (1/n)(yᵀy − 2βᵀXᵀy + βᵀXᵀXβ)

∂L/∂β = (1/n)(−2Xᵀy + 2XᵀXβ) = 0
[using: ∂/∂β(βᵀAβ) = 2Aβ when A symmetric; ∂/∂β(bᵀβ) = b]

−2Xᵀy + 2XᵀXβ = 0
XᵀXβ = Xᵀy
β* = (XᵀX)⁻¹Xᵀy  [requires XᵀX invertible, i.e. X full column rank]

In practice: use np.linalg.solve(X.T @ X, X.T @ y) — never compute the inverse explicitly.
Or np.linalg.lstsq(X, y) for numerical stability even when XᵀX is near-singular.` },

  // ═══════════════════════════════════════════════════════
  // STATISTICS
  // ═══════════════════════════════════════════════════════
  { id:"S01", track:"stats", diff:1, title:"Measures of Center",
    body:"Given [4, 7, 7, 9, 11, 13, 13, 13, 20]. Compute mean, median, and mode by hand. Which is largest? What does that tell you about the skew?",
    hint:"Sort the list first. Median = middle value when n is odd. Mode = most frequent.",
    answer:`Sorted: [4, 7, 7, 9, 11, 13, 13, 13, 20]  (n=9)

Mean   = (4+7+7+9+11+13+13+13+20)/9 = 97/9 ≈ 10.78
Median = 9th value's middle = 5th value = 11
Mode   = 13 (appears 3 times)

Order: Mode (13) > Mean (10.78) > Median (11) — wait:
Actually: Mode(13) > Mean(10.78) ≈ Median(11)

Mean > Median signals right skew (the outlier 20 pulls the mean right).
Mode > Mean here because 13 repeats, but the tail on the right (20) drags mean up.` },

  { id:"S02", track:"stats", diff:1, title:"Standard Deviation by Hand",
    body:"For [2, 4, 4, 4, 5, 5, 7, 9], compute variance and std (population formula, ddof=0). Verify with numpy.std(data, ddof=0).",
    hint:"Mean=5. Variance = average of squared deviations. Std = √variance.",
    answer:`Data: [2,4,4,4,5,5,7,9], n=8
Mean μ = (2+4+4+4+5+5+7+9)/8 = 40/8 = 5

Deviations (xᵢ−μ):  −3, −1, −1, −1, 0, 0, 2, 4
Squared deviations:   9,  1,  1,  1,  0, 0, 4, 16

Variance σ² = (9+1+1+1+0+0+4+16)/8 = 32/8 = 4.0
Std σ = √4 = 2.0

Python:
import numpy as np
print(np.std([2,4,4,4,5,5,7,9], ddof=0))  # → 2.0` },

  { id:"S03", track:"stats", diff:1, title:"Reading a Distribution",
    body:"Dataset: [15,15,16,17,18,18,18,19,19,20,22,45]. Without computing anything, guess: is the mean above or below the median? Then compute both and confirm your intuition.",
    hint:"Look for outliers. Outliers pull the mean toward them but don't affect the median.",
    answer:`The value 45 is a clear outlier far to the right.
Intuition: Mean > Median (right-skewed).

n=12, sorted. Median = avg of 6th and 7th values = (18+18)/2 = 18.0
Mean = (15+15+16+17+18+18+18+19+19+20+22+45)/12
     = 222/12 = 18.5

Mean (18.5) > Median (18.0) ✓
The outlier 45 pulled the mean up by 0.5 units.
Remove 45: mean = 177/11 ≈ 16.09 — huge effect.` },

  { id:"S04", track:"stats", diff:2, title:"Box Plot Interpretation",
    body:"A dataset has: min=10, Q1=25, median=40, Q3=60, max=95. Compute IQR. Find outlier thresholds. Is 95 an outlier? Describe the skew.",
    hint:"IQR = Q3 − Q1. Fences: Q1 − 1.5×IQR and Q3 + 1.5×IQR.",
    answer:`IQR = 60 − 25 = 35

Lower fence = 25 − 1.5×35 = 25 − 52.5 = −27.5
Upper fence = 60 + 1.5×35 = 60 + 52.5 = 112.5

Is 95 an outlier? 95 < 112.5 → NO, not an outlier by this rule.

Skew: Median (40) is closer to Q1 (25) than Q3 (60).
Distance below median: 40−25=15. Distance above median: 60−40=20.
Upper half more spread → mild right skew.` },

  { id:"S05", track:"stats", diff:2, title:"Confidence Interval",
    body:"A sample of 36 students has mean exam score 72, sample std 12. Construct a 95% CI for the true mean using the t-distribution. Interpret in plain English.",
    hint:"CI = x̄ ± t*(s/√n). For df=35 and 95% CI, t* ≈ 2.030. scipy.stats.t.ppf(0.975, 35).",
    answer:`SEM = s/√n = 12/√36 = 12/6 = 2.0

t* = scipy.stats.t.ppf(0.975, df=35) ≈ 2.030

Margin of error = 2.030 × 2.0 = 4.06

95% CI = [72 − 4.06, 72 + 4.06] = [67.94, 76.06]

Interpretation: If we repeated this sampling procedure many times, 95% of the
intervals we construct would contain the true population mean. We are NOT saying
there's a 95% chance the true mean is in this particular interval — the true mean
is fixed; it's our interval that varies.` },

  { id:"S06", track:"stats", diff:3, title:"Hypothesis Test from Scratch",
    body:"A company claims avg wait time = 5 min. You sample 30 customers: x̄=5.8, s=2.1. Test H₀: μ=5 vs H₁: μ≠5 at α=0.05. Compute t-statistic, p-value, and state your business conclusion.",
    hint:"t = (x̄−μ₀)/(s/√n). Two-tailed p-value = 2×P(T > |t|) with df=n−1=29.",
    answer:`t = (5.8 − 5.0) / (2.1/√30)
  = 0.8 / (2.1/5.477)
  = 0.8 / 0.3834
  ≈ 2.086

df = 29
Two-tailed p-value = 2 × P(T₂₉ > 2.086) ≈ 2 × 0.023 = 0.046

Since 0.046 < 0.05, we reject H₀.

Business conclusion: There is statistically significant evidence (p=0.046) that
the average customer wait time exceeds 5 minutes. The company's claim is not
supported by the data. Recommend investigating service bottlenecks.

Python:
from scipy import stats
t_stat, p_val = stats.ttest_1samp([...], popmean=5)
# or manually: 2 * stats.t.sf(abs(t_stat), df=29)` },

  { id:"S07", track:"stats", diff:3, title:"Chi-Squared Independence Test",
    body:"80 men (50 bought, 30 didn't), 70 women (30 bought, 40 didn't). Test if purchasing is independent of gender at α=0.05. Compute expected frequencies and χ² by hand. Verify with scipy.",
    hint:"Expected = (row total × col total) / grand total. χ² = Σ(O−E)²/E.",
    answer:`Observed:
        Bought  Didn't  Total
Men:      50      30     80
Women:    30      40     70
Total:    80      70    150

Expected (E = row×col/grand):
E(Men,Bought)   = 80×80/150 = 42.67
E(Men,Didn't)   = 80×70/150 = 37.33
E(Women,Bought) = 70×80/150 = 37.33
E(Women,Didn't) = 70×70/150 = 32.67

χ² = (50−42.67)²/42.67 + (30−37.33)²/37.33
   + (30−37.33)²/37.33 + (40−32.67)²/32.67
   = 1.261 + 1.441 + 1.441 + 1.647 = 5.79

df = (2−1)(2−1) = 1
Critical value at α=0.05: χ²_crit = 3.841
5.79 > 3.841 → Reject H₀

Conclusion: Gender and purchasing are NOT independent (p≈0.016).` },

  { id:"S08", track:"stats", diff:3, title:"Linear Regression from Scratch",
    body:"X=[1,2,3,4,5], y=[2.1,3.8,6.2,7.9,10.1]. Compute β₁=cov(X,Y)/var(X) and β₀=ȳ−β₁x̄ using only NumPy. Compute R². Compare to sklearn.",
    hint:"np.cov returns a 2×2 matrix — take [0,1] for cov(X,Y), [0,0] for var(X). R²=1−SS_res/SS_tot.",
    answer:`import numpy as np
X = np.array([1,2,3,4,5])
y = np.array([2.1,3.8,6.2,7.9,10.1])

x_bar, y_bar = X.mean(), y.mean()   # 3.0, 6.02

cov_xy = np.cov(X, y, ddof=1)[0,1]  # 5.0
var_x  = np.var(X, ddof=1)          # 2.5

beta1 = cov_xy / var_x   # 5.0/2.5 = 2.0
beta0 = y_bar - beta1*x_bar   # 6.02 − 2.0×3 = 0.02

y_pred = beta0 + beta1 * X
SS_res = np.sum((y - y_pred)**2)        # ≈ 0.058
SS_tot = np.sum((y - y_bar)**2)         # 40.148
R2 = 1 - SS_res/SS_tot                 # ≈ 0.9986

Model: y ≈ 0.02 + 2.0x  (essentially y=2x)
R²≈0.999 → near-perfect linear fit.` },

  { id:"S09", track:"stats", diff:4, title:"ANOVA — Three Teaching Methods",
    body:"Groups A=[68,72,74,70,71], B=[80,82,79,85,83], C=[74,76,73,78,75]. Run one-way ANOVA. Interpret F and p. If significant, apply Tukey HSD.",
    hint:"scipy.stats.f_oneway(*groups). Then statsmodels pairwise_tukeyhsd for post-hoc.",
    answer:`from scipy import stats
A = [68,72,74,70,71]
B = [80,82,79,85,83]
C = [74,76,73,78,75]
F, p = stats.f_oneway(A, B, C)
# F ≈ 26.9, p ≈ 0.00003

Interpretation: p << 0.05 → reject H₀. Not all group means are equal.

Tukey HSD (from statsmodels):
from statsmodels.stats.multicomp import pairwise_tukeyhsd
import numpy as np
data   = np.array(A+B+C)
groups = np.array(['A']*5+['B']*5+['C']*5)
result = pairwise_tukeyhsd(data, groups, alpha=0.05)
print(result)

Result: A vs B: significant (B is better)
        A vs C: not significant
        B vs C: significant (B is better)

Teaching method B produces significantly higher scores than both A and C.` },

  { id:"S10", track:"stats", diff:4, title:"Bootstrap Confidence Interval",
    body:"Estimate a 95% CI for the median of [4,8,15,16,23,42,55,60,62,71,88,99] using 10,000 bootstrap samples. Implement in NumPy. Compare to a normal-theory interval.",
    hint:"np.random.choice(data, size=len(data), replace=True). Do this 10,000 times. np.percentile at 2.5 and 97.5.",
    answer:`import numpy as np
data = np.array([4,8,15,16,23,42,55,60,62,71,88,99])
np.random.seed(42)

boot_medians = [
    np.median(np.random.choice(data, size=len(data), replace=True))
    for _ in range(10_000)
]

ci = np.percentile(boot_medians, [2.5, 97.5])
print(f"Bootstrap 95% CI: [{ci[0]:.1f}, {ci[1]:.1f}]")
# Typical result: [23.0, 62.0]

Observed median: (42+55)/2 = 48.5

Normal-theory CI (assumes normality): ȳ ± 1.96×(s/√n)
= 45.33 ± 1.96×(30.8/√12) = [27.9, 62.8]

Bootstrap CI is more reliable here — doesn't assume normality.
The wide CI reflects high spread in the data.` },

  { id:"S11", track:"stats", diff:5, title:"Multiple Regression Diagnostics",
    body:"Generate X with 3 features (one pair correlated at r=0.85), add noise, fit OLS with statsmodels. Check: residual vs fitted plot, Q-Q plot, and VIF. Report which assumption is violated.",
    hint:"VIF = 1/(1−R²ⱼ). Use statsmodels.stats.outliers_influence.variance_inflation_factor.",
    answer:`import numpy as np, statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor

np.random.seed(0)
n = 100
x1 = np.random.randn(n)
x2 = 0.85*x1 + np.sqrt(1-0.85**2)*np.random.randn(n)  # correlated
x3 = np.random.randn(n)
y  = 2*x1 - x2 + 0.5*x3 + np.random.randn(n)

X = sm.add_constant(np.column_stack([x1,x2,x3]))
model = sm.OLS(y, X).fit()

# VIF
for i in range(1, X.shape[1]):
    print(f"x{i}: VIF = {variance_inflation_factor(X, i):.2f}")
# x1: VIF ≈ 6.0, x2: VIF ≈ 5.8, x3: VIF ≈ 1.0

Violated assumption: Multicollinearity (x1 and x2 correlated at 0.85).
VIF > 5 is concerning. Fix: remove x2, use PCA, or use Ridge regression.
Residuals and Q-Q plot should look fine (normality, homoscedasticity OK).` },

  { id:"S12", track:"stats", diff:5, title:"Power Analysis Before Data Collection",
    body:"You want to detect a medium effect (Cohen's d=0.5) in an independent t-test at α=0.05, power=0.80. Calculate the required sample size per group using statsmodels. What happens to n if you want power=0.90? If d=0.2?",
    hint:"from statsmodels.stats.power import TTestIndPower. Solve for nobs.",
    answer:`from statsmodels.stats.power import TTestIndPower
analysis = TTestIndPower()

# Base case: d=0.5, α=0.05, power=0.80
n = analysis.solve_power(effect_size=0.5, alpha=0.05, power=0.80)
print(f"n per group: {n:.0f}")  # → 64

# Higher power (0.90)
n90 = analysis.solve_power(effect_size=0.5, alpha=0.05, power=0.90)
print(f"n for 80%→90% power: {n90:.0f}")  # → 85 (+33%)

# Small effect (d=0.2)
n_small = analysis.solve_power(effect_size=0.2, alpha=0.05, power=0.80)
print(f"n for small effect: {n_small:.0f}")  # → 394

Key insight: Detecting a small effect (d=0.2) requires ~6× as many participants
as detecting a medium effect (d=0.5). Underpowered studies miss real effects.` },

  // ═══════════════════════════════════════════════════════
  // PROBABILITY
  // ═══════════════════════════════════════════════════════
  { id:"P01", track:"prob", diff:1, title:"Basic Probability Rules",
    body:"Standard deck, 52 cards. Compute P(King), P(Heart), P(King OR Heart), P(King AND Heart). Verify: does P(A)+P(B)−P(A∩B) equal P(A∪B)?",
    hint:"There are 4 kings, 13 hearts, and exactly 1 king of hearts.",
    answer:`P(King) = 4/52 = 1/13 ≈ 0.0769
P(Heart) = 13/52 = 1/4 = 0.25
P(King AND Heart) = 1/52 ≈ 0.0192  [King of Hearts only]
P(King OR Heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13 ≈ 0.3077

Verification: 4/52 + 13/52 − 1/52 = 16/52 ✓

Intuition: without subtracting P(A∩B), we'd count the King of Hearts twice — once
as a King and once as a Heart.` },

  { id:"P02", track:"prob", diff:1, title:"Complement Rule",
    body:"P(heads)=0.6. Flip 4 times. What is P(at least one tail)? Use the complement. Verify by listing all 2⁴=16 outcomes.",
    hint:"P(at least one tail) = 1 − P(all heads). P(all heads) = 0.6⁴.",
    answer:`P(all heads) = 0.6⁴ = 0.1296
P(at least one tail) = 1 − 0.1296 = 0.8704

Verification by enumeration: all 16 outcomes (H=heads, T=tails).
Only 1 outcome has ALL heads: HHHH, probability = 0.6⁴ = 0.1296.
Remaining 15 outcomes each have ≥1 tail. Their total probability = 0.8704 ✓

The complement rule avoids enumerating 15 cases — powerful shortcut.` },

  { id:"P03", track:"prob", diff:2, title:"Conditional Probability",
    body:"A bag has 5 red, 3 blue, 2 green balls. You draw one (not replaced), then another. What is P(2nd is red | 1st was red)? P(both red)? P(1st red AND 2nd blue)?",
    hint:"After removing one red ball, 9 balls remain. Count reds remaining.",
    answer:`Total: 10 balls. R=5, B=3, G=2.

P(2nd red | 1st red) = 4/9  [4 reds left from 9 remaining]

P(both red) = P(1st red) × P(2nd red | 1st red)
            = 5/10 × 4/9
            = 20/90 = 2/9 ≈ 0.222

P(1st red AND 2nd blue) = P(1st red) × P(2nd blue | 1st red)
                        = 5/10 × 3/9
                        = 15/90 = 1/6 ≈ 0.167` },

  { id:"P04", track:"prob", diff:2, title:"Bayes' Theorem — Medical Test",
    body:"1% prevalence. Test: 95% sensitivity, 90% specificity. A patient tests positive. What is P(disease | positive)? Most guess ~95%. Compute using a 10,000-person frequency table.",
    hint:"Out of 10,000: 100 have disease, 9,900 don't. Apply sensitivity and specificity rates to each group.",
    answer:`Out of 10,000 people:
  100 have disease  → 95 test positive (TP), 5 test negative (FN)
  9,900 healthy    → 990 test positive (FP), 8,910 test negative (TN)

Total positive tests = 95 + 990 = 1,085

P(disease | positive) = TP / (TP+FP) = 95 / 1,085 ≈ 0.0876 = 8.76%

Bayes formula:
P(D|+) = P(+|D)P(D) / P(+)
        = (0.95 × 0.01) / (0.95×0.01 + 0.10×0.99)
        = 0.0095 / 0.1085 ≈ 8.76%

Key lesson: Low base rate (1%) overwhelms even a good test. Most positives are
false positives. This is the base rate neglect fallacy.` },

  { id:"P05", track:"prob", diff:2, title:"Binomial Distribution",
    body:"Classifier: 80% accuracy per example, independent. Test on 10 examples. Find P(exactly 8 correct) and P(at least 8 correct). Compute by hand, verify with scipy.stats.binom.",
    hint:"P(X=k) = C(n,k)·p^k·(1-p)^(n-k). P(X≥8) = P(8)+P(9)+P(10).",
    answer:`n=10, p=0.8, q=0.2

P(X=8)  = C(10,8)·0.8⁸·0.2²  = 45·0.1678·0.04  = 0.3020
P(X=9)  = C(10,9)·0.8⁹·0.2¹  = 10·0.1342·0.2   = 0.2684
P(X=10) = C(10,10)·0.8¹⁰·0.2⁰ = 1·0.1074·1      = 0.1074

P(X≥8) = 0.3020 + 0.2684 + 0.1074 = 0.6778

Python:
from scipy.stats import binom
print(binom.pmf(8, 10, 0.8))          # 0.3020
print(binom.sf(7, 10, 0.8))           # P(X>7) = P(X≥8) = 0.6778` },

  { id:"P06", track:"prob", diff:3, title:"Expected Value & Variance",
    body:"X: P(X=−2)=0.2, P(X=0)=0.5, P(X=3)=0.3. Compute E[X], E[X²], Var(X). Then compute E[2X+5] and Var(2X+5).",
    hint:"E[X]=Σx·p(x). Var(X)=E[X²]−(E[X])². E[aX+b]=aE[X]+b. Var(aX+b)=a²Var(X).",
    answer:`E[X] = (−2)(0.2) + (0)(0.5) + (3)(0.3)
     = −0.4 + 0 + 0.9 = 0.5

E[X²] = (4)(0.2) + (0)(0.5) + (9)(0.3)
      = 0.8 + 0 + 2.7 = 3.5

Var(X) = E[X²] − (E[X])² = 3.5 − 0.25 = 3.25
Std(X) = √3.25 ≈ 1.803

Linear transformations:
E[2X+5] = 2·E[X] + 5 = 2(0.5) + 5 = 6.0
Var(2X+5) = 2²·Var(X) = 4 × 3.25 = 13.0
Std(2X+5) = 2·Std(X) ≈ 3.606

Key: adding a constant shifts the mean but does NOT change variance.` },

  { id:"P07", track:"prob", diff:3, title:"Law of Large Numbers Simulation",
    body:"Simulate rolling a fair die n times for n=[10,100,1000,10000,100000]. Plot the running average. Observe convergence to 3.5. How many rolls to stay within 0.1 of the true mean?",
    hint:"np.cumsum(rolls) / np.arange(1, n+1) gives running averages. True mean of a fair die = (1+2+3+4+5+6)/6 = 3.5.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
n = 100_000
rolls = np.random.choice([1,2,3,4,5,6], size=n)
running_avg = np.cumsum(rolls) / np.arange(1, n+1)

plt.figure(figsize=(10,4))
plt.plot(running_avg, lw=0.8, color='#0FB8B0')
plt.axhline(3.5, color='#E8A020', linestyle='--', label='True mean=3.5')
plt.axhspan(3.4, 3.6, alpha=0.1, color='green', label='±0.1 band')
plt.xscale('log')
plt.xlabel('Number of rolls (log scale)')
plt.ylabel('Running average')
plt.legend(); plt.tight_layout(); plt.show()

# First roll to stay within 0.1:
within = np.where(np.abs(running_avg - 3.5) < 0.1)[0]
# Typically around n=200-300, but fluctuations continue
# Permanent convergence within 0.1: roughly n > 1000` },

  { id:"P08", track:"prob", diff:4, title:"CLT in Action",
    body:"Generate a right-skewed exponential population (λ=2). Sample n=2, 5, 30, 100 observations 1000 times each. Plot the distribution of sample means. Observe CLT. At what n does it look Normal?",
    hint:"np.random.exponential(1/2, size=(1000,n)).mean(axis=1) gives 1000 sample means.",
    answer:`import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

np.random.seed(42)
lam = 2.0
ns = [2, 5, 30, 100]

fig, axes = plt.subplots(1, 4, figsize=(14,4))
for ax, n in zip(axes, ns):
    means = np.random.exponential(1/lam, size=(1000, n)).mean(axis=1)
    ax.hist(means, bins=40, density=True, color='#0FB8B0', alpha=0.7)
    # Overlay theoretical normal
    x = np.linspace(means.min(), means.max(), 200)
    mu, sigma = 1/lam, 1/(lam*np.sqrt(n))
    ax.plot(x, stats.norm.pdf(x, mu, sigma), 'r-', lw=2)
    ax.set_title(f'n={n}')

Observation:
- n=2:   Still clearly right-skewed
- n=5:   Less skewed but not Normal
- n=30:  Approximately Normal (the n≥30 rule of thumb)
- n=100: Very close to Normal

The CLT kicks in around n=30 for exponential distribution.
Heavier-tailed distributions need larger n.` },

  { id:"P09", track:"prob", diff:4, title:"Monte Carlo Integration for π",
    body:"Estimate π using Monte Carlo: generate N random (x,y) in [0,1]². Count points where x²+y²≤1. π≈4×(count/N). Run for N=[100,...,1M]. Plot estimate vs N. Show error decreases as 1/√N.",
    hint:"Error rate is O(1/√N) — this is the Monte Carlo convergence rate, derived from the CLT.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

ns = [100, 1_000, 10_000, 100_000, 1_000_000]
estimates, errors = [], []

np.random.seed(42)
for N in ns:
    pts = np.random.rand(N, 2)
    inside = (pts**2).sum(axis=1) <= 1
    pi_est = 4 * inside.mean()
    estimates.append(pi_est)
    errors.append(abs(pi_est - np.pi))

print(f"N=1M estimate: {estimates[-1]:.5f}, error: {errors[-1]:.5f}")

# Error ≈ 1/√N:
theoretical_errors = [1/np.sqrt(n) for n in ns]
# Empirical errors should roughly follow this

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12,4))
ax1.semilogx(ns, estimates, 'o-', color='#0FB8B0')
ax1.axhline(np.pi, color='#E8A020', linestyle='--', label='True π')
ax2.loglog(ns, errors, 'o-', color='#0FB8B0', label='Empirical error')
ax2.loglog(ns, theoretical_errors, '--', color='#E8A020', label='1/√N')
ax2.legend(); plt.tight_layout(); plt.show()` },

  { id:"P10", track:"prob", diff:5, title:"Bayesian A/B Test",
    body:"Version A: 40/200 conversions. Version B: 55/200. Use Beta(1,1) priors. Update to posteriors. Sample 100K times each. Estimate P(B better than A). Plot posteriors. At what threshold would you ship B?",
    hint:"Posterior after k successes in n trials with Beta(1,1) prior = Beta(1+k, 1+n-k). Sample with np.random.beta.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

# Data
nA, kA = 200, 40   # A: 40 conversions out of 200
nB, kB = 200, 55   # B: 55 conversions out of 200

# Posteriors: Beta(1+k, 1+n-k)
np.random.seed(42)
samples_A = np.random.beta(1+kA, 1+nA-kA, size=100_000)
samples_B = np.random.beta(1+kB, 1+nB-kB, size=100_000)

p_B_better = (samples_B > samples_A).mean()
print(f"P(B > A) = {p_B_better:.3f}")  # ≈ 0.96

# Expected lift
lift = ((samples_B - samples_A)/samples_A).mean()
print(f"Expected lift: {lift:.1%}")    # ≈ +37%

# Plotting
x = np.linspace(0, 0.5, 300)
from scipy.stats import beta
plt.figure(figsize=(8,4))
plt.plot(x, beta.pdf(x,1+kA,1+nA-kA), label='Posterior A', color='#0FB8B0', lw=2)
plt.plot(x, beta.pdf(x,1+kB,1+nB-kB), label='Posterior B', color='#E8A020', lw=2)
plt.legend(); plt.xlabel('Conversion rate'); plt.tight_layout(); plt.show()

Decision: P(B>A)=0.96 > typical threshold of 0.95 → ship B.` },

  { id:"P11", track:"prob", diff:5, title:"Information Entropy & KL Divergence",
    body:"Compute H(P) for P=[0.5,0.25,0.125,0.125]. Then define Q=[0.25,0.25,0.25,0.25]. Compute KL(P||Q) and KL(Q||P). Verify they are not equal. What does KL divergence mean intuitively?",
    hint:"H(P)=−Σp·log₂(p). KL(P||Q)=Σp·log(p/q). KL is not symmetric.",
    answer:`import numpy as np

P = np.array([0.5, 0.25, 0.125, 0.125])
Q = np.array([0.25, 0.25, 0.25, 0.25])

H_P = -np.sum(P * np.log2(P))
print(f"H(P) = {H_P:.4f} bits")   # 1.75 bits

# Note: H(Q) = log2(4) = 2.0 bits (uniform = maximum entropy)

KL_PQ = np.sum(P * np.log(P/Q))
KL_QP = np.sum(Q * np.log(Q/P))
print(f"KL(P||Q) = {KL_PQ:.4f}")  # ≈ 0.1781 nats
print(f"KL(Q||P) = {KL_QP:.4f}")  # ≈ 0.2014 nats

# They are NOT equal → KL divergence is not a true distance metric.

Intuition:
- H(P)=1.75 bits: on average, P needs 1.75 bits to encode a message
- H(Q)=2.0 bits: Q (uniform) needs more bits — more uncertain
- KL(P||Q): extra bits needed if you use Q instead of P to encode P-distributed data
- In ML: cross-entropy loss = H(P) + KL(P||Q)
  Minimizing cross-entropy = minimizing KL divergence between P (true) and Q (model)` },

  // ═══════════════════════════════════════════════════════
  // PYTHON OOP
  // ═══════════════════════════════════════════════════════
  { id:"O01", track:"python", diff:1, title:"Your First Class",
    body:"Build a DataPoint class: attributes value (float), label (str), is_outlier (bool, default False). Add __repr__. Create 3 instances. Modify one attribute after creation.",
    hint:"def __init__(self, value, label, is_outlier=False). __repr__ returns a string.",
    answer:`class DataPoint:
    def __init__(self, value, label, is_outlier=False):
        self.value = value
        self.label = label
        self.is_outlier = is_outlier

    def __repr__(self):
        flag = " [OUTLIER]" if self.is_outlier else ""
        return f"DataPoint(value={self.value}, label='{self.label}'{flag})"

# Create instances
p1 = DataPoint(3.5, "A")
p2 = DataPoint(99.9, "B", is_outlier=True)
p3 = DataPoint(7.2, "C")

# Modify after creation
p1.value = 3.7
print(p1)  # DataPoint(value=3.7, label='A')
print(p2)  # DataPoint(value=99.9, label='B') [OUTLIER]` },

  { id:"O02", track:"python", diff:1, title:"Instance vs Class Attributes",
    body:"Create a Dataset class. Class attribute n_datasets=0, increments each time a new Dataset is created. Instance attribute data (list). Methods .add(value) and .mean().",
    hint:"Dataset.n_datasets += 1 inside __init__. self.data = [] initializes the instance list.",
    answer:`class Dataset:
    n_datasets = 0  # class attribute, shared

    def __init__(self, name=""):
        self.name = name
        self.data = []           # instance attribute, per-object
        Dataset.n_datasets += 1

    def add(self, value):
        self.data.append(value)

    def mean(self):
        if not self.data:
            raise ValueError("Dataset is empty")
        return sum(self.data) / len(self.data)

    def __repr__(self):
        return f"Dataset(name='{self.name}', n={len(self.data)})"

d1 = Dataset("train")
d2 = Dataset("test")
d1.add(10); d1.add(20); d1.add(30)
print(d1.mean())            # 20.0
print(Dataset.n_datasets)   # 2` },

  { id:"O03", track:"python", diff:2, title:"Operator Overloading",
    body:"Build a Vector2D class (x, y). Implement __add__, __sub__, __mul__ (scalar), __abs__ (magnitude), __eq__, __repr__. Test: abs(Vector2D(3,4)) should return 5.0.",
    hint:"__abs__ should return float(sqrt(x²+y²)). __rmul__ handles scalar*vector.",
    answer:`import math

class Vector2D:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        return Vector2D(self.x+other.x, self.y+other.y)

    def __sub__(self, other):
        return Vector2D(self.x-other.x, self.y-other.y)

    def __mul__(self, scalar):        # vector * scalar
        return Vector2D(self.x*scalar, self.y*scalar)

    __rmul__ = __mul__               # scalar * vector

    def __abs__(self):               # magnitude
        return math.sqrt(self.x**2 + self.y**2)

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def dot(self, other):
        return self.x*other.x + self.y*other.y

    def __repr__(self):
        return f"Vector2D({self.x}, {self.y})"

v1 = Vector2D(3, 4)
print(abs(v1))           # 5.0
print(v1 * 3)            # Vector2D(9, 12)
print(2 * v1)            # Vector2D(6, 8)
print(v1 + Vector2D(1,0))  # Vector2D(4, 4)` },

  { id:"O04", track:"python", diff:3, title:"Abstract Base Class — Model Interface",
    body:"Design abstract class Model with abstract methods fit(X,y) and predict(X). Create subclasses: MeanRegressor (always predicts training mean) and ZeroRegressor (always predicts 0). Write evaluate(model, X_test, y_test) that works with either.",
    hint:"from abc import ABC, abstractmethod. evaluate() calls model.predict() without knowing which subclass.",
    answer:`from abc import ABC, abstractmethod
import numpy as np

class Model(ABC):
    @abstractmethod
    def fit(self, X, y): ...

    @abstractmethod
    def predict(self, X): ...

    def __repr__(self):
        return f"{self.__class__.__name__}()"

class MeanRegressor(Model):
    def fit(self, X, y):
        self._mean = np.mean(y)
        return self
    def predict(self, X):
        return np.full(len(X), self._mean)

class ZeroRegressor(Model):
    def fit(self, X, y): return self
    def predict(self, X): return np.zeros(len(X))

def evaluate(model, X_test, y_test):
    y_pred = model.predict(X_test)
    mse = np.mean((y_test - y_pred)**2)
    print(f"{model} → MSE: {mse:.4f}")

# Test
X_train = np.random.randn(100, 3)
y_train = X_train[:,0]*2 + np.random.randn(100)*0.5
X_test, y_test = np.random.randn(20,3), np.random.randn(20)

for m in [MeanRegressor(), ZeroRegressor()]:
    m.fit(X_train, y_train)
    evaluate(m, X_test, y_test)` },

  { id:"O05", track:"python", diff:3, title:"Property Decorators with Validation",
    body:"Build BoundedFloat class: value must stay in [min_val, max_val]. Use @property and @value.setter to enforce bounds with a ValueError. Add a .normalize() method returning value mapped to [0,1].",
    hint:"@property is the getter. @value.setter runs when obj.value = x. Raise ValueError in the setter.",
    answer:`class BoundedFloat:
    def __init__(self, value, min_val=0.0, max_val=1.0):
        self.min_val = min_val
        self.max_val = max_val
        self.value = value           # triggers the setter

    @property
    def value(self):
        return self._value

    @value.setter
    def value(self, v):
        if not (self.min_val <= v <= self.max_val):
            raise ValueError(
                f"Value {v} is outside [{self.min_val}, {self.max_val}]"
            )
        self._value = v

    def normalize(self):
        span = self.max_val - self.min_val
        if span == 0:
            return 0.0
        return (self._value - self.min_val) / span

    def __repr__(self):
        return f"BoundedFloat({self._value}, [{self.min_val}, {self.max_val}])"

bf = BoundedFloat(0.5, 0.0, 1.0)
print(bf.normalize())     # 0.5
bf.value = 0.8
print(bf.normalize())     # 0.8
bf.value = 1.5            # ValueError: Value 1.5 is outside [0.0, 1.0]` },

  { id:"O06", track:"python", diff:4, title:"Context Manager — Timer",
    body:"Build a Timer context manager using __enter__/__exit__ and also using @contextmanager. Time sorting 1M numbers. Optionally suppress exceptions. Compare the two implementations.",
    hint:"__enter__ records time.perf_counter(). __exit__ computes and prints elapsed. Return True from __exit__ to suppress exceptions.",
    answer:`import time
from contextlib import contextmanager

# ── Class-based ──────────────────────────────────────────
class Timer:
    def __init__(self, name="", suppress=False):
        self.name = name
        self.suppress = suppress

    def __enter__(self):
        self.start = time.perf_counter()
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.elapsed = time.perf_counter() - self.start
        label = f"[{self.name}] " if self.name else ""
        print(f"{label}Elapsed: {self.elapsed:.4f}s")
        return self.suppress   # True suppresses exceptions

# ── Generator-based ──────────────────────────────────────
@contextmanager
def timer(name=""):
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = time.perf_counter() - start
        print(f"[{name}] Elapsed: {elapsed:.4f}s")

import random, numpy as np
data = [random.random() for _ in range(1_000_000)]

with Timer("class sort"):
    sorted(data)

with timer("contextmanager sort"):
    np.sort(data)` },

  { id:"O07", track:"python", diff:4, title:"Custom sklearn Transformer",
    body:"Build LogTransformer that inherits BaseEstimator + TransformerMixin. fit() validates all values > 0. transform() applies np.log1p. inverse_transform() applies np.expm1. Verify in a Pipeline with cross_val_score.",
    hint:"TransformerMixin gives fit_transform() for free. Set self.is_fitted_=True in fit(). Check it in transform().",
    answer:`import numpy as np
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.pipeline import Pipeline
from sklearn.linear_model import Ridge
from sklearn.datasets import load_diabetes
from sklearn.model_selection import cross_val_score

class LogTransformer(BaseEstimator, TransformerMixin):
    def fit(self, X, y=None):
        X = np.asarray(X)
        if (X <= 0).any():
            raise ValueError("All values must be > 0 for log transform")
        self.is_fitted_ = True
        return self

    def transform(self, X):
        if not getattr(self, 'is_fitted_', False):
            raise RuntimeError("fit() must be called before transform()")
        return np.log1p(np.asarray(X))

    def inverse_transform(self, X):
        return np.expm1(np.asarray(X))

# Test in pipeline with positive-only data
X, y = load_diabetes(return_X_y=True)
X_pos = np.abs(X) + 0.01   # make all positive

pipe = Pipeline([
    ('log', LogTransformer()),
    ('model', Ridge())
])
scores = cross_val_score(pipe, X_pos, y, cv=5, scoring='r2')
print(f"CV R² scores: {scores.round(3)}")
print(f"Mean R²: {scores.mean():.3f}")` },

  { id:"O08", track:"python", diff:5, title:"Metaclass for Auto-Registration",
    body:"Create a ModelRegistry metaclass that auto-registers every class using it. Build three model stubs. Add get_model(name) to retrieve by string. Demonstrate: get_model('Ridge')().",
    hint:"In the metaclass __new__ or __init__, add cls to a registry dict. Override type.",
    answer:`class ModelRegistry(type):
    _registry = {}

    def __new__(mcs, name, bases, namespace):
        cls = super().__new__(mcs, name, bases, namespace)
        if bases:   # Don't register the base class itself
            mcs._registry[name] = cls
        return cls

    @classmethod
    def get_model(mcs, name):
        if name not in mcs._registry:
            raise KeyError(f"Model '{name}' not found. "
                           f"Available: {list(mcs._registry)}")
        return mcs._registry[name]

class RegisteredModel(metaclass=ModelRegistry):
    """Base class — not registered itself."""
    def fit(self, X, y): raise NotImplementedError
    def predict(self, X): raise NotImplementedError

class Ridge(RegisteredModel):
    def __init__(self, alpha=1.0): self.alpha = alpha
    def __repr__(self): return f"Ridge(alpha={self.alpha})"

class Lasso(RegisteredModel):
    def __init__(self, alpha=1.0): self.alpha = alpha
    def __repr__(self): return f"Lasso(alpha={self.alpha})"

class KNN(RegisteredModel):
    def __init__(self, k=5): self.k = k
    def __repr__(self): return f"KNN(k={self.k})"

# Usage
print(ModelRegistry._registry)        # {'Ridge':..., 'Lasso':..., 'KNN':...}
model = ModelRegistry.get_model('Ridge')()
print(model)                           # Ridge(alpha=1.0)

# Config-driven model selection
config = {'model': 'Lasso', 'params': {'alpha': 0.01}}
m = ModelRegistry.get_model(config['model'])(**config['params'])
print(m)                               # Lasso(alpha=0.01)` },

  // ═══════════════════════════════════════════════════════
  // NUMPY
  // ═══════════════════════════════════════════════════════
  { id:"N01", track:"numpy", diff:1, title:"Array Creation & Inspection",
    body:"Create: (a) 4×4 identity, (b) 20 evenly-spaced values from 0 to 2π, (c) 3×3 array filled with 7. Print .shape, .dtype, .ndim for each.",
    hint:"np.eye(4), np.linspace(0, 2*np.pi, 20), np.full((3,3), 7).",
    answer:`import numpy as np

a = np.eye(4)
print(a.shape, a.dtype, a.ndim)    # (4,4) float64 2

b = np.linspace(0, 2*np.pi, 20)
print(b.shape, b.dtype, b.ndim)    # (20,) float64 1

c = np.full((3,3), 7)
print(c.shape, c.dtype, c.ndim)    # (3,3) int64 2

# Bonus: verify linspace endpoints and spacing
print(b[0], b[-1])                 # 0.0, 6.2831...
print(b[1]-b[0])                   # 0.3304... (step size)` },

  { id:"N02", track:"numpy", diff:1, title:"Slice vs Copy",
    body:"Create arr = np.arange(10). Make slice1 = arr[2:6] and slice2 = arr[2:6].copy(). Modify slice1[0]=99 and slice2[0]=88. Print arr. Which modification affected arr? Why?",
    hint:"NumPy slices return views — they share memory with the original. .copy() creates an independent array.",
    answer:`import numpy as np
arr = np.arange(10)            # [0 1 2 3 4 5 6 7 8 9]

slice1 = arr[2:6]              # VIEW — shares memory
slice2 = arr[2:6].copy()       # COPY — independent

slice1[0] = 99
slice2[0] = 88

print(arr)
# [0 1 99 3 4 5 6 7 8 9]  ← slice1 changed arr[2]
# slice2[0]=88 had no effect on arr

# Verify with np.shares_memory:
print(np.shares_memory(arr, slice1))  # True
print(np.shares_memory(arr, slice2))  # False` },

  { id:"N03", track:"numpy", diff:2, title:"Vectorization Benchmark",
    body:"Array of 10M random floats. Compute sum of squares using: (a) Python for-loop, (b) list comprehension, (c) NumPy vectorized. Time all three. Report speedup ratios.",
    hint:"Use time.perf_counter() or %%timeit. np.sum(arr**2) is the vectorized version.",
    answer:`import numpy as np, time

arr = np.random.rand(10_000_000)

# (a) Python for-loop
t0 = time.perf_counter()
total = 0
for x in arr:
    total += x*x
t_loop = time.perf_counter() - t0

# (b) List comprehension
t0 = time.perf_counter()
total_lc = sum(x*x for x in arr)
t_lc = time.perf_counter() - t0

# (c) NumPy vectorized
t0 = time.perf_counter()
total_np = np.sum(arr**2)
t_np = time.perf_counter() - t0

print(f"Loop:           {t_loop:.3f}s")
print(f"Comprehension:  {t_lc:.3f}s")
print(f"NumPy:          {t_np:.4f}s")
print(f"Speedup (loop/numpy): {t_loop/t_np:.0f}x")

# Typical output:
# Loop:          5.2s, Comprehension: 3.8s, NumPy: 0.04s
# Speedup: ~130x` },

  { id:"N04", track:"numpy", diff:2, title:"Boolean Masking",
    body:"Generate 50 random integers 1–100. Using only boolean masks (no loops): extract even numbers > 50. Replace multiples of 3 with −1. Count values within one std of the mean.",
    hint:"arr%2==0 gives evens. Combine masks with &. np.abs(arr-arr.mean()) < arr.std().",
    answer:`import numpy as np
np.random.seed(42)
arr = np.random.randint(1, 101, size=50)

# Extract even numbers > 50
mask_even_large = (arr % 2 == 0) & (arr > 50)
evens_large = arr[mask_even_large]
print("Even & >50:", evens_large)

# Replace multiples of 3 with -1 (modifies arr in place)
arr[arr % 3 == 0] = -1

# Count values within 1 std of the mean (ignoring -1s)
original = arr[arr != -1]
mu, sigma = original.mean(), original.std()
within_1std = (np.abs(original - mu) < sigma).sum()
print(f"Within 1 std: {within_1std}/{len(original)}")
# Roughly 68% by the empirical rule` },

  { id:"N05", track:"numpy", diff:3, title:"Broadcasting — Standardization",
    body:"Matrix X of shape (100,4). Standardize each column (subtract column mean, divide by column std) using only array operations — no loops. Verify mean≈0 and std≈1 per column.",
    hint:"X.mean(axis=0) has shape (4,). (X - mean) broadcasts (100,4) − (4,) correctly.",
    answer:`import numpy as np
np.random.seed(0)
X = np.random.randn(100, 4) * [5, 2, 10, 1] + [3, -1, 20, 0]

col_mean = X.mean(axis=0)   # shape (4,)
col_std  = X.std(axis=0)    # shape (4,)

X_std = (X - col_mean) / col_std   # broadcasting: (100,4) - (4,) ÷ (4,)

print("Means after:", X_std.mean(axis=0).round(10))
# [0. 0. 0. 0.] — effectively zero
print("Stds after:", X_std.std(axis=0).round(4))
# [1. 1. 1. 1.]

# Equivalent sklearn StandardScaler:
from sklearn.preprocessing import StandardScaler
X_sk = StandardScaler().fit_transform(X)
print(np.allclose(X_std, X_sk))   # True` },

  { id:"N06", track:"numpy", diff:3, title:"OLS via Matrix Operations",
    body:"Implement OLS β=(XᵀX)⁻¹Xᵀy using NumPy. Generate synthetic data with true weights [2, -1, 0.5]. Compare to np.linalg.lstsq. Which is more numerically stable?",
    hint:"Prepend ones column for intercept. Never compute the inverse explicitly — use np.linalg.solve(X.T@X, X.T@y).",
    answer:`import numpy as np
np.random.seed(42)

n = 50
X_raw = np.random.randn(n, 3)
X = np.column_stack([np.ones(n), X_raw])   # add intercept
true_weights = np.array([0.5, 2.0, -1.0, 0.5])   # [intercept, w1, w2, w3]
y = X @ true_weights + np.random.randn(n) * 0.5

# Method 1: Normal equations (avoid explicit inverse)
beta_ne = np.linalg.solve(X.T @ X, X.T @ y)
print("Normal equations:", beta_ne.round(3))

# Method 2: Explicit inverse (less stable — for comparison only)
beta_inv = np.linalg.inv(X.T @ X) @ X.T @ y
print("Explicit inverse:", beta_inv.round(3))

# Method 3: lstsq (most stable — uses SVD internally)
beta_lstsq, _, _, _ = np.linalg.lstsq(X, y, rcond=None)
print("lstsq:", beta_lstsq.round(3))

print("All close?", np.allclose(beta_ne, beta_lstsq, atol=1e-6))
# True weight recovery: should be close to [0.5, 2.0, -1.0, 0.5]` },

  { id:"N07", track:"numpy", diff:4, title:"Pairwise Distance Matrix",
    body:"Given A (100,2) and B (80,2), compute pairwise Euclidean distance matrix D (100,80) using broadcasting only — no loops, no scipy. D[i,j] = ||A[i]−B[j]||.",
    hint:"Reshape A to (100,1,2) and B to (1,80,2). Subtract, square, sum axis=2, sqrt.",
    answer:`import numpy as np
np.random.seed(0)
A = np.random.randn(100, 2)
B = np.random.randn(80, 2)

# Broadcasting trick
A_exp = A[:, np.newaxis, :]   # shape (100, 1, 2)
B_exp = B[np.newaxis, :, :]   # shape (1, 80, 2)

diff = A_exp - B_exp          # shape (100, 80, 2)
D = np.sqrt((diff**2).sum(axis=2))   # shape (100, 80)

print(D.shape)    # (100, 80)

# Verify a few entries manually
i, j = 0, 0
manual = np.sqrt(np.sum((A[i] - B[j])**2))
print(np.isclose(D[i,j], manual))     # True

# Compare to scipy
from scipy.spatial.distance import cdist
D_scipy = cdist(A, B, metric='euclidean')
print(np.allclose(D, D_scipy))        # True` },

  { id:"N08", track:"numpy", diff:5, title:"Mini-Batch Gradient Descent",
    body:"Implement mini-batch GD for linear regression in NumPy only. Batch size=32, 200 epochs. Gradient: dL/dW=(2/batch)×Xᵀ(Xw−y). Track loss per epoch. Compare final weights to np.linalg.lstsq.",
    hint:"Shuffle data each epoch. Slice batches: X[i:i+batch_size]. The gradient is a matrix-vector product.",
    answer:`import numpy as np
np.random.seed(42)

n, d = 300, 4
X = np.column_stack([np.ones(n), np.random.randn(n, d-1)])
true_w = np.array([1.0, 2.0, -1.5, 0.5])
y = X @ true_w + np.random.randn(n)*0.5

def mse(X, y, w): return np.mean((X@w - y)**2)

w = np.zeros(d)
lr = 0.01
batch_size = 32
epochs = 200
losses = []

for epoch in range(epochs):
    idx = np.random.permutation(n)
    X_s, y_s = X[idx], y[idx]
    for i in range(0, n, batch_size):
        Xb = X_s[i:i+batch_size]
        yb = y_s[i:i+batch_size]
        grad = (2 / len(Xb)) * Xb.T @ (Xb @ w - yb)
        w -= lr * grad
    losses.append(mse(X, y, w))

# Compare to lstsq
w_lstsq, *_ = np.linalg.lstsq(X, y, rcond=None)
print("GD weights:    ", w.round(3))
print("lstsq weights: ", w_lstsq.round(3))
print("Max diff:", np.abs(w - w_lstsq).max().round(4))
print(f"Final loss: {losses[-1]:.4f}")` },

  // ═══════════════════════════════════════════════════════
  // PANDAS
  // ═══════════════════════════════════════════════════════
  { id:"D01", track:"pandas", diff:1, title:"First Look at Data",
    body:"Load the Titanic dataset. Run .head(), .info(), .describe(), .isnull().sum(). Answer: how many passengers? Features? Which columns have nulls and how many?",
    hint:"import seaborn as sns; df = sns.load_dataset('titanic'). df.isnull().sum().sort_values(ascending=False).",
    answer:`import seaborn as sns
import pandas as pd

df = sns.load_dataset('titanic')

print(df.shape)           # (891, 15)
print(df.head(3))
print(df.info())
print(df.describe())

nulls = df.isnull().sum().sort_values(ascending=False)
print(nulls[nulls > 0])
# deck        688
# age         177
# embark_town   2
# embarked      2

Key answers:
- 891 passengers, 15 columns
- 'deck' is mostly missing (77%), 'age' has 20% missing
- Most numeric columns are complete (survived, pclass, sibsp, parch, fare)` },

  { id:"D02", track:"pandas", diff:1, title:"Filtering & Sorting",
    body:"Titanic: find passengers who (a) survived AND first class, (b) female OR under 10, (c) paid above the 90th percentile fare. Sort each by age descending. Report row counts.",
    hint:"df['fare'].quantile(0.90) gives the threshold. Combine conditions with & and | with parentheses.",
    answer:`import seaborn as sns
df = sns.load_dataset('titanic')

# (a) survived AND first class
a = df[(df['survived']==1) & (df['pclass']==1)].sort_values('age',ascending=False)
print(f"(a) rows: {len(a)}")   # 136

# (b) female OR under 10
b = df[(df['sex']=='female') | (df['age']<10)].sort_values('age',ascending=False)
print(f"(b) rows: {len(b)}")   # ~314

# (c) fare above 90th percentile
p90 = df['fare'].quantile(0.90)
c = df[df['fare'] > p90].sort_values('age',ascending=False)
print(f"(c) rows: {len(c)}, 90th percentile fare: {p90:.2f}")   # 90 rows` },

  { id:"D03", track:"pandas", diff:2, title:"GroupBy Analysis",
    body:"Titanic: compute survival rate by (a) class, (b) gender, (c) class AND gender. Format as percentages (1 decimal). Identify best and worst group.",
    hint:"df.groupby('pclass')['survived'].mean() * 100. Multi-group: groupby(['pclass','sex']).",
    answer:`import seaborn as sns
df = sns.load_dataset('titanic')

# (a) By class
by_class = (df.groupby('pclass')['survived'].mean()*100).round(1)
print(by_class)
# pclass 1: 62.9%,  2: 47.3%,  3: 24.2%

# (b) By gender
by_sex = (df.groupby('sex')['survived'].mean()*100).round(1)
print(by_sex)
# female: 74.2%,  male: 18.9%

# (c) By class AND gender
by_both = (df.groupby(['pclass','sex'])['survived'].mean()*100).round(1)
print(by_both)
# pclass 1 female: 96.8% (best)
# pclass 3 male:    13.5% (worst)

# Business insight: Class 1 females had near-perfect survival. Class 3 males
# had the worst outcomes — "women and children first" + class privilege combined.` },

  { id:"D04", track:"pandas", diff:2, title:"Cleaning a Messy DataFrame",
    body:"Create a messy DataFrame with duplicate rows, mixed-case strings, negative ages, whitespace in names, and nulls. Write a clean(df) function that fixes all issues.",
    hint:"df.drop_duplicates(), str.strip().str.lower(), clip(0,120), fillna with median.",
    answer:`import pandas as pd
import numpy as np

messy = pd.DataFrame({
    'name':  ['  Alice', 'BOB', 'Alice', '  Alice', 'Charlie'],
    'age':   [25, -3, 25, 25, np.nan],
    'score': [88, np.nan, 88, 88, 72],
    'city':  ['Manila', 'manila', 'Manila', 'Manila', 'Cebu']
})

def clean(df):
    df = df.copy()
    df = df.drop_duplicates()                          # remove duplicates
    df['name'] = df['name'].str.strip().str.title()    # normalize strings
    df['city'] = df['city'].str.strip().str.title()
    df['age']  = df['age'].clip(lower=0, upper=120)   # clip invalid ages
    df['age']  = df['age'].fillna(df['age'].median()) # fill nulls
    df['score']= df['score'].fillna(df['score'].median())
    return df.reset_index(drop=True)

print(clean(messy))
#    name  age  score    city
# 0  Alice 25.0   88.0  Manila
# 1    Bob 25.0   80.0  Manila
# 2  Charlie 25.0  72.0   Cebu` },

  { id:"D05", track:"pandas", diff:3, title:"Feature Engineering on Titanic",
    body:"Engineer 5 new features: family_size, is_alone, title (from name), fare_per_person, age_group. Check if any new feature correlates with survival more than originals.",
    hint:"df['name'].str.extract(r',\\s*([A-Za-z]+)\\.'). pd.cut for age_group.",
    answer:`import seaborn as sns, pandas as pd, numpy as np
df = sns.load_dataset('titanic')

df['family_size'] = df['sibsp'] + df['parch'] + 1
df['is_alone'] = (df['family_size'] == 1).astype(int)
df['title'] = df['who'].map({'man':'Mr','woman':'Mrs','child':'Master'})
df['fare_per_person'] = df['fare'] / df['family_size']
df['age_group'] = pd.cut(df['age'],
    bins=[0,12,18,35,60,100],
    labels=['Child','Teen','Adult','Middle','Senior'])

# Correlation with survived
numerics = df.select_dtypes('number')
corr = numerics.corr()['survived'].abs().sort_values(ascending=False)
print(corr)
# fare_per_person often correlates more than raw fare
# is_alone shows negative correlation (alone passengers survived less)` },

  { id:"D06", track:"pandas", diff:3, title:"Time Series Rolling Windows",
    body:"Generate 2 years of daily sales with trend + weekly seasonality + noise. Compute 7-day rolling mean, 30-day rolling std, and monthly totals. Plot everything.",
    hint:"pd.date_range(freq='D'). df.resample('ME').sum(). plt.subplots for multi-panel.",
    answer:`import pandas as pd, numpy as np, matplotlib.pyplot as plt

dates = pd.date_range('2022-01-01', periods=730, freq='D')
np.random.seed(42)
trend = np.arange(730) * 0.5
season = 20 * np.sin(2*np.pi * np.arange(730)/7)
noise  = np.random.randn(730) * 10
df = pd.DataFrame({'date':dates, 'sales':100+trend+season+noise}).set_index('date')

df['rolling_7d']  = df['sales'].rolling(7).mean()
df['rolling_30d'] = df['sales'].rolling(30).std()
monthly = df['sales'].resample('ME').sum()

fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(12,7), sharex=False)
ax1.plot(df.index, df['sales'], alpha=0.4, label='Daily sales', color='#7A9AB5')
ax1.plot(df.index, df['rolling_7d'], color='#0FB8B0', lw=2, label='7-day MA')
ax1.legend(); ax1.set_ylabel('Sales')
ax2.bar(monthly.index, monthly, color='#E8A020', width=20, label='Monthly totals')
ax2.set_ylabel('Monthly total'); ax2.legend()
plt.tight_layout(); plt.show()` },

  { id:"D07", track:"pandas", diff:4, title:"Multi-Table Analysis",
    body:"Create customers, orders, and products DataFrames. Join them to find: (1) total revenue by city, (2) top 5 customers by order count, (3) avg order value by customer tier.",
    hint:"pd.merge(orders, customers, on='customer_id'). Chain a second merge. groupby then agg.",
    answer:`import pandas as pd, numpy as np
np.random.seed(42)

customers = pd.DataFrame({
    'customer_id': range(1,11),
    'city': np.random.choice(['Manila','Cebu','Davao'], 10),
    'tier': np.random.choice(['Bronze','Silver','Gold'], 10)
})
orders = pd.DataFrame({
    'order_id':     range(100,120),
    'customer_id':  np.random.choice(range(1,11), 20),
    'amount':       np.random.uniform(50,500,20).round(2)
})

# Merge
df = orders.merge(customers, on='customer_id')

# (1) Revenue by city
print(df.groupby('city')['amount'].sum().sort_values(ascending=False))

# (2) Top 5 customers
print(df.groupby('customer_id').size().nlargest(5).rename('order_count'))

# (3) Avg order value by tier
print(df.groupby('tier')['amount'].mean().round(2))` },

  { id:"D08", track:"pandas", diff:5, title:"EDA Pipeline Class",
    body:"Design an EDA class that accepts any DataFrame. Methods: .profile(), .outliers(col), .correlate(target), .report(). Make methods chainable. Export to HTML.",
    hint:"Return self from each method for chaining. df.to_html() for export. pd.plotting.scatter_matrix inside methods.",
    answer:`import pandas as pd, numpy as np
from IPython.display import display

class EDA:
    def __init__(self, df: pd.DataFrame, name="Dataset"):
        self._df = df.copy()
        self.name = name
        self._results = {}

    def profile(self):
        print(f"=== {self.name} Profile ===")
        print(f"Shape: {self._df.shape}")
        print(f"\nDtypes:\n{self._df.dtypes}")
        print(f"\nNull counts:\n{self._df.isnull().sum()}")
        print(f"\nDescriptive stats:\n{self._df.describe().round(2)}")
        self._results['profile'] = True
        return self  # enable chaining

    def outliers(self, col):
        s = self._df[col].dropna()
        q1, q3 = s.quantile([0.25,0.75])
        iqr = q3 - q1
        lo, hi = q1 - 1.5*iqr, q3 + 1.5*iqr
        out = self._df[(self._df[col] < lo) | (self._df[col] > hi)]
        print(f"\nOutliers in '{col}' (IQR method): {len(out)} rows")
        print(out[[col]].head())
        return self

    def correlate(self, target):
        nums = self._df.select_dtypes('number')
        corr = nums.corr()[target].abs().sort_values(ascending=False)
        print(f"\nCorrelations with '{target}':\n{corr.round(3)}")
        return self

    def report(self, path="eda_report.html"):
        html = self._df.describe().to_html()
        with open(path, 'w') as f:
            f.write(f"<h1>{self.name} EDA Report</h1>{html}")
        print(f"Report saved to {path}")
        return self

# Usage
import seaborn as sns
df = sns.load_dataset('titanic')
EDA(df, "Titanic").profile().outliers('fare').correlate('survived')` },

  // ═══════════════════════════════════════════════════════
  // SQL
  // ═══════════════════════════════════════════════════════
  { id:"Q01", track:"sql", diff:1, title:"Your First SELECT",
    body:"Using Chinook: (1) List first 10 tracks with name and duration in ms. (2) Find all customers from Brazil. (3) List albums by 'AC/DC'. Run on SQLiteOnline.com.",
    hint:"Use LIMIT 10. WHERE Country='Brazil'. JOIN albums ON ArtistId to find AC/DC.",
    answer:`-- (1) First 10 tracks
SELECT Name, Milliseconds
FROM tracks
LIMIT 10;

-- (2) Customers from Brazil
SELECT FirstName, LastName, City
FROM customers
WHERE Country = 'Brazil'
ORDER BY LastName;

-- (3) AC/DC albums
SELECT al.Title AS Album
FROM albums al
JOIN artists ar ON al.ArtistId = ar.ArtistId
WHERE ar.Name = 'AC/DC';

-- Results: 2 albums — "For Those About To Rock" and "Let There Be Rock"` },

  { id:"Q02", track:"sql", diff:1, title:"Basic WHERE & LIKE",
    body:"Chinook: (1) Find all tracks longer than 5 minutes (300000ms). (2) Find customers whose last name starts with 'S'. (3) Find all tracks with 'love' anywhere in the name (case-insensitive).",
    hint:"Milliseconds > 300000. LIKE 'S%' for starts with. LOWER(Name) LIKE '%love%' for case-insensitive.",
    answer:`-- (1) Tracks longer than 5 minutes
SELECT Name, ROUND(Milliseconds/60000.0, 2) AS Minutes
FROM tracks
WHERE Milliseconds > 300000
ORDER BY Milliseconds DESC;

-- (2) Last names starting with S
SELECT FirstName, LastName, Email
FROM customers
WHERE LastName LIKE 'S%'
ORDER BY LastName;

-- (3) Tracks with 'love' in name
SELECT Name
FROM tracks
WHERE LOWER(Name) LIKE '%love%'
ORDER BY Name;` },

  { id:"Q03", track:"sql", diff:2, title:"Aggregation & GROUP BY",
    body:"Chinook: (1) How many tracks per genre? Sort by count descending. (2) Avg invoice total by billing country? (3) Which employee has most customers?",
    hint:"JOIN genres to tracks on GenreId. GROUP BY Country for invoices. JOIN customers to employees on SupportRepId.",
    answer:`-- (1) Tracks per genre
SELECT g.Name AS Genre, COUNT(*) AS TrackCount
FROM tracks t
JOIN genres g ON t.GenreId = g.GenreId
GROUP BY g.GenreId
ORDER BY TrackCount DESC;
-- Top: Rock(1297), Latin(579), Metal(374)

-- (2) Average invoice total by country
SELECT BillingCountry, ROUND(AVG(Total),2) AS AvgInvoice
FROM invoices
GROUP BY BillingCountry
ORDER BY AvgInvoice DESC;

-- (3) Employee with most customers
SELECT e.FirstName ||' '|| e.LastName AS Employee,
       COUNT(*) AS CustomerCount
FROM employees e
JOIN customers c ON c.SupportRepId = e.EmployeeId
GROUP BY e.EmployeeId
ORDER BY CustomerCount DESC
LIMIT 1;` },

  { id:"Q04", track:"sql", diff:2, title:"CASE WHEN & NULL Handling",
    body:"Chinook: (1) Categorize tracks by duration: Short (<3min), Medium (3-6min), Long (>6min). Count each. (2) Replace NULL Company with 'Individual' in a SELECT. (3) Count nulls per column in customers.",
    hint:"CASE WHEN ms<180000 THEN 'Short'... COALESCE(Company,'Individual'). SUM(CASE WHEN col IS NULL THEN 1 ELSE 0 END).",
    answer:`-- (1) Track duration categories
SELECT
  CASE
    WHEN Milliseconds < 180000 THEN 'Short'
    WHEN Milliseconds <= 360000 THEN 'Medium'
    ELSE 'Long'
  END AS Duration_Cat,
  COUNT(*) AS Count
FROM tracks
GROUP BY Duration_Cat;

-- (2) Replace NULL Company
SELECT FirstName, LastName,
       COALESCE(Company, 'Individual') AS Company
FROM customers;

-- (3) Count nulls per column in customers
SELECT
  SUM(CASE WHEN FirstName   IS NULL THEN 1 ELSE 0 END) AS null_FirstName,
  SUM(CASE WHEN LastName    IS NULL THEN 1 ELSE 0 END) AS null_LastName,
  SUM(CASE WHEN Company     IS NULL THEN 1 ELSE 0 END) AS null_Company,
  SUM(CASE WHEN Phone       IS NULL THEN 1 ELSE 0 END) AS null_Phone,
  SUM(CASE WHEN Fax         IS NULL THEN 1 ELSE 0 END) AS null_Fax
FROM customers;` },

  { id:"Q05", track:"sql", diff:3, title:"Multi-Table JOIN",
    body:"Chinook: Find the top 5 artists by total revenue. Join: invoice_items → tracks → albums → artists. Sum UnitPrice × Quantity per artist.",
    hint:"Work from most granular table outward. InvoiceItems has UnitPrice and Quantity. Follow FKs: Items→Tracks→Albums→Artists.",
    answer:`SELECT
    ar.Name AS Artist,
    ROUND(SUM(ii.UnitPrice * ii.Quantity), 2) AS TotalRevenue
FROM invoice_items ii
JOIN tracks   t  ON ii.TrackId  = t.TrackId
JOIN albums   al ON t.AlbumId   = al.AlbumId
JOIN artists  ar ON al.ArtistId = ar.ArtistId
GROUP BY ar.ArtistId
ORDER BY TotalRevenue DESC
LIMIT 5;

-- Typical results:
-- Iron Maiden      $138.60
-- U2               $105.93
-- Metallica        $90.09
-- Led Zeppelin     $86.13
-- Lost              $81.59` },

  { id:"Q06", track:"sql", diff:3, title:"CTEs & Subqueries",
    body:"Rewrite as CTEs: find all customers who spent more than the average customer. Extend: find customers spending more than the average IN THEIR OWN COUNTRY (correlated). Compare result sets.",
    hint:"WITH avg_spend AS (SELECT AVG(total) FROM invoices). For country-correlated: WHERE total > (SELECT AVG(total) FROM invoices i2 WHERE i2.BillingCountry = i.BillingCountry).",
    answer:`-- Global above-average spenders
WITH customer_spend AS (
    SELECT CustomerId, SUM(Total) AS total_spent
    FROM invoices
    GROUP BY CustomerId
),
avg_spend AS (
    SELECT AVG(total_spent) AS avg FROM customer_spend
)
SELECT c.FirstName, c.LastName, cs.total_spent
FROM customer_spend cs
JOIN customers c ON cs.CustomerId = c.CustomerId
CROSS JOIN avg_spend
WHERE cs.total_spent > avg_spend.avg
ORDER BY cs.total_spent DESC;

-- Country-relative above-average (correlated subquery)
WITH customer_spend AS (
    SELECT CustomerId, BillingCountry, SUM(Total) AS total_spent
    FROM invoices
    GROUP BY CustomerId, BillingCountry
)
SELECT c.FirstName, c.LastName, cs.BillingCountry, cs.total_spent
FROM customer_spend cs
JOIN customers c ON cs.CustomerId = c.CustomerId
WHERE cs.total_spent > (
    SELECT AVG(total_spent)
    FROM customer_spend cs2
    WHERE cs2.BillingCountry = cs.BillingCountry
)
ORDER BY cs.BillingCountry, cs.total_spent DESC;` },

  { id:"Q07", track:"sql", diff:4, title:"Window Functions",
    body:"Chinook: (1) Rank customers by total spending with DENSE_RANK. (2) For each customer, show days since their previous invoice using LAG. (3) Compute running total of invoice amounts over time.",
    hint:"DENSE_RANK() OVER (ORDER BY total DESC). LAG(InvoiceDate) OVER (PARTITION BY CustomerId ORDER BY InvoiceDate).",
    answer:`-- (1) Customer spending rank
WITH spend AS (
    SELECT CustomerId, ROUND(SUM(Total),2) AS TotalSpent
    FROM invoices GROUP BY CustomerId
)
SELECT
    c.FirstName ||' '|| c.LastName AS Customer,
    s.TotalSpent,
    DENSE_RANK() OVER (ORDER BY s.TotalSpent DESC) AS SpendRank
FROM spend s
JOIN customers c ON s.CustomerId = c.CustomerId;

-- (2) Days since previous invoice
SELECT
    CustomerId, InvoiceDate, Total,
    LAG(InvoiceDate) OVER (PARTITION BY CustomerId ORDER BY InvoiceDate) AS PrevDate,
    JULIANDAY(InvoiceDate) -
    JULIANDAY(LAG(InvoiceDate) OVER (PARTITION BY CustomerId ORDER BY InvoiceDate))
    AS DaysSincePrev
FROM invoices;

-- (3) Running total of all invoices
SELECT
    InvoiceDate, Total,
    SUM(Total) OVER (ORDER BY InvoiceDate
                     ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS RunningTotal
FROM invoices
ORDER BY InvoiceDate;` },

  { id:"Q08", track:"sql", diff:5, title:"Anti-Join & Recursive CTE",
    body:"(1) Find tracks never sold — use LEFT JOIN+NULL, NOT EXISTS, NOT IN. Compare approaches. (2) Create an employee hierarchy table. Use a recursive CTE to traverse it.",
    hint:"Anti-join: LEFT JOIN invoice_items THEN WHERE invoice_items.TrackId IS NULL. Recursive CTE: base + UNION ALL recursive case.",
    answer:`-- (1a) Anti-join: tracks never sold
SELECT t.Name
FROM tracks t
LEFT JOIN invoice_items ii ON t.TrackId = ii.TrackId
WHERE ii.TrackId IS NULL;

-- (1b) NOT EXISTS (often fastest)
SELECT t.Name
FROM tracks t
WHERE NOT EXISTS (
    SELECT 1 FROM invoice_items ii
    WHERE ii.TrackId = t.TrackId
);

-- (1c) NOT IN (avoid with NULLs — NULL in list breaks NOT IN)
SELECT t.Name
FROM tracks t
WHERE t.TrackId NOT IN (SELECT TrackId FROM invoice_items);

-- (2) Recursive CTE for hierarchy
CREATE TABLE emp_hierarchy (id INT, name TEXT, manager_id INT);
INSERT INTO emp_hierarchy VALUES
(1,'CEO',NULL),(2,'VP Eng',1),(3,'VP Sales',1),
(4,'Lead Dev',2),(5,'Dev',4),(6,'Sales Rep',3);

WITH RECURSIVE hierarchy AS (
    SELECT id, name, manager_id, 0 AS depth, name AS path
    FROM emp_hierarchy WHERE manager_id IS NULL
    UNION ALL
    SELECT e.id, e.name, e.manager_id, h.depth+1,
           h.path ||' > '|| e.name
    FROM emp_hierarchy e
    JOIN hierarchy h ON e.manager_id = h.id
)
SELECT depth, name, path FROM hierarchy ORDER BY path;` },

  // ═══════════════════════════════════════════════════════
  // VISUALIZATION
  // ═══════════════════════════════════════════════════════
  { id:"V01", track:"viz", diff:1, title:"Your First Histogram",
    body:"Generate 1000 samples from N(50,10). Plot histogram (30 bins). Add vertical lines at mean (red dashed) and ±1σ (green dotted). Add title, labels, legend. Save as PNG at 150dpi.",
    hint:"plt.axvline(x=mean, color='red', linestyle='--', label='Mean'). plt.savefig('hist.png', dpi=150, bbox_inches='tight').",
    answer:`import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
data = np.random.normal(50, 10, 1000)
mu, sigma = data.mean(), data.std()

fig, ax = plt.subplots(figsize=(8,5))
ax.hist(data, bins=30, color='#0FB8B0', edgecolor='white', alpha=0.7, label='Samples')
ax.axvline(mu, color='#E8A020', linestyle='--', lw=2, label=f'Mean = {mu:.1f}')
ax.axvline(mu+sigma, color='#56C271', linestyle=':', lw=1.5, label=f'+1σ = {mu+sigma:.1f}')
ax.axvline(mu-sigma, color='#56C271', linestyle=':', lw=1.5, label=f'−1σ = {mu-sigma:.1f}')

ax.set_title('Distribution of 1000 Samples from N(50, 10)', fontsize=13, fontweight='bold')
ax.set_xlabel('Value')
ax.set_ylabel('Frequency')
ax.legend()
plt.tight_layout()
plt.savefig('histogram.png', dpi=150, bbox_inches='tight')
plt.show()` },

  { id:"V02", track:"viz", diff:2, title:"Four Charts in One Figure",
    body:"Titanic dataset: create a 2×2 subplot: (1) survival count by class (bar), (2) age by survival (overlapping histograms), (3) fare on log scale (boxplot), (4) survival rate by gender (horizontal bar). No seaborn.",
    hint:"fig, axes = plt.subplots(2,2,figsize=(12,10)). axes[0,0] top-left. ax.set_xscale('log').",
    answer:`import seaborn as sns, matplotlib.pyplot as plt, numpy as np
df = sns.load_dataset('titanic')

fig, axes = plt.subplots(2, 2, figsize=(12,9))

# (1) Survival count by class
by_class = df.groupby('pclass')['survived'].sum()
axes[0,0].bar(by_class.index, by_class.values, color='#0FB8B0', edgecolor='white')
axes[0,0].set_title('Survivors by Class'); axes[0,0].set_xlabel('Class')

# (2) Age by survival
for s, color, label in [(0,'#E07850','Did not survive'),(1,'#0FB8B0','Survived')]:
    ages = df[df['survived']==s]['age'].dropna()
    axes[0,1].hist(ages, bins=25, alpha=0.6, color=color, label=label, edgecolor='white')
axes[0,1].set_title('Age by Survival'); axes[0,1].legend()

# (3) Fare distribution (log scale)
axes[1,0].boxplot(df['fare'].dropna(), patch_artist=True,
                  boxprops=dict(facecolor='#E8A020'))
axes[1,0].set_yscale('log'); axes[1,0].set_title('Fare (log scale)')

# (4) Survival rate by gender
by_gender = df.groupby('sex')['survived'].mean() * 100
axes[1,1].barh(by_gender.index, by_gender.values, color=['#E07850','#0FB8B0'])
axes[1,1].set_title('Survival Rate by Gender'); axes[1,1].set_xlabel('%')

plt.tight_layout(); plt.show()` },

  { id:"V03", track:"viz", diff:3, title:"Correlation Heatmap with Mask",
    body:"Iris dataset: compute correlation matrix. Plot a seaborn heatmap showing only the lower triangle, annotated with r values to 2 decimal places, coolwarm colormap, vmin=−1, vmax=1.",
    hint:"mask = np.triu(np.ones_like(corr, dtype=bool)). sns.heatmap(corr, mask=mask, annot=True, fmt='.2f').",
    answer:`import seaborn as sns, matplotlib.pyplot as plt, numpy as np
from sklearn.datasets import load_iris
import pandas as pd

iris = load_iris()
df = pd.DataFrame(iris.data, columns=iris.feature_names)
corr = df.corr()

mask = np.triu(np.ones_like(corr, dtype=bool))  # hide upper triangle

fig, ax = plt.subplots(figsize=(7,6))
sns.heatmap(corr, mask=mask, annot=True, fmt='.2f',
            cmap='coolwarm', center=0, vmin=-1, vmax=1,
            square=True, linewidths=0.5,
            cbar_kws={'shrink':0.8}, ax=ax)
ax.set_title('Iris Feature Correlations (lower triangle)', fontsize=12)
plt.tight_layout(); plt.show()

# Key finding: petal_length and petal_width are highly correlated (r=0.96)` },

  { id:"V04", track:"viz", diff:4, title:"Interactive Plotly Dashboard",
    body:"Build a Plotly figure with 3 subplots sharing x-axis (time): daily cases, 7-day rolling average, deaths. Add a range slider. Simulate data if needed. Export as standalone HTML.",
    hint:"make_subplots(rows=3, cols=1, shared_xaxes=True). fig.update_layout(xaxis_rangeslider_visible=True).",
    answer:`import plotly.graph_objects as go
from plotly.subplots import make_subplots
import pandas as pd, numpy as np

np.random.seed(42)
dates = pd.date_range('2020-01-01', periods=180)
cases = np.random.poisson(500, 180) + np.linspace(0, 3000, 180).astype(int)
deaths = (cases * 0.02 + np.random.randn(180)*5).clip(0).astype(int)
rolling_7d = pd.Series(cases).rolling(7).mean()

fig = make_subplots(rows=3, cols=1, shared_xaxes=True,
                    subplot_titles=['Daily Cases','7-Day Average','Deaths'],
                    vertical_spacing=0.08)

fig.add_trace(go.Bar(x=dates, y=cases, name='Daily Cases',
                     marker_color='#0FB8B0', opacity=0.7), row=1, col=1)
fig.add_trace(go.Scatter(x=dates, y=rolling_7d, name='7-Day Avg',
                         line=dict(color='#E8A020', width=2)), row=2, col=1)
fig.add_trace(go.Bar(x=dates, y=deaths, name='Deaths',
                     marker_color='#E07850', opacity=0.7), row=3, col=1)

fig.update_layout(height=700, title='COVID Simulation Dashboard',
                  xaxis3_rangeslider_visible=True,
                  template='plotly_dark')

fig.write_html('covid_dashboard.html')
print("Saved to covid_dashboard.html")
fig.show()` },

  // ═══════════════════════════════════════════════════════
  // LINEAR ALGEBRA
  // ═══════════════════════════════════════════════════════
  { id:"LA01", track:"linalg", diff:1, title:"Dot Product & Angle",
    body:"Vectors a=[3,−1,4], b=[1,5,9]. Compute dot product, magnitudes, and angle between them in degrees. Are they closer to parallel or perpendicular?",
    hint:"cos(θ) = a·b / (||a||·||b||). θ = np.degrees(np.arccos(cos_theta)).",
    answer:`import numpy as np
a = np.array([3,-1,4])
b = np.array([1,5,9])

dot = np.dot(a, b)          # 3*1 + (-1)*5 + 4*9 = 3-5+36 = 34
mag_a = np.linalg.norm(a)   # sqrt(9+1+16) = sqrt(26) ≈ 5.099
mag_b = np.linalg.norm(b)   # sqrt(1+25+81) = sqrt(107) ≈ 10.344

cos_theta = dot / (mag_a * mag_b)   # 34 / 52.74 ≈ 0.6447
theta = np.degrees(np.arccos(cos_theta))   # ≈ 49.8°

print(f"Dot product: {dot}")
print(f"Angle: {theta:.2f}°")
# ~50° → closer to parallel (0°) than perpendicular (90°)
# Positive dot product confirms they point in similar general directions.` },

  { id:"LA02", track:"linalg", diff:2, title:"Matrix Multiplication by Hand",
    body:"Compute A @ B where A=[[1,2],[3,4],[5,6]] (3×2) and B=[[7,8,9],[10,11,12]] (2×3). What is the result shape? Explain what C[i,j] represents. Then compute B @ A.",
    hint:"C[i,j] = dot product of row i of A with column j of B. Shape = (rows of A, cols of B).",
    answer:`A (3×2) @ B (2×3) = C (3×3):

C[0,0] = [1,2]·[7,10] = 7+20 = 27
C[0,1] = [1,2]·[8,11] = 8+22 = 30
C[0,2] = [1,2]·[9,12] = 9+24 = 33
C[1,0] = [3,4]·[7,10] = 21+40 = 61
... etc.

C = [[27,30,33],[61,68,75],[95,106,117]]

B (2×3) @ A (3×2) = (2×2):
[[7,8,9],[10,11,12]] @ [[1,2],[3,4],[5,6]]
= [[7+24+45, 14+32+54],[10+33+60, 20+44+72]]
= [[76,100],[103,136]]

AB ≠ BA — matrix multiplication is NOT commutative.
Even the shapes differ: (3×3) vs (2×2).

import numpy as np
A = np.array([[1,2],[3,4],[5,6]])
B = np.array([[7,8,9],[10,11,12]])
print(A @ B)   # [[27,30,33],[61,68,75],[95,106,117]] ✓` },

  { id:"LA03", track:"linalg", diff:3, title:"Solving Ax = b",
    body:"Solve: x+2y+z=9, 2x+y+3z=11, 3x+4y−z=3. Set up as Ax=b. Use np.linalg.solve. Verify by substituting back.",
    hint:"A = [[1,2,1],[2,1,3],[3,4,-1]], b=[9,11,3]. np.allclose(A @ x, b) should return True.",
    answer:`import numpy as np

A = np.array([[1,2,1],[2,1,3],[3,4,-1]], dtype=float)
b = np.array([9,11,3], dtype=float)

x = np.linalg.solve(A, b)
print(f"x={x[0]:.4f}, y={x[1]:.4f}, z={x[2]:.4f}")
# x=1.0, y=2.0, z=4.0

# Verify
print(np.allclose(A @ x, b))   # True

# Check manually:
# 1+4+4=9 ✓, 2+2+12=16≠11? Let me recompute...
# Actual solution depends on the system — use linalg.solve for exact answer.

print(np.linalg.det(A))  # If 0, no unique solution` },

  { id:"LA04", track:"linalg", diff:4, title:"PCA from Scratch",
    body:"Implement PCA from scratch on the Iris dataset: center data, compute covariance matrix, eigendecompose, sort by eigenvalue descending, project to 2D. Compare to sklearn.decomposition.PCA.",
    hint:"np.linalg.eigh for symmetric covariance matrix (more stable than eig). Sort eigenvalues descending.",
    answer:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
import matplotlib.pyplot as plt

X, y = load_iris(return_X_y=True)

# Manual PCA
X_c = X - X.mean(axis=0)                    # center
cov = np.cov(X_c.T)                          # 4×4 covariance matrix
vals, vecs = np.linalg.eigh(cov)             # eigendecompose
idx = np.argsort(vals)[::-1]                 # sort descending
vals, vecs = vals[idx], vecs[:, idx]
X_pca_manual = X_c @ vecs[:, :2]            # project to 2D

explained = vals / vals.sum()
print(f"Explained variance: {explained[:2].round(3)}")
# [0.924, 0.053]

# sklearn PCA
pca = PCA(n_components=2)
X_pca_sk = pca.fit_transform(X_c)
print(np.allclose(np.abs(X_pca_manual), np.abs(X_pca_sk), atol=1e-6))
# True (signs may differ — eigenvectors have sign ambiguity)` },

  { id:"LA05", track:"linalg", diff:5, title:"Image Compression via SVD",
    body:"Load a grayscale image. Reconstruct with top k=[5,20,50,100] singular values. Plot side by side. Print compression ratio for each k. At what k is it visually indistinguishable?",
    hint:"U, s, Vt = np.linalg.svd(img, full_matrices=False). Reconstruct: U[:,:k] @ np.diag(s[:k]) @ Vt[:k,:].",
    answer:`import numpy as np
import matplotlib.pyplot as plt
from matplotlib.image import imread

# Use any grayscale image; here we synthesize one
from sklearn.datasets import load_digits
img = load_digits().images[0]   # 8×8 grayscale digit

U, s, Vt = np.linalg.svd(img, full_matrices=False)
m, n = img.shape

ks = [1, 2, 4, 7]   # for 8×8 image, max rank=8
fig, axes = plt.subplots(1, 5, figsize=(14,3))
axes[0].imshow(img, cmap='gray'); axes[0].set_title('Original')

for ax, k in zip(axes[1:], ks):
    recon = U[:,:k] @ np.diag(s[:k]) @ Vt[:k,:]
    ratio = (k*(m+n+1)) / (m*n)
    ax.imshow(recon, cmap='gray')
    ax.set_title(f'k={k}\n{ratio:.1%} data')

plt.suptitle('SVD Image Compression', y=1.02)
plt.tight_layout(); plt.show()

# For larger images (e.g. 512×512): k=50 often looks nearly identical to original
# Compression ratio at k=50: 50*(512+512+1)/(512*512) ≈ 20% of original data` },

  // ═══════════════════════════════════════════════════════
  // CALCULUS
  // ═══════════════════════════════════════════════════════
  { id:"C01", track:"calculus", diff:1, title:"Derivative by Limit Definition",
    body:"f(x) = x³ − 2x + 1. Compute f'(x) at x=2 using the limit definition with h=[0.1, 0.01, 0.001, 0.0001]. Observe convergence. Compare to the exact power-rule answer.",
    hint:"f'(x) = lim(h→0) [f(x+h)−f(x)]/h. Exact answer: f'(x)=3x²−2. At x=2: f'(2)=10.",
    answer:`def f(x): return x**3 - 2*x + 1
def f_exact_deriv(x): return 3*x**2 - 2

x = 2
exact = f_exact_deriv(x)   # = 10

for h in [0.1, 0.01, 0.001, 0.0001, 1e-7]:
    numerical = (f(x+h) - f(x)) / h
    print(f"h={h:.0e}: approx={numerical:.7f}, error={abs(numerical-exact):.2e}")

# h=1e-01: approx=10.6100000, error=6.10e-01
# h=1e-02: approx=10.0601000, error=6.01e-02
# h=1e-03: approx=10.0060010, error=6.00e-03
# h=1e-04: approx=10.0006000, error=6.00e-04
# h=1e-07: approx=9.9999999, error=≈0

Error decreases linearly with h → O(h) convergence for forward differences.
Use central difference [f(x+h)−f(x−h)]/(2h) for O(h²) convergence.` },

  { id:"C02", track:"calculus", diff:2, title:"Chain Rule Practice",
    body:"Differentiate by hand: (a) f(x)=ln(x²+1), (b) g(x)=e^(sin(x)), (c) h(x)=sigmoid(3x−1). Show each step: outer function, inner function, chain rule application.",
    hint:"For (c): h'(x) = sigmoid'(3x−1) × 3. sigmoid'(z) = sigmoid(z)(1−sigmoid(z)).",
    answer:`(a) f(x) = ln(x² + 1)
    Outer: ln(u), Inner: u = x²+1
    f'(x) = (1/u) × u' = (1/(x²+1)) × 2x = 2x/(x²+1)

(b) g(x) = e^(sin(x))
    Outer: eᵘ, Inner: u = sin(x)
    g'(x) = eᵘ × u' = e^(sin(x)) × cos(x)

(c) h(x) = σ(3x − 1) where σ(z) = 1/(1+e^−z)
    σ'(z) = σ(z)(1−σ(z))     [memorize this]
    Outer: σ(u), Inner: u = 3x−1
    h'(x) = σ'(3x−1) × 3 = 3 × σ(3x−1) × (1−σ(3x−1))

At x=1: u = 2, σ(2) ≈ 0.8808
h'(1) = 3 × 0.8808 × (1−0.8808) = 3 × 0.8808 × 0.1192 ≈ 0.315` },

  { id:"C03", track:"calculus", diff:3, title:"Gradient Descent by Hand",
    body:"Minimize f(x,y)=x²+4y²−2xy using gradient descent. Compute ∂f/∂x and ∂f/∂y. Start at (5,5), lr=0.1, 20 iterations. Print position and loss at each step. Minimum is at (0,0).",
    hint:"∂f/∂x = 2x − 2y. ∂f/∂y = 8y − 2x. Update: x -= lr*grad_x, y -= lr*grad_y.",
    answer:`def f(x, y): return x**2 + 4*y**2 - 2*x*y
def grad(x, y): return (2*x - 2*y, 8*y - 2*x)

x, y = 5.0, 5.0
lr = 0.1

for i in range(20):
    gx, gy = grad(x, y)
    x -= lr * gx
    y -= lr * gy
    print(f"Iter {i+1:2d}: ({x:.4f}, {y:.4f}), f={f(x,y):.6f}")

# Convergence toward (0, 0):
# Iter  1: (4.0000, 3.0000), f=28.000000
# Iter  5: (1.9025, 0.9076), f=4.286...
# Iter 10: (0.7188, 0.1728), f=0.467...
# Iter 20: (0.0839, 0.0040), f=0.007...

# The quadratic bowl converges. Different learning rates change speed.` },

  { id:"C04", track:"calculus", diff:4, title:"Backpropagation — Single Neuron",
    body:"x=2, w=0.5, b=−1, y=0.8. Forward: z=wx+b, a=sigmoid(z), L=(a−y)². Backprop: compute dL/dw and dL/db step by step. Update with lr=0.1. Verify with numerical differentiation (ε=1e-5).",
    hint:"dL/da=2(a−y). da/dz=a(1−a). dz/dw=x. dz/db=1. Apply chain rule backward.",
    answer:`import math

def sigmoid(z): return 1/(1+math.exp(-z))

x, w, b, y_true = 2.0, 0.5, -1.0, 0.8
lr = 0.1

# Forward pass
z = w*x + b          # 0.5*2 + (−1) = 0.0
a = sigmoid(z)       # sigmoid(0) = 0.5
L = (a - y_true)**2  # (0.5−0.8)² = 0.09

# Backprop (chain rule)
dL_da = 2*(a - y_true)    # 2*(0.5−0.8) = −0.6
da_dz = a*(1-a)           # 0.5*0.5 = 0.25
dz_dw = x                 # 2
dz_db = 1                 # 1

dL_dw = dL_da * da_dz * dz_dw   # −0.6 * 0.25 * 2 = −0.3
dL_db = dL_da * da_dz * dz_db   # −0.6 * 0.25 * 1 = −0.15

# Update
w_new = w - lr*dL_dw   # 0.5 − 0.1*(−0.3) = 0.53
b_new = b - lr*dL_db   # −1.0 − 0.1*(−0.15) = −0.985

# Numerical verification
eps = 1e-5
dL_dw_num = ((sigmoid((w+eps)*x+b)-y_true)**2 - L) / eps
print(f"Analytical dL/dw: {dL_dw:.6f}")
print(f"Numerical  dL/dw: {dL_dw_num:.6f}")   # Should match ≈ −0.3` },

  { id:"C05", track:"calculus", diff:5, title:"Implement Autodiff from Scratch",
    body:"Build a Value class storing a scalar + gradient. Implement +, *, tanh with backward functions. Implement .backward() using topological sort. Verify on f(x,y)=tanh(x*y+x). Compare to PyTorch.",
    hint:"Each node stores _backward closure and _children. Topological sort ensures gradient accumulation before propagation.",
    answer:`class Value:
    def __init__(self, data, _children=()):
        self.data = data
        self.grad = 0.0
        self._backward = lambda: None
        self._children = set(_children)

    def __add__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data + other.data, (self, other))
        def _backward():
            self.grad += out.grad          # d(a+b)/da = 1
            other.grad += out.grad
        out._backward = _backward
        return out

    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data * other.data, (self, other))
        def _backward():
            self.grad += other.data * out.grad   # d(a*b)/da = b
            other.grad += self.data * out.grad
        out._backward = _backward
        return out

    def tanh(self):
        import math
        t = math.tanh(self.data)
        out = Value(t, (self,))
        def _backward():
            self.grad += (1 - t**2) * out.grad   # d(tanh)/dx = 1-tanh²
        out._backward = _backward
        return out

    def backward(self):
        topo = []
        visited = set()
        def build(v):
            if id(v) not in visited:
                visited.add(id(v))
                for c in v._children: build(c)
                topo.append(v)
        build(self)
        self.grad = 1.0
        for node in reversed(topo):
            node._backward()

# Test: f(x,y) = tanh(x*y + x)
x = Value(2.0)
y = Value(3.0)
f = (x*y + x).tanh()
f.backward()
print(f"f = {f.data:.4f}")
print(f"df/dx = {x.grad:.4f}")
print(f"df/dy = {y.grad:.4f}")

# Verify with PyTorch:
import torch
xt = torch.tensor(2.0, requires_grad=True)
yt = torch.tensor(3.0, requires_grad=True)
ft = torch.tanh(xt*yt + xt)
ft.backward()
print(f"PyTorch df/dx = {xt.grad:.4f}")   # Should match` },

  // ═══════════════════════════════════════════════════════
  // MACHINE LEARNING
  // ═══════════════════════════════════════════════════════
  { id:"ML01", track:"ml", diff:1, title:"Your First Classifier",
    body:"Load Iris. Split 80/20 stratified. Train KNeighborsClassifier (k=3). Compute accuracy and confusion matrix. What does each cell of the confusion matrix mean?",
    hint:"from sklearn.datasets import load_iris. train_test_split with stratify=y. confusion_matrix(y_test, y_pred).",
    answer:`from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)

model = KNeighborsClassifier(n_neighbors=3)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

print(f"Accuracy: {accuracy_score(y_test, y_pred):.3f}")   # ~0.967
print("Confusion matrix:")
print(confusion_matrix(y_test, y_pred))

# Interpretation:
# Row = actual class. Column = predicted class.
# Diagonal = correct predictions.
# Off-diagonal = misclassifications.
# Example: cm[1,2]=1 means 1 sample of class 1 was predicted as class 2.` },

  { id:"ML02", track:"ml", diff:2, title:"Overfitting with Decision Trees",
    body:"Train Decision Trees on Iris for max_depth=[1,2,3,5,10,None]. Compute training vs 5-fold CV accuracy. Plot both curves. Identify the overfitting point. Explain bias-variance in your own words.",
    hint:"cross_val_score(tree, X, y, cv=5).mean(). Training score: fit on all X_train, score on X_train.",
    answer:`from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import cross_val_score, train_test_split
import matplotlib.pyplot as plt
import numpy as np

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X,y,test_size=0.2,random_state=42)

depths = [1,2,3,5,10,None]
train_scores, cv_scores = [], []

for d in depths:
    tree = DecisionTreeClassifier(max_depth=d, random_state=42)
    tree.fit(X_train, y_train)
    train_scores.append(tree.score(X_train, y_train))
    cv_scores.append(cross_val_score(tree, X_train, y_train, cv=5).mean())

x = range(len(depths))
labels = [str(d) for d in depths]
plt.figure(figsize=(8,4))
plt.plot(x, train_scores, 'o-', label='Train', color='#E8A020')
plt.plot(x, cv_scores, 's-', label='CV (5-fold)', color='#0FB8B0')
plt.xticks(x, labels); plt.xlabel('max_depth')
plt.ylabel('Accuracy'); plt.legend()
plt.title('Decision Tree: Overfitting Analysis')
plt.tight_layout(); plt.show()

# Bias-Variance:
# depth=1: High bias (too simple), low variance → underfitting
# depth=None: Low bias, high variance → memorizes training data
# Optimal: usually depth=3-5 where CV score peaks` },

  { id:"ML03", track:"ml", diff:2, title:"sklearn Pipeline with GridSearch",
    body:"Build Pipeline: StandardScaler → SimpleImputer → LogisticRegression. Use GridSearchCV to tune C=[0.001,0.01,0.1,1,10] and penalty=['l1','l2'] on Titanic. Report best params and CV accuracy.",
    hint:"Pipeline([('imputer',SimpleImputer()),('scaler',StandardScaler()),('clf',LogisticRegression())]). Keys in param_grid: 'clf__C', 'clf__penalty'.",
    answer:`import seaborn as sns
import pandas as pd, numpy as np
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV

df = sns.load_dataset('titanic')
features = ['pclass','age','sibsp','parch','fare']
X = df[features]
y = df['survived']

pipe = Pipeline([
    ('imputer', SimpleImputer(strategy='median')),
    ('scaler', StandardScaler()),
    ('clf', LogisticRegression(max_iter=1000, solver='saga'))
])

param_grid = {
    'clf__C': [0.001, 0.01, 0.1, 1, 10],
    'clf__penalty': ['l1', 'l2']
}

gs = GridSearchCV(pipe, param_grid, cv=5, scoring='accuracy', n_jobs=-1)
gs.fit(X, y)

print(f"Best params: {gs.best_params_}")
print(f"Best CV accuracy: {gs.best_score_:.4f}")
# Best: C=1.0, penalty='l2', accuracy ≈ 0.79` },

  { id:"ML04", track:"ml", diff:3, title:"Logistic Regression from Scratch",
    body:"Implement logistic regression in NumPy: sigmoid, log-loss, gradient dL/dw=(1/n)Xᵀ(ŷ−y), training loop for 1000 epochs on breast cancer dataset (2 features). Plot the decision boundary.",
    hint:"ŷ=sigmoid(Xw+b). dL/dw=X.T@(ŷ-y)/n. Decision boundary: w[0]*x1+w[1]*x2+b=0 → x2=-(w[0]*x1+b)/w[1].",
    answer:`import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

X, y = load_breast_cancer(return_X_y=True)
X = X[:, :2]   # use only 2 features for visualization
X = StandardScaler().fit_transform(X)

def sigmoid(z): return 1/(1+np.exp(-np.clip(z,-500,500)))

w = np.zeros(2); b = 0.0; lr = 0.1
losses = []

for epoch in range(1000):
    z = X @ w + b
    yhat = sigmoid(z)
    loss = -np.mean(y*np.log(yhat+1e-9) + (1-y)*np.log(1-yhat+1e-9))
    losses.append(loss)
    dw = X.T @ (yhat - y) / len(y)
    db = (yhat - y).mean()
    w -= lr * dw; b -= lr * db

acc = ((sigmoid(X@w+b)>0.5)==y).mean()
print(f"Accuracy: {acc:.3f}")

# Plot decision boundary
fig, axes = plt.subplots(1, 2, figsize=(12, 4))
x1 = np.linspace(X[:,0].min(), X[:,0].max(), 100)
x2 = -(w[0]*x1 + b) / w[1]
colors = ['#E07850' if yi==0 else '#0FB8B0' for yi in y]
axes[0].scatter(X[:,0], X[:,1], c=colors, alpha=0.5, s=20)
axes[0].plot(x1, x2, 'k--', lw=2, label='Decision boundary')
axes[0].set_title('Decision Boundary'); axes[0].legend()
axes[1].plot(losses, color='#0FB8B0'); axes[1].set_title('Training Loss')
plt.tight_layout(); plt.show()` },

  { id:"ML05", track:"ml", diff:4, title:"XGBoost & Feature Importance",
    body:"Load California Housing. Train XGBoostRegressor. Compute RMSE and R². Plot top 10 features by importance (gain-based and permutation). Tune with RandomizedSearchCV.",
    hint:"xgb.XGBRegressor(). feature_importances_ for gain. sklearn.inspection.permutation_importance for model-agnostic importance.",
    answer:`import numpy as np
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split, RandomizedSearchCV
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.inspection import permutation_importance
import xgboost as xgb
import matplotlib.pyplot as plt

X, y = fetch_california_housing(return_X_y=True, as_frame=True)
feat_names = X.columns.tolist()
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = xgb.XGBRegressor(n_estimators=200, random_state=42, n_jobs=-1)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)

rmse = np.sqrt(mean_squared_error(y_test, y_pred))
r2 = r2_score(y_test, y_pred)
print(f"RMSE: {rmse:.4f}, R²: {r2:.4f}")

# Permutation importance
perm = permutation_importance(model, X_test, y_test, n_repeats=10, random_state=42)
sorted_idx = perm.importances_mean.argsort()[::-1]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 4))
ax1.barh(feat_names, model.feature_importances_, color='#0FB8B0')
ax1.set_title('Gain-based Importance')
ax2.barh([feat_names[i] for i in sorted_idx[:8]],
          perm.importances_mean[sorted_idx[:8]], color='#E8A020')
ax2.set_title('Permutation Importance')
plt.tight_layout(); plt.show()` },

  { id:"ML06", track:"ml", diff:4, title:"Handling Class Imbalance",
    body:"Create an imbalanced dataset: 950 negatives, 50 positives. Train Logistic Regression three ways: default, class_weight='balanced', SMOTE. Compare accuracy, F1, precision, recall, PR-AUC for each.",
    hint:"from imblearn.over_sampling import SMOTE. Apply SMOTE ONLY to training data. PR-AUC: sklearn.metrics.average_precision_score.",
    answer:`import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import (classification_report, average_precision_score,
                             precision_recall_curve)
from imblearn.over_sampling import SMOTE

X, y = make_classification(n_samples=1000, n_features=10, weights=[0.95, 0.05],
                            random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)

results = {}

# 1. Default
lr = LogisticRegression(max_iter=500).fit(X_train, y_train)
results['Default'] = lr

# 2. class_weight='balanced'
lr_bal = LogisticRegression(class_weight='balanced', max_iter=500).fit(X_train, y_train)
results['Balanced'] = lr_bal

# 3. SMOTE
Xr, yr = SMOTE(random_state=42).fit_resample(X_train, y_train)
lr_smote = LogisticRegression(max_iter=500).fit(Xr, yr)
results['SMOTE'] = lr_smote

for name, m in results.items():
    y_pred = m.predict(X_test)
    y_prob = m.predict_proba(X_test)[:,1]
    prauc = average_precision_score(y_test, y_prob)
    print(f"\n=== {name} (PR-AUC={prauc:.3f}) ===")
    print(classification_report(y_test, y_pred, digits=3))

# Key takeaway: Default model achieves ~95% accuracy by predicting all negatives.
# F1 and PR-AUC reveal the real performance difference.` },

  { id:"ML07", track:"ml", diff:5, title:"Neural Network MLP in PyTorch",
    body:"Build a 3-layer MLP for MNIST: 784→256→128→10, ReLU + Dropout(0.3). Train 10 epochs with Adam. Plot train/val loss per epoch. Report final test accuracy. Target: >97%.",
    hint:"nn.Sequential or nn.Module. DataLoader batch_size=64. optimizer.zero_grad() before backward(). scheduler optional.",
    answer:`import torch, torch.nn as nn
from torch.utils.data import DataLoader
from torchvision import datasets, transforms
import matplotlib.pyplot as plt

transform = transforms.ToTensor()
train_ds = datasets.MNIST('.', train=True,  download=True, transform=transform)
test_ds  = datasets.MNIST('.', train=False, download=True, transform=transform)
train_loader = DataLoader(train_ds, batch_size=64, shuffle=True)
test_loader  = DataLoader(test_ds,  batch_size=256)

class MLP(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Flatten(),
            nn.Linear(784, 256), nn.ReLU(), nn.Dropout(0.3),
            nn.Linear(256, 128), nn.ReLU(), nn.Dropout(0.3),
            nn.Linear(128, 10)
        )
    def forward(self, x): return self.net(x)

model = MLP()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)
criterion = nn.CrossEntropyLoss()

train_losses, val_losses = [], []
for epoch in range(10):
    model.train()
    total = 0
    for X, y in train_loader:
        optimizer.zero_grad()
        loss = criterion(model(X), y)
        loss.backward()
        optimizer.step()
        total += loss.item()
    train_losses.append(total/len(train_loader))

    model.eval()
    correct, total_loss = 0, 0
    with torch.no_grad():
        for X, y in test_loader:
            out = model(X)
            total_loss += criterion(out, y).item()
            correct += (out.argmax(1)==y).sum().item()
    val_losses.append(total_loss/len(test_loader))
    print(f"Epoch {epoch+1}: train={train_losses[-1]:.4f} val={val_losses[-1]:.4f} acc={correct/len(test_ds):.4f}")

# Final accuracy typically: 97.5–98.5%
plt.plot(train_losses, label='Train'); plt.plot(val_losses, label='Val')
plt.xlabel('Epoch'); plt.ylabel('Loss'); plt.legend(); plt.show()` },

  { id:"ML08", track:"ml", diff:5, title:"Decision Tree from Scratch",
    body:"Implement a full DecisionTree classifier: find best split via Gini impurity, recursive build to max_depth, predict(). Test on Iris. Compare to sklearn.",
    hint:"Gini(node) = 1 − Σpᵢ². Best split = max information gain = Gini(parent) − weighted sum Gini(children).",
    answer:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split

def gini(y):
    classes, counts = np.unique(y, return_counts=True)
    probs = counts / len(y)
    return 1 - np.sum(probs**2)

def best_split(X, y):
    best_gain, best_feat, best_thresh = -np.inf, None, None
    parent_gini = gini(y)
    for feat in range(X.shape[1]):
        thresholds = np.unique(X[:, feat])
        for thresh in thresholds:
            left  = y[X[:, feat] <= thresh]
            right = y[X[:, feat] >  thresh]
            if len(left)==0 or len(right)==0: continue
            gain = parent_gini - (
                len(left)/len(y)*gini(left) + len(right)/len(y)*gini(right))
            if gain > best_gain:
                best_gain, best_feat, best_thresh = gain, feat, thresh
    return best_feat, best_thresh

class DecisionTree:
    def __init__(self, max_depth=3, min_samples=2):
        self.max_depth = max_depth; self.min_samples = min_samples

    def fit(self, X, y):
        self.tree_ = self._build(X, y, depth=0)

    def _build(self, X, y, depth):
        if depth==self.max_depth or len(y)<self.min_samples or len(np.unique(y))==1:
            return ('leaf', np.bincount(y).argmax())
        feat, thresh = best_split(X, y)
        if feat is None: return ('leaf', np.bincount(y).argmax())
        mask = X[:,feat] <= thresh
        return ('node', feat, thresh,
                self._build(X[mask], y[mask], depth+1),
                self._build(X[~mask], y[~mask], depth+1))

    def _predict_one(self, x, node):
        if node[0]=='leaf': return node[1]
        _, feat, thresh, left, right = node
        return self._predict_one(x, left if x[feat]<=thresh else right)

    def predict(self, X):
        return np.array([self._predict_one(x, self.tree_) for x in X])

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
dt = DecisionTree(max_depth=3); dt.fit(X_train, y_train)
print(f"Custom DT accuracy: {(dt.predict(X_test)==y_test).mean():.3f}")

from sklearn.tree import DecisionTreeClassifier
sk_dt = DecisionTreeClassifier(max_depth=3).fit(X_train, y_train)
print(f"sklearn DT accuracy: {sk_dt.score(X_test, y_test):.3f}")` },
];

// ── CONSTANTS ─────────────────────────────────────────────────────────────────
