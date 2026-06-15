// DS & ML Problem Sets — Constants + Extra Problems
// Author: ACCOS
// Depends on: problems.js (must be loaded first)

const DIFF_LABELS  = { 1:"VERY EASY", 2:"EASY", 3:"MEDIUM", 4:"HARD", 5:"EXPERT" };
const TRACK_LABELS = {
  math:"Math", stats:"Statistics", prob:"Probability", python:"Python OOP",
  numpy:"NumPy", pandas:"Pandas", sql:"SQL", viz:"Visualization",
  linalg:"Linear Algebra", calculus:"Calculus", ml:"Machine Learning"
};


// ─────────────────────────────────────────────────────────────────────────────
// EXTRA PROBLEMS  (fills tracks to 117)
// ─────────────────────────────────────────────────────────────────────────────
// 31 additional problems — brings total to 117
// Includes the 4 from old file (LA06, ML09, ML10, V05) plus 27 new ones

const EXTRA_PROBLEMS = [

  // ── PROBABILITY (1 more → 12) ──────────────────────────────────────────────
  { id:"P12", track:"prob", diff:3, title:"Independence vs Mutual Exclusivity",
    body:"Two events A and B: P(A)=0.4, P(B)=0.3. For each case below, determine whether A and B can be independent, mutually exclusive, or neither — and compute P(A∪B): (a) P(A∩B)=0.12, (b) P(A∩B)=0, (c) P(A∩B)=0.10.",
    hint:"Independence: P(A∩B)=P(A)×P(B). Mutual exclusivity: P(A∩B)=0. These are mutually exclusive concepts when P(A)>0 and P(B)>0.",
    answer:`P(A)=0.4, P(B)=0.3. Check of independence: P(A)×P(B)=0.12.

(a) P(A∩B)=0.12
  Independent? 0.12 = 0.4×0.3 = 0.12 ✓ → YES, independent
  Mutually exclusive? P(A∩B)≠0 → NO
  P(A∪B) = 0.4+0.3−0.12 = 0.58

(b) P(A∩B)=0
  Independent? 0 ≠ 0.12 → NO
  Mutually exclusive? P(A∩B)=0 → YES
  P(A∪B) = 0.4+0.3−0 = 0.70

(c) P(A∩B)=0.10
  Independent? 0.10 ≠ 0.12 → NO
  Mutually exclusive? 0.10 ≠ 0 → NO
  P(A∪B) = 0.4+0.3−0.10 = 0.60 — neither property holds

Key insight: If P(A)>0 and P(B)>0, events CANNOT be both independent
and mutually exclusive. Independent events always have P(A∩B)>0.` },

  // ── PYTHON OOP (2 more → 10) ───────────────────────────────────────────────
  { id:"O09", track:"python", diff:2, title:"Generator for Batching Data",
    body:"Write a batch_generator(data, batch_size) generator function that yields lists of batch_size items. Handle the last batch gracefully (may be smaller). Then wrap it in a class DataLoader with __iter__ and __len__. Test with 100 items, batch_size=32.",
    hint:"Use yield inside a for-loop with range(0, len(data), batch_size). __iter__ should return a generator. __len__ = ceil(n/batch_size).",
    answer:`import math

def batch_generator(data, batch_size):
    for i in range(0, len(data), batch_size):
        yield data[i : i + batch_size]

class DataLoader:
    def __init__(self, data, batch_size=32, shuffle=False):
        self.data = list(data)
        self.batch_size = batch_size
        self.shuffle = shuffle

    def __len__(self):
        return math.ceil(len(self.data) / self.batch_size)

    def __iter__(self):
        data = self.data.copy()
        if self.shuffle:
            import random
            random.shuffle(data)
        return batch_generator(data, self.batch_size)

    def __repr__(self):
        return f"DataLoader(n={len(self.data)}, batch_size={self.batch_size}, batches={len(self)})"

# Test
data = list(range(100))
loader = DataLoader(data, batch_size=32)
print(loader)           # DataLoader(n=100, batch_size=32, batches=4)
print(len(loader))      # 4
for i, batch in enumerate(loader):
    print(f"Batch {i}: {len(batch)} items")
# Batch 0: 32, Batch 1: 32, Batch 2: 32, Batch 3: 4` },

  { id:"O10", track:"python", diff:3, title:"Mixin for Serialization",
    body:"Create a JSONMixin that adds .to_json() and .from_json(cls, s) methods to any class. Then create a ModelConfig dataclass that inherits from JSONMixin. Test round-trip: config → JSON string → back to config. Verify fields match.",
    hint:"import json. to_json: json.dumps(self.__dict__). from_json: cls(**json.loads(s)). Use @classmethod for from_json.",
    answer:`import json
from dataclasses import dataclass, asdict

class JSONMixin:
    def to_json(self) -> str:
        # Works with dataclasses and plain classes
        data = asdict(self) if hasattr(self, '__dataclass_fields__') else self.__dict__
        return json.dumps(data, indent=2)

    @classmethod
    def from_json(cls, s: str):
        return cls(**json.loads(s))

    def __eq__(self, other):
        return self.__class__ == other.__class__ and self.__dict__ == other.__dict__

@dataclass
class ModelConfig(JSONMixin):
    n_estimators: int   = 100
    max_depth:    int   = 5
    learning_rate:float = 0.01
    subsample:    float = 0.8
    name:         str   = "xgboost"

# Test round-trip
cfg = ModelConfig(n_estimators=200, max_depth=7, learning_rate=0.05)
print(cfg.to_json())

restored = ModelConfig.from_json(cfg.to_json())
print(restored)
print(cfg == restored)    # True — round-trip preserves all fields

# Useful for: saving experiment configs alongside trained models
import pathlib
pathlib.Path("config.json").write_text(cfg.to_json())` },

  // ── NUMPY (2 more → 10) ───────────────────────────────────────────────────
  { id:"N09", track:"numpy", diff:3, title:"Rolling Window with stride_tricks",
    body:"Using np.lib.stride_tricks.sliding_window_view (or as_strided), create a rolling window view of a 1D array with window_size=3 without copying data. Compute the rolling mean. Compare speed to a Python loop approach.",
    hint:"np.lib.stride_tricks.sliding_window_view(arr, window_shape=3) gives a (n-2, 3) view. .mean(axis=1) computes rolling mean.",
    answer:`import numpy as np
import time

arr = np.random.randn(1_000_000)
w = 3

# Method 1: stride_tricks (no copy, very fast)
t0 = time.perf_counter()
windows = np.lib.stride_tricks.sliding_window_view(arr, window_shape=w)
roll_mean_fast = windows.mean(axis=1)
t1 = time.perf_counter()
print(f"stride_tricks: {(t1-t0)*1000:.2f} ms, shape={roll_mean_fast.shape}")

# Method 2: Pandas rolling (for comparison)
import pandas as pd
t0 = time.perf_counter()
roll_mean_pd = pd.Series(arr).rolling(w).mean().dropna().values
t1 = time.perf_counter()
print(f"pandas rolling: {(t1-t0)*1000:.2f} ms")

# Verify match
print(np.allclose(roll_mean_fast, roll_mean_pd))  # True

# Method 3: Pure Python loop (for contrast)
t0 = time.perf_counter()
roll_mean_loop = [arr[i:i+w].mean() for i in range(len(arr)-w+1)]
print(f"Python loop: {(time.perf_counter()-t0)*1000:.2f} ms")
# stride_tricks is typically 100-500x faster than the loop` },

  { id:"N10", track:"numpy", diff:4, title:"One-Hot Encoding from Scratch",
    body:"Given integer class labels y = [0,2,1,3,1,0,2], implement one-hot encoding using ONLY NumPy indexing — no sklearn, no loops. Result should be shape (7,4). Then implement the reverse (argmax). Verify on edge cases: single class, all same class.",
    hint:"np.eye(n_classes)[y] uses fancy indexing into the identity matrix. This is the slickest single-line one-hot encoding.",
    answer:`import numpy as np

y = np.array([0, 2, 1, 3, 1, 0, 2])
n_classes = y.max() + 1   # or specify explicitly

# One-liner: index rows of identity matrix
one_hot = np.eye(n_classes, dtype=int)[y]
print(one_hot)
# [[1,0,0,0],
#  [0,0,1,0],
#  [0,1,0,0],
#  [0,0,0,1],
#  [0,1,0,0],
#  [1,0,0,0],
#  [0,0,1,0]]
print(one_hot.shape)   # (7, 4)

# Reverse: argmax
y_recovered = one_hot.argmax(axis=1)
print(np.array_equal(y, y_recovered))   # True

# Edge cases
y_single = np.array([0,0,0])
print(np.eye(1, dtype=int)[y_single])   # [[1],[1],[1]]

y_empty = np.array([], dtype=int)
print(np.eye(3, dtype=int)[y_empty].shape)   # (0, 3)` },

  // ── PANDAS (2 more → 10) ──────────────────────────────────────────────────
  { id:"D09", track:"pandas", diff:4, title:"Efficient Memory Optimization",
    body:"Load a large-ish CSV (or generate a 500K-row DataFrame with mixed types). Check memory usage with df.memory_usage(deep=True). Downcast numerics, convert low-cardinality strings to 'category'. Report before/after memory in MB. Aim for >50% reduction.",
    hint:"pd.to_numeric(df[col], downcast='integer'). df[col].astype('category'). df.memory_usage(deep=True).sum() / 1024**2 for MB.",
    answer:`import pandas as pd
import numpy as np

np.random.seed(42)
n = 500_000
df = pd.DataFrame({
    'user_id':   np.random.randint(0, 1_000_000, n).astype('int64'),
    'age':       np.random.randint(18, 80, n).astype('int64'),
    'score':     np.random.uniform(0, 100, n).astype('float64'),
    'city':      np.random.choice(['Manila','Cebu','Davao','Quezon'], n),
    'category':  np.random.choice(['A','B','C','D','E'], n),
    'active':    np.random.choice([0, 1], n).astype('int64'),
})

mb_before = df.memory_usage(deep=True).sum() / 1024**2
print(f"Before: {mb_before:.2f} MB")

# Optimize
df['user_id']  = pd.to_numeric(df['user_id'],  downcast='integer')
df['age']      = pd.to_numeric(df['age'],       downcast='integer')
df['score']    = df['score'].astype('float32')
df['city']     = df['city'].astype('category')
df['category'] = df['category'].astype('category')
df['active']   = df['active'].astype('bool')

mb_after = df.memory_usage(deep=True).sum() / 1024**2
print(f"After:  {mb_after:.2f} MB")
print(f"Reduction: {(1-mb_after/mb_before)*100:.1f}%")
print(df.dtypes)
# Typical: Before ~30MB, After ~8MB, Reduction ~73%` },

  { id:"D10", track:"pandas", diff:5, title:"Custom Aggregation with Named Agg",
    body:"Using the Titanic dataset, write a single .groupby().agg() call that computes — for each passenger class — survival rate, mean age, median fare, fare std, count, and the percentage who were female. Name all output columns cleanly. Sort by survival rate descending.",
    hint:"Named agg syntax: .agg(survival_rate=('survived','mean'), mean_age=('age','mean'), ...). Use a lambda for percentage female.",
    answer:`import seaborn as sns
import pandas as pd

df = sns.load_dataset('titanic')

result = (
    df.groupby('pclass')
    .agg(
        survival_rate   = ('survived', 'mean'),
        mean_age        = ('age',      'mean'),
        median_fare     = ('fare',     'median'),
        fare_std        = ('fare',     'std'),
        n_passengers    = ('survived', 'count'),
        pct_female      = ('sex',      lambda x: (x=='female').mean()),
    )
    .round({'survival_rate':3,'mean_age':1,'median_fare':2,'fare_std':2,'pct_female':3})
    .sort_values('survival_rate', ascending=False)
    .reset_index()
)

print(result.to_string(index=False))

#  pclass  survival_rate  mean_age  median_fare  fare_std  n_passengers  pct_female
#       1          0.630      38.2        60.29     79.68           216       0.435
#       2          0.473      29.9        14.25     13.42           184       0.413
#       3          0.242      25.1         8.05      9.87           491       0.304` },

  // ── SQL (2 more → 10) ─────────────────────────────────────────────────────
  { id:"Q09", track:"sql", diff:3, title:"Finding Gaps in Sequential Data",
    body:"Given a table of invoice IDs (which should be sequential), write a query to find all missing IDs in the sequence. Use a CTE or subquery — no application code. Test on the Chinook invoices table.",
    hint:"Generate all integers in the expected range using a recursive CTE or a numbers table, then LEFT JOIN to find gaps.",
    answer:`-- Find missing InvoiceIds in Chinook invoices
-- Expected: 1 through MAX(InvoiceId) should all exist

WITH RECURSIVE nums AS (
    SELECT 1 AS n
    UNION ALL
    SELECT n+1 FROM nums
    WHERE n < (SELECT MAX(InvoiceId) FROM invoices)
)
SELECT n AS missing_id
FROM nums
LEFT JOIN invoices i ON nums.n = i.InvoiceId
WHERE i.InvoiceId IS NULL;

-- Alternative using window functions (no recursion):
WITH ranked AS (
    SELECT InvoiceId,
           LEAD(InvoiceId) OVER (ORDER BY InvoiceId) AS next_id
    FROM invoices
)
SELECT InvoiceId + 1 AS gap_start,
       next_id - 1   AS gap_end
FROM ranked
WHERE next_id - InvoiceId > 1;

-- This is an "islands and gaps" problem — common in time series and
-- sequential ID validation in production data engineering.` },

  { id:"Q10", track:"sql", diff:5, title:"Pivot Table Without PIVOT Keyword",
    body:"Using Chinook, pivot invoice totals by billing country (rows) and quarter (columns) using only CASE WHEN and GROUP BY. Show Q1–Q4 as separate columns. Handle countries with no invoices in a quarter as 0.",
    hint:"SUM(CASE WHEN quarter=1 THEN Total ELSE 0 END) AS Q1. Extract quarter from InvoiceDate using CAST(strftime('%m',InvoiceDate) as int).",
    answer:`-- Pivot: Country × Quarter → Total Revenue
SELECT
    BillingCountry,
    ROUND(SUM(CASE
        WHEN CAST(strftime('%m', InvoiceDate) AS INT) BETWEEN 1 AND 3
        THEN Total ELSE 0 END), 2) AS Q1,
    ROUND(SUM(CASE
        WHEN CAST(strftime('%m', InvoiceDate) AS INT) BETWEEN 4 AND 6
        THEN Total ELSE 0 END), 2) AS Q2,
    ROUND(SUM(CASE
        WHEN CAST(strftime('%m', InvoiceDate) AS INT) BETWEEN 7 AND 9
        THEN Total ELSE 0 END), 2) AS Q3,
    ROUND(SUM(CASE
        WHEN CAST(strftime('%m', InvoiceDate) AS INT) BETWEEN 10 AND 12
        THEN Total ELSE 0 END), 2) AS Q4,
    ROUND(SUM(Total), 2) AS Annual_Total
FROM invoices
GROUP BY BillingCountry
ORDER BY Annual_Total DESC
LIMIT 10;

-- Note: strftime('%m') returns month as '01'-'12' string — CAST to INT for comparison.
-- In PostgreSQL: use EXTRACT(QUARTER FROM InvoiceDate) directly.
-- This pattern works in any SQL engine without a PIVOT keyword.` },

  // ── VISUALIZATION (6 more → 10) ──────────────────────────────────────────
  { id:"V05", track:"viz", diff:4, title:"Animated Time Series with Plotly",
    body:"Build an interactive Plotly figure with 3 subplots sharing an x-axis: daily cases, 7-day rolling average, and cumulative total. Add a range slider on the bottom x-axis. Use simulated COVID-style data. Export as standalone HTML file.",
    hint:"make_subplots(rows=3, shared_xaxes=True). xaxis3_rangeslider_visible=True for the bottom subplot's slider.",
    answer:`import plotly.graph_objects as go
from plotly.subplots import make_subplots
import pandas as pd, numpy as np

np.random.seed(42)
dates = pd.date_range('2020-03-01', periods=365)
daily = np.random.poisson(300, 365) + np.concatenate([
    np.linspace(0, 2000, 120), np.linspace(2000, 500, 120), np.linspace(500, 1200, 125)
]).astype(int)
rolling = pd.Series(daily).rolling(7, min_periods=1).mean()
cumul   = np.cumsum(daily)

fig = make_subplots(
    rows=3, cols=1, shared_xaxes=True,
    subplot_titles=('Daily Cases','7-Day Rolling Average','Cumulative Total'),
    vertical_spacing=0.06
)

fig.add_trace(go.Bar(x=dates, y=daily, name='Daily', marker_color='#0FB8B0', opacity=0.6), row=1, col=1)
fig.add_trace(go.Scatter(x=dates, y=rolling, name='7-Day Avg', line=dict(color='#E8A020',width=2.5)), row=2, col=1)
fig.add_trace(go.Scatter(x=dates, y=cumul, name='Cumulative', fill='tozeroy',
                         line=dict(color='#A07AE8',width=2), fillcolor='rgba(160,122,232,0.12)'), row=3, col=1)

fig.update_layout(
    height=700, title_text='COVID-19 Simulation Dashboard',
    template='plotly_dark', showlegend=True,
    xaxis3=dict(rangeslider=dict(visible=True), type='date')
)
fig.write_html('covid_dashboard.html')
fig.show()` },

  { id:"V06", track:"viz", diff:2, title:"Distribution Comparison with seaborn",
    body:"Generate three groups from different distributions: Normal(50,10), Skewed exponential (scale=20, shift=30), Bimodal (mix of two normals). Plot all three in one figure using: (a) overlapping KDE, (b) violin plot side-by-side, (c) ECDF. Use seaborn throughout.",
    hint:"sns.kdeplot with hue. sns.violinplot with data in long format. sns.ecdfplot. pd.DataFrame with a 'group' column.",
    answer:`import numpy as np
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

np.random.seed(42)
n = 300
data = pd.concat([
    pd.DataFrame({'value': np.random.normal(50,10,n),            'group':'Normal'}),
    pd.DataFrame({'value': np.random.exponential(20,n)+30,        'group':'Right-Skewed'}),
    pd.DataFrame({'value': np.concatenate([
        np.random.normal(35,6,n//2), np.random.normal(65,6,n//2)]),'group':'Bimodal'}),
])

fig, axes = plt.subplots(1, 3, figsize=(15,5))
palette = {'Normal':'#0FB8B0','Right-Skewed':'#E8A020','Bimodal':'#A07AE8'}

# (a) KDE
sns.kdeplot(data=data, x='value', hue='group', fill=True, alpha=0.3,
            palette=palette, ax=axes[0])
axes[0].set_title('(a) Kernel Density Estimate')

# (b) Violin
sns.violinplot(data=data, x='group', y='value', palette=palette,
               inner='quartile', ax=axes[1])
axes[1].set_title('(b) Violin Plot')

# (c) ECDF
sns.ecdfplot(data=data, x='value', hue='group', palette=palette, ax=axes[2])
axes[2].set_title('(c) Empirical CDF')

plt.suptitle('Three Distributions Compared', fontsize=13, fontweight='bold')
plt.tight_layout(); plt.show()` },

  { id:"V07", track:"viz", diff:3, title:"Seaborn FacetGrid — Small Multiples",
    body:"Load the Titanic dataset. Create a FacetGrid showing age distribution (histogram) for each combination of survived (row) and pclass (column). Add a KDE overlay. Add meaningful titles and axis labels. Make sure all subplots share x and y axes.",
    hint:"sns.FacetGrid(df, row='survived', col='pclass', sharex=True, sharey=True). g.map(sns.histplot, 'age', kde=True).",
    answer:`import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset('titanic').dropna(subset=['age'])
df['survived_label'] = df['survived'].map({0:'Did Not Survive', 1:'Survived'})

g = sns.FacetGrid(
    df, row='survived_label', col='pclass',
    sharex=True, sharey=True,
    height=3.2, aspect=1.2,
    margin_titles=True,
    palette=['#E07850','#0FB8B0']
)

g.map(sns.histplot, 'age', bins=20, kde=True,
      color='#0FB8B0', alpha=0.7, edgecolor='white')

g.set_axis_labels('Age', 'Count')
g.set_titles(row_template='{row_name}', col_template='Class {col_name}')
g.figure.suptitle('Age Distribution by Survival Status and Passenger Class',
                   y=1.02, fontsize=12, fontweight='bold')

plt.tight_layout(); plt.show()

# Key insight visible in the grid:
# Children (age < 10) had high survival rates across all classes.
# Class 1 adults had much higher survival than Class 3 adults.` },

  { id:"V08", track:"viz", diff:3, title:"Matplotlib Annotations & Callouts",
    body:"Generate a scatter plot of 50 points (x=study hours, y=exam score). Highlight the top 5 scorers with a different color and annotate them with arrows pointing to their coordinates. Add a horizontal line at the pass threshold (60). Use tight, clean layout.",
    hint:"ax.annotate(label, xy=(x,y), xytext=(x+0.3,y+2), arrowprops=dict(arrowstyle='->'). ax.axhline for threshold.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
hours = np.random.uniform(1, 10, 50)
scores = 40 + 5*hours + np.random.randn(50)*8
scores = np.clip(scores, 0, 100)

# Find top 5
top5_idx = np.argsort(scores)[-5:]

fig, ax = plt.subplots(figsize=(9,6))

# All points
ax.scatter(hours, scores, color='#0FB8B0', alpha=0.6, s=60, zorder=2, label='Students')

# Top 5 highlighted
ax.scatter(hours[top5_idx], scores[top5_idx],
           color='#E8A020', s=120, zorder=3, label='Top 5')

# Annotate top 5
for i in top5_idx:
    ax.annotate(f'{scores[i]:.0f}',
                xy=(hours[i], scores[i]),
                xytext=(hours[i]+0.2, scores[i]+2.5),
                fontsize=8, color='#E8A020',
                arrowprops=dict(arrowstyle='->', color='#E8A020', lw=1.2))

# Pass threshold
ax.axhline(60, linestyle='--', color='#E07850', lw=1.5, label='Pass threshold (60)')
ax.fill_between([0,11], 0, 60, alpha=0.05, color='#E07850')

ax.set_xlabel('Study Hours', fontsize=11)
ax.set_ylabel('Exam Score', fontsize=11)
ax.set_title('Study Hours vs Exam Score', fontsize=13, fontweight='bold')
ax.legend(); ax.set_xlim(0,11); ax.set_ylim(0,105)
plt.tight_layout(); plt.show()` },

  { id:"V09", track:"viz", diff:4, title:"Custom Matplotlib Style Sheet",
    body:"Create a custom matplotlib style: dark background, teal/amber palette, Space Mono-like font, no top/right spines, subtle grid. Apply it to 4 different chart types. Save your style as a .mplstyle file and load it with plt.style.use().",
    hint:"plt.style.use('dark_background') as a base. Override with rcParams dict. plt.rcParams.update({...}). Save to a .mplstyle file with the same key:value pairs.",
    answer:`import matplotlib.pyplot as plt
import matplotlib as mpl
import numpy as np

# Define custom style as rcParams
custom_style = {
    'figure.facecolor':    '#0C1520',
    'axes.facecolor':      '#111D2B',
    'axes.edgecolor':      '#1E3147',
    'axes.labelcolor':     '#E8EFF5',
    'axes.titlecolor':     '#E8EFF5',
    'axes.spines.top':     False,
    'axes.spines.right':   False,
    'axes.grid':           True,
    'grid.color':          '#1E3147',
    'grid.linewidth':      0.5,
    'xtick.color':         '#7A9AB5',
    'ytick.color':         '#7A9AB5',
    'text.color':          '#E8EFF5',
    'lines.color':         '#0FB8B0',
    'patch.facecolor':     '#0FB8B0',
    'axes.prop_cycle':     mpl.cycler(color=[
        '#0FB8B0','#E8A020','#A07AE8','#56C271','#E07850',
        '#4DA8DA','#F0C040','#C878E0'
    ]),
}

# Save as .mplstyle file
with open('charles_dark.mplstyle', 'w') as f:
    for k, v in custom_style.items():
        if isinstance(v, mpl.cycler.Cycler):
            f.write(f"axes.prop_cycle: cycler('color', {[c['color'] for c in v]})\\n")
        else:
            f.write(f"{k}: {v}\\n")

# Apply and demo
plt.rcParams.update(custom_style)
np.random.seed(42)
fig, axes = plt.subplots(2, 2, figsize=(10,7))
axes[0,0].plot(np.cumsum(np.random.randn(100)), lw=2); axes[0,0].set_title('Line Chart')
axes[0,1].hist(np.random.randn(500), bins=25, edgecolor='#0C1520'); axes[0,1].set_title('Histogram')
axes[1,0].scatter(*np.random.randn(2,100), alpha=0.7, s=40); axes[1,0].set_title('Scatter')
axes[1,1].bar(['A','B','C','D'], [23,45,31,56]); axes[1,1].set_title('Bar Chart')
plt.suptitle('Custom Dark Style — Charles Quirong', fontsize=12)
plt.tight_layout(); plt.show()` },

  { id:"V10", track:"viz", diff:5, title:"Publication-Ready Figure",
    body:"Take any analysis from earlier (e.g., the regression from scratch). Create a full publication-quality figure: 2 panels, proper axis labels with units, a table-style legend, statistical annotations (r², p-value shown on chart), consistent typography, and a figure caption. Save at 300 DPI.",
    hint:"ax.text() to place stats. fig.text() for caption. fontdict for typography. Use constrained_layout=True instead of tight_layout for complex figures.",
    answer:`import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

np.random.seed(42)
hours  = np.random.uniform(1, 12, 60)
scores = 35 + 5.2*hours + np.random.randn(60)*9
slope, intercept, r, p, se = stats.linregress(hours, scores)
x_fit  = np.linspace(1, 12, 200)
y_fit  = slope*x_fit + intercept
resid  = scores - (slope*hours + intercept)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5),
                                constrained_layout=True)

# Panel A: scatter + regression
ax1.scatter(hours, scores, alpha=0.65, s=50, color='#0FB8B0',
            label='Observations (n=60)', edgecolors='white', linewidths=0.4)
ax1.plot(x_fit, y_fit, '--', color='#E8A020', lw=2.2, label=f'OLS fit: y={slope:.2f}x+{intercept:.1f}')

ci = 1.96 * se * np.sqrt(1/60 + (x_fit-hours.mean())**2 / np.sum((hours-hours.mean())**2))
ax1.fill_between(x_fit, y_fit-ci, y_fit+ci, alpha=0.15, color='#E8A020', label='95% CI')

stat_text = f'$r^2$ = {r**2:.3f}\n$p$ < {max(p,1e-4):.4f}'
ax1.text(0.05, 0.95, stat_text, transform=ax1.transAxes,
         fontsize=9.5, verticalalignment='top', color='#E8EFF5',
         bbox=dict(boxstyle='round,pad=0.4', facecolor='#162233', edgecolor='#2A4560'))

ax1.set_xlabel('Study Hours', fontsize=11)
ax1.set_ylabel('Exam Score (points)', fontsize=11)
ax1.set_title('(A)  Study Hours vs Exam Score', fontsize=11, fontweight='bold')
ax1.legend(framealpha=0.2, fontsize=8.5)

# Panel B: residuals
ax2.scatter(slope*hours+intercept, resid, alpha=0.65, s=50,
            color='#A07AE8', edgecolors='white', linewidths=0.4)
ax2.axhline(0, color='#E07850', linestyle='--', lw=1.5)
ax2.set_xlabel('Fitted Values (points)', fontsize=11)
ax2.set_ylabel('Residuals (points)', fontsize=11)
ax2.set_title('(B)  Residuals vs Fitted', fontsize=11, fontweight='bold')

fig.suptitle('Simple Linear Regression: Study Time & Exam Performance',
             fontsize=13, fontweight='bold', y=1.01)
fig.text(0.5, -0.03,
         'Figure 1. (A) Scatter plot with OLS regression line and 95% confidence interval. '
         '(B) Residual plot showing random scatter, confirming homoscedasticity.',
         ha='center', fontsize=8.5, color='#7A9AB5', style='italic')

plt.savefig('publication_figure.png', dpi=300, bbox_inches='tight', facecolor='#0C1520')
plt.show()` },

  // ── LINEAR ALGEBRA (3 more → 8) ───────────────────────────────────────────
  { id:"LA06", track:"linalg", diff:5, title:"Gradient Descent via Linear Algebra",
    body:"Reformulate linear regression as L(β)=||Xβ−y||². Derive gradient ∇L=2Xᵀ(Xβ−y) analytically. Implement gradient descent using only matrix operations (no loops over samples). Compare final β to np.linalg.lstsq. Visualize the loss surface for the 2D case.",
    hint:"The gradient is a matrix-vector product: X.T @ (X@beta - y) * 2. For the 2D loss surface: np.meshgrid + evaluate L over a grid.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

np.random.seed(42)
n = 80
X = np.column_stack([np.ones(n), np.random.randn(n)])
true_beta = np.array([2.0, -1.5])
y = X @ true_beta + np.random.randn(n)*0.5

def loss(X, y, b): return np.mean((X@b - y)**2)
def grad(X, y, b): return (2/len(y)) * X.T @ (X@b - y)

# Gradient descent
beta = np.zeros(2); lr = 0.1; losses = []
for _ in range(500):
    losses.append(loss(X, y, beta))
    beta -= lr * grad(X, y, beta)

# Compare to lstsq
beta_lstsq, *_ = np.linalg.lstsq(X, y, rcond=None)
print(f"GD:    {beta.round(4)}")
print(f"lstsq: {beta_lstsq.round(4)}")
print(f"Max diff: {np.abs(beta-beta_lstsq).max():.6f}")

# Visualize 2D loss surface
b0s = np.linspace(1, 3, 60); b1s = np.linspace(-2.5, -0.5, 60)
B0, B1 = np.meshgrid(b0s, b1s)
Z = np.array([[loss(X,y,np.array([b0,b1])) for b0 in b0s] for b1 in b1s])

fig, (ax1, ax2) = plt.subplots(1,2,figsize=(12,4))
ax1.plot(losses, color='#0FB8B0', lw=2); ax1.set_title('Loss Curve'); ax1.set_xlabel('Epoch')
cs = ax2.contourf(B0, B1, Z, levels=30, cmap='RdBu_r')
ax2.plot(*beta_lstsq, 'o', color='#E8A020', ms=8, label='Optimum')
plt.colorbar(cs, ax=ax2); ax2.set_title('Loss Surface (contour)')
ax2.set_xlabel('β₀'); ax2.set_ylabel('β₁'); ax2.legend()
plt.tight_layout(); plt.show()` },

  { id:"LA07", track:"linalg", diff:3, title:"Gram-Schmidt Orthogonalization",
    body:"Given vectors v1=[1,1,0], v2=[1,0,1], v3=[0,1,1], apply Gram-Schmidt to produce an orthonormal basis. Verify: (a) all pairs are orthogonal (dot product ≈ 0), (b) all vectors have unit length. Implement from scratch, then compare to np.linalg.qr.",
    hint:"e1=v1/||v1||. e2=(v2−(v2·e1)e1)/||...||. e3=(v3−(v3·e1)e1−(v3·e2)e2)/||...||.",
    answer:`import numpy as np

vs = [np.array([1,1,0], float), np.array([1,0,1], float), np.array([0,1,1], float)]

# Gram-Schmidt
def gram_schmidt(vectors):
    basis = []
    for v in vectors:
        w = v.copy()
        for e in basis:
            w -= np.dot(v, e) * e    # subtract projection
        norm = np.linalg.norm(w)
        if norm > 1e-10:
            basis.append(w / norm)   # normalize
    return np.array(basis)

Q = gram_schmidt(vs)
print("Orthonormal basis:")
print(Q.round(4))

# Verify orthogonality (off-diagonal should be ~0)
print("Q @ Q.T (should be identity):")
print((Q @ Q.T).round(10))

# Compare to QR decomposition
Q_qr, R = np.linalg.qr(np.column_stack(vs))
print("Match with QR:", np.allclose(np.abs(Q.T), np.abs(Q_qr), atol=1e-8))
# Signs may differ — compare absolute values

# Geometric intuition:
# Gram-Schmidt builds an orthonormal frame, column-by-column,
# removing each new vector's component along the already-found directions.` },

  { id:"LA08", track:"linalg", diff:4, title:"Matrix Rank & Column Space",
    body:"Create a 4×4 matrix A where columns 3 and 4 are linear combinations of columns 1 and 2 (rank 2). Verify with np.linalg.matrix_rank. Find a basis for the column space. Show that Ax=b has no unique solution. Find the least-squares solution.",
    hint:"np.linalg.matrix_rank(A). Column space basis: columns corresponding to pivot positions in row echelon form. lstsq gives least-squares when system is underdetermined.",
    answer:`import numpy as np

# Build rank-2 matrix: cols 3,4 are combos of cols 1,2
c1 = np.array([1, 2, 3, 4], float)
c2 = np.array([2, 1, 0, -1], float)
c3 = 2*c1 + c2
c4 = c1 - 3*c2
A = np.column_stack([c1, c2, c3, c4])
print("Matrix A:\n", A)
print(f"Rank of A: {np.linalg.matrix_rank(A)}")   # 2

# Null space dimension = n - rank = 4 - 2 = 2
# (two linearly dependent columns)

# Column space basis: first two columns (c1 and c2 are independent)
print("Column space basis (first 2 cols):")
print(np.column_stack([c1, c2]).round(4))

# Least squares solution for Ax=b
b = np.array([5, 4, 3, 2], float)
x_lstsq, residuals, rank, sv = np.linalg.lstsq(A, b, rcond=None)
print(f"lstsq solution: {x_lstsq.round(4)}")
print(f"Residuals: {residuals}")
print(f"Effective rank: {rank}")

# Verify — multiple solutions exist (minimum-norm shown)
print("A @ x_lstsq ≈ b?", np.allclose(A @ x_lstsq, b, atol=1e-6))` },

  // ── CALCULUS (3 more → 8) ─────────────────────────────────────────────────
  { id:"C06", track:"calculus", diff:2, title:"Partial Derivatives by Hand",
    body:"Given f(x,y) = 3x²y − xy³ + 2y², compute ∂f/∂x, ∂f/∂y, ∂²f/∂x², ∂²f/∂y², and the mixed partial ∂²f/∂x∂y. Evaluate all at the point (1, 2). Verify numerically using finite differences in NumPy.",
    hint:"Treat the other variable as a constant when differentiating. ∂/∂x[3x²y] = 6xy. ∂/∂y[3x²y] = 3x².",
    answer:`Compute analytically:
f(x,y) = 3x²y − xy³ + 2y²

∂f/∂x  = 6xy − y³
∂f/∂y  = 3x² − 3xy² + 4y
∂²f/∂x²  = 6y
∂²f/∂y²  = −6xy + 4
∂²f/∂x∂y = 6x − 3y²   (= ∂²f/∂y∂x — Clairaut's theorem)

At (1, 2):
∂f/∂x  = 6(1)(2) − 8 = 12 − 8 = 4
∂f/∂y  = 3(1) − 3(1)(4) + 8 = 3 − 12 + 8 = −1
∂²f/∂x²  = 6(2) = 12
∂²f/∂y²  = −6(1)(2)+4 = −8
∂²f/∂x∂y = 6(1) − 3(4) = 6 − 12 = −6

Numerical verification (Python):
import numpy as np
f = lambda x,y: 3*x**2*y - x*y**3 + 2*y**2
x0, y0, h = 1.0, 2.0, 1e-5
dfdx  = (f(x0+h,y0)-f(x0-h,y0)) / (2*h)   # ≈ 4.0
dfdy  = (f(x0,y0+h)-f(x0,y0-h)) / (2*h)   # ≈ -1.0
d2fdxdy = (f(x0+h,y0+h)-f(x0+h,y0-h)-f(x0-h,y0+h)+f(x0-h,y0-h))/(4*h**2)  # ≈ -6.0
print(dfdx, dfdy, d2fdxdy)` },

  { id:"C07", track:"calculus", diff:3, title:"Implement Adam Optimizer",
    body:"Implement the Adam optimizer from scratch in NumPy. Formula: m=β₁m+(1-β₁)g, v=β₂v+(1-β₂)g², m̂=m/(1-β₁ᵗ), v̂=v/(1-β₂ᵗ), θ=θ−α×m̂/(√v̂+ε). Use it to minimize the Rosenbrock function f(x,y)=(1−x)²+100(y−x²)². Compare convergence to vanilla SGD.",
    hint:"Rosenbrock minimum is at (1,1). Adam typically converges faster and more stably than SGD on curved loss surfaces. Track x,y and f at each step.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

def rosenbrock(x, y): return (1-x)**2 + 100*(y-x**2)**2
def grad_rosen(x, y): return np.array([
    -2*(1-x) - 400*x*(y-x**2),
     200*(y-x**2)
])

def adam(lr=0.01, beta1=0.9, beta2=0.999, eps=1e-8, n_steps=2000):
    theta = np.array([-1.0, 1.0])
    m, v = np.zeros(2), np.zeros(2)
    history = []
    for t in range(1, n_steps+1):
        g = grad_rosen(*theta)
        m = beta1*m + (1-beta1)*g
        v = beta2*v + (1-beta2)*g**2
        m_hat = m / (1-beta1**t)
        v_hat = v / (1-beta2**t)
        theta -= lr * m_hat / (np.sqrt(v_hat) + eps)
        history.append(rosenbrock(*theta))
    return theta, history

def sgd(lr=0.001, n_steps=2000):
    theta = np.array([-1.0, 1.0])
    history = []
    for _ in range(n_steps):
        theta -= lr * grad_rosen(*theta)
        history.append(rosenbrock(*theta))
    return theta, history

theta_adam, loss_adam = adam()
theta_sgd,  loss_sgd  = sgd()
print(f"Adam final: ({theta_adam[0]:.4f}, {theta_adam[1]:.4f}), loss={loss_adam[-1]:.6f}")
print(f"SGD  final: ({theta_sgd[0]:.4f},  {theta_sgd[1]:.4f}),  loss={loss_sgd[-1]:.6f}")

plt.semilogy(loss_adam, label='Adam', color='#0FB8B0', lw=2)
plt.semilogy(loss_sgd,  label='SGD',  color='#E8A020', lw=2)
plt.xlabel('Step'); plt.ylabel('Loss (log scale)')
plt.title('Adam vs SGD on Rosenbrock Function'); plt.legend(); plt.show()` },

  { id:"C08", track:"calculus", diff:4, title:"Newton's Method for Optimization",
    body:"Implement Newton's method to minimize f(x)=x⁴−4x²+x using the second derivative. Compare convergence speed to gradient descent. Then apply Newton's method to solve logistic regression (Newton-Raphson for MLE). Show that Newton converges quadratically.",
    hint:"Newton step: x ← x − f'(x)/f''(x). For logistic: gradient=Xᵀ(ŷ−y), Hessian=XᵀWX where W=diag(ŷ(1−ŷ)). Step: β ← β − H⁻¹g.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

# 1D Newton vs GD on f(x) = x^4 - 4x^2 + x
f    = lambda x: x**4 - 4*x**2 + x
df   = lambda x: 4*x**3 - 8*x + 1
ddf  = lambda x: 12*x**2 - 8

# Newton's method
x_n, hist_n = 2.0, []
for _ in range(20):
    hist_n.append(abs(df(x_n)))
    x_n -= df(x_n)/ddf(x_n)

# Gradient descent
x_g, hist_g = 2.0, []
for _ in range(200):
    hist_g.append(abs(df(x_g)))
    x_g -= 0.01 * df(x_g)

fig, ax = plt.subplots(figsize=(8,4))
ax.semilogy(hist_n, 'o-', color='#0FB8B0', label='Newton (20 steps)')
ax.semilogy(hist_g[:20], 's-', color='#E8A020', label='GD first 20 steps')
ax.set_xlabel('Iteration'); ax.set_ylabel('|f′(x)| (log scale)')
ax.set_title("Newton's Method vs Gradient Descent"); ax.legend(); plt.tight_layout(); plt.show()

print(f"Newton converges in ~5 steps to |f'|<1e-12")
print(f"GD needs ~2000 steps for similar precision")

# Newton-Raphson for logistic regression
from sklearn.datasets import load_breast_cancer
from sklearn.preprocessing import StandardScaler

X_raw, y = load_breast_cancer(return_X_y=True)
X = np.column_stack([np.ones(len(y)), StandardScaler().fit_transform(X_raw)])
beta = np.zeros(X.shape[1])
for _ in range(10):
    yhat = 1/(1+np.exp(-X@beta))
    g = X.T @ (yhat - y)
    W = np.diag(yhat*(1-yhat))
    H = X.T @ W @ X
    beta -= np.linalg.solve(H, g)
acc = ((1/(1+np.exp(-X@beta))>0.5)==y).mean()
print(f"Logistic (Newton-Raphson) accuracy: {acc:.4f}")` },

  // ── MACHINE LEARNING (4 more → 12) ───────────────────────────────────────
  { id:"ML09", track:"ml", diff:4, title:"SHAP Values & Model Explanation",
    body:"Train XGBoost on Titanic. Use SHAP to: (1) plot a beeswarm summary, (2) force plot for the most and least likely survivor, (3) dependence plot for 'fare'. Write 3 sentences interpreting each plot in plain English.",
    hint:"shap.Explainer(model). shap_values = explainer(X_test). shap.summary_plot, shap.plots.force, shap.dependence_plot.",
    answer:`import shap, xgboost as xgb
import seaborn as sns, pandas as pd

df = sns.load_dataset('titanic').dropna(subset=['age'])
features = ['pclass','age','sibsp','parch','fare']
X = df[features]; y = df['survived']

model = xgb.XGBClassifier(n_estimators=100, random_state=42, eval_metric='logloss')
model.fit(X, y)

explainer = shap.Explainer(model, X)
shap_values = explainer(X)

# (1) Summary / beeswarm plot
shap.summary_plot(shap_values, X, plot_type='dot', show=False)
# Interpretation: 'pclass' and 'fare' are top features. High fare → positive
# SHAP value (increases survival probability). Low pclass → also positive.

# (2) Force plots for extremes
pred_probs = model.predict_proba(X)[:,1]
best_idx = pred_probs.argmax()
worst_idx = pred_probs.argmin()
shap.plots.force(shap_values[best_idx], show=False)
shap.plots.force(shap_values[worst_idx], show=False)
# Interpretation: the most likely survivor has high fare, female sex, class 1.
# The least likely survivor has low fare, male, class 3.

# (3) Dependence plot: fare vs SHAP
shap.dependence_plot('fare', shap_values.values, X, show=False)
# Interpretation: SHAP value of fare increases steeply for fares up to ~$50,
# then plateaus — suggesting a threshold effect rather than linear benefit.

print(f"Best survivor P={pred_probs[best_idx]:.3f}  features: {X.iloc[best_idx].to_dict()}")
print(f"Worst survivor P={pred_probs[worst_idx]:.3f} features: {X.iloc[worst_idx].to_dict()}")` },

  { id:"ML10", track:"ml", diff:5, title:"Build a Simple Transformer Block",
    body:"Implement one Transformer encoder block in PyTorch: multi-head self-attention (4 heads, d_model=64), LayerNorm, feed-forward sublayer (64→256→64), residual connections. Verify output shape (batch=8, seq=10, d=64). Count parameters.",
    hint:"Q=K=V=linear projections of input. Scaled dot-product attention: softmax(QKᵀ/√d_k)V. Split d_model across heads. nn.LayerNorm after each sublayer.",
    answer:`import torch, torch.nn as nn, torch.nn.functional as F

class MultiHeadAttention(nn.Module):
    def __init__(self, d_model=64, n_heads=4):
        super().__init__()
        assert d_model % n_heads == 0
        self.d_k = d_model // n_heads
        self.n_heads = n_heads
        self.W_q = nn.Linear(d_model, d_model)
        self.W_k = nn.Linear(d_model, d_model)
        self.W_v = nn.Linear(d_model, d_model)
        self.W_o = nn.Linear(d_model, d_model)

    def forward(self, x):
        B, T, D = x.shape
        def split_heads(t):
            return t.view(B, T, self.n_heads, self.d_k).transpose(1,2)
        Q = split_heads(self.W_q(x))   # (B,H,T,d_k)
        K = split_heads(self.W_k(x))
        V = split_heads(self.W_v(x))
        scores = (Q @ K.transpose(-2,-1)) / (self.d_k ** 0.5)
        attn   = F.softmax(scores, dim=-1)
        out    = (attn @ V).transpose(1,2).contiguous().view(B,T,D)
        return self.W_o(out)

class TransformerBlock(nn.Module):
    def __init__(self, d_model=64, n_heads=4, d_ff=256, dropout=0.1):
        super().__init__()
        self.attn  = MultiHeadAttention(d_model, n_heads)
        self.ff    = nn.Sequential(
            nn.Linear(d_model, d_ff), nn.GELU(),
            nn.Dropout(dropout),
            nn.Linear(d_ff, d_model)
        )
        self.norm1 = nn.LayerNorm(d_model)
        self.norm2 = nn.LayerNorm(d_model)
        self.drop  = nn.Dropout(dropout)

    def forward(self, x):
        x = self.norm1(x + self.drop(self.attn(x)))   # residual + norm
        x = self.norm2(x + self.drop(self.ff(x)))
        return x

block = TransformerBlock(d_model=64, n_heads=4, d_ff=256)
x = torch.randn(8, 10, 64)       # (batch, seq_len, d_model)
out = block(x)
print(f"Output shape: {out.shape}")   # (8, 10, 64)

params = sum(p.numel() for p in block.parameters())
print(f"Parameters: {params:,}")      # ~66,368` },

  { id:"ML11", track:"ml", diff:3, title:"K-Means from Scratch",
    body:"Implement k-means clustering: random initialization, assign points to nearest centroid, update centroids, repeat until convergence. Apply to Iris (3 clusters). Compare cluster assignments to true labels using Adjusted Rand Index. Visualize with PCA projection.",
    hint:"Nearest centroid: np.argmin(distances, axis=1). Update: centroids[k] = X[labels==k].mean(axis=0). Convergence: centroids don't change.",
    answer:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.metrics import adjusted_rand_score
from sklearn.decomposition import PCA
import matplotlib.pyplot as plt

def kmeans(X, k=3, max_iter=300, seed=42):
    rng = np.random.default_rng(seed)
    centroids = X[rng.choice(len(X), k, replace=False)]
    for _ in range(max_iter):
        # Assign
        dists   = np.linalg.norm(X[:,None,:] - centroids[None,:,:], axis=2)
        labels  = dists.argmin(axis=1)
        # Update
        new_c = np.array([X[labels==j].mean(axis=0) for j in range(k)])
        if np.allclose(centroids, new_c): break
        centroids = new_c
    return labels, centroids

X, y = load_iris(return_X_y=True)
labels, centroids = kmeans(X, k=3)

ari = adjusted_rand_score(y, labels)
print(f"Adjusted Rand Index: {ari:.4f}")   # typically ~0.73

# Visualize with PCA
X2 = PCA(n_components=2).fit_transform(X)
colors = ['#0FB8B0','#E8A020','#A07AE8']
fig, (ax1,ax2) = plt.subplots(1,2,figsize=(11,4))
for lab in [0,1,2]:
    mask = labels == lab
    ax1.scatter(X2[mask,0], X2[mask,1], c=colors[lab], s=40, alpha=0.7, label=f'Cluster {lab}')
ax1.set_title('K-Means Clusters (PCA projection)')
for cls in [0,1,2]:
    mask = y == cls
    ax2.scatter(X2[mask,0], X2[mask,1], c=colors[cls], s=40, alpha=0.7, label=f'Class {cls}')
ax2.set_title('True Labels (PCA projection)')
for ax in (ax1,ax2): ax.legend(fontsize=8)
plt.tight_layout(); plt.show()` },

  { id:"ML12", track:"ml", diff:5, title:"Variational Autoencoder (VAE)",
    body:"Build a simple VAE in PyTorch on MNIST: encoder outputs μ and log σ², reparameterization trick for sampling z, decoder reconstructs image. Loss = reconstruction (BCE) + KL divergence. Train 10 epochs. Generate new samples by decoding random z. Visualize reconstructions.",
    hint:"Reparameterization: z = μ + ε*σ where ε~N(0,1). KL = −0.5 × Σ(1+log σ²−μ²−σ²). This is what makes VAEs trainable end-to-end.",
    answer:`import torch, torch.nn as nn, torch.nn.functional as F
from torch.utils.data import DataLoader
from torchvision import datasets, transforms
import matplotlib.pyplot as plt

class VAE(nn.Module):
    def __init__(self, latent=16):
        super().__init__()
        self.enc = nn.Sequential(nn.Linear(784,400), nn.ReLU())
        self.mu_layer  = nn.Linear(400, latent)
        self.var_layer = nn.Linear(400, latent)
        self.dec = nn.Sequential(
            nn.Linear(latent,400), nn.ReLU(),
            nn.Linear(400,784), nn.Sigmoid()
        )
    def encode(self, x):
        h = self.enc(x.view(-1,784))
        return self.mu_layer(h), self.var_layer(h)
    def reparameterize(self, mu, logvar):
        std = torch.exp(0.5*logvar)
        return mu + torch.randn_like(std)*std
    def forward(self, x):
        mu, logvar = self.encode(x)
        z = self.reparameterize(mu, logvar)
        return self.dec(z), mu, logvar

def vae_loss(recon, x, mu, logvar):
    bce = F.binary_cross_entropy(recon, x.view(-1,784), reduction='sum')
    kl  = -0.5 * torch.sum(1 + logvar - mu**2 - logvar.exp())
    return bce + kl

train_dl = DataLoader(
    datasets.MNIST('.', True, download=True, transform=transforms.ToTensor()),
    batch_size=128, shuffle=True)

model = VAE(latent=16)
opt   = torch.optim.Adam(model.parameters(), lr=1e-3)

for epoch in range(10):
    total = 0
    for x, _ in train_dl:
        opt.zero_grad()
        recon, mu, logvar = model(x)
        loss = vae_loss(recon, x, mu, logvar)
        loss.backward(); opt.step()
        total += loss.item()
    print(f"Epoch {epoch+1}: avg loss={total/len(train_dl.dataset):.2f}")

# Generate new samples
with torch.no_grad():
    z = torch.randn(16, 16)
    samples = model.dec(z).view(16,28,28)

fig, axes = plt.subplots(2,8,figsize=(14,4))
for i,ax in enumerate(axes.flat):
    ax.imshow(samples[i].numpy(), cmap='gray'); ax.axis('off')
plt.suptitle('VAE Generated MNIST Digits'); plt.tight_layout(); plt.show()` },
];

// Merge into main PROBLEMS array
const ALL_PROBLEMS = [...PROBLEMS, ...EXTRA_PROBLEMS];

// ── 6 MORE TO REACH EXACTLY 120 ───────────────────────────────────────────────

EXTRA_PROBLEMS.push(

  { id:"V11", track:"viz", diff:5, title:"Sankey / Flow Diagram with Plotly",
    body:"Build a Sankey diagram showing the Titanic survival flow: total passengers → split by class (1st/2nd/3rd) → split by gender → survived/died. Use Plotly's go.Sankey. Size each link by passenger count. Color survived flows green and died flows red.",
    hint:"go.Sankey requires node labels list and link dict with source, target, value arrays. Node indices must be consistent.",
    answer:`import plotly.graph_objects as go
import seaborn as sns, pandas as pd

df = sns.load_dataset('titanic')

# Build flow counts
flows = df.groupby(['pclass','sex','survived']).size().reset_index(name='count')

# Node labels (indices matter)
nodes = ['All Passengers',
         'Class 1','Class 2','Class 3',
         'C1-Female','C1-Male','C2-Female','C2-Male','C3-Female','C3-Male',
         'Survived','Died']

# Node index map
ni = {n:i for i,n in enumerate(nodes)}

sources, targets, values, colors = [], [], [], []

# Level 1: All → Class
for cls, label in [(1,'Class 1'),(2,'Class 2'),(3,'Class 3')]:
    n = df[df.pclass==cls].shape[0]
    sources.append(ni['All Passengers']); targets.append(ni[label]); values.append(n)
    colors.append('rgba(15,184,176,0.4)')

# Level 2: Class → Class+Gender
for cls, clabel in [(1,'Class 1'),(2,'Class 2'),(3,'Class 3')]:
    for sex, slabel in [('female','Female'),('male','Male')]:
        n = df[(df.pclass==cls)&(df.sex==sex)].shape[0]
        node = f'C{cls}-{slabel}'
        sources.append(ni[clabel]); targets.append(ni[node]); values.append(n)
        colors.append('rgba(15,184,176,0.3)')

# Level 3: Class+Gender → Survived/Died
for cls in [1,2,3]:
    for sex, slabel in [('female','Female'),('male','Male')]:
        node = f'C{cls}-{slabel}'
        for surv, outcome in [(1,'Survived'),(0,'Died')]:
            n = df[(df.pclass==cls)&(df.sex==sex)&(df.survived==surv)].shape[0]
            if n > 0:
                sources.append(ni[node]); targets.append(ni[outcome]); values.append(n)
                colors.append('rgba(86,194,113,0.5)' if surv else 'rgba(224,120,80,0.5)')

fig = go.Figure(go.Sankey(
    node=dict(label=nodes, pad=15, thickness=20,
              color=['#1B7F79']*10+['#56C271','#E07850']),
    link=dict(source=sources, target=targets, value=values, color=colors)
))
fig.update_layout(title='Titanic Passenger Flow', height=520, template='plotly_dark')
fig.write_html('titanic_sankey.html')
fig.show()` },

  { id:"N11", track:"numpy", diff:4, title:"Implement Softmax & Cross-Entropy Loss",
    body:"Implement softmax and categorical cross-entropy loss from scratch using NumPy. Handle numerical stability with the log-sum-exp trick. Compute both the loss and its gradient dL/dz = ŷ − y_onehot (the beautiful simplification). Verify gradient with finite differences.",
    hint:"Stable softmax: subtract max before exponentiating. Cross-entropy: −Σ yᵢ log(ŷᵢ). Gradient: softmax output minus one-hot target.",
    answer:`import numpy as np

def softmax(z):
    """Numerically stable softmax."""
    z = z - z.max(axis=-1, keepdims=True)   # subtract max per row
    e = np.exp(z)
    return e / e.sum(axis=-1, keepdims=True)

def cross_entropy(y_true_oh, y_pred_prob, eps=1e-9):
    """Categorical cross-entropy. y_true_oh: one-hot."""
    return -np.mean(np.sum(y_true_oh * np.log(y_pred_prob + eps), axis=1))

# Gradient of cross-entropy w.r.t. pre-softmax logits z:
# dL/dz = (1/n)(ŷ − y_onehot)   ← beautiful closed form
def softmax_ce_gradient(z, y_true_oh):
    yhat = softmax(z)
    return (yhat - y_true_oh) / len(z)

# Test
np.random.seed(42)
batch = 4; classes = 3
z = np.random.randn(batch, classes)
y_true = np.array([0,2,1,0])
y_oh   = np.eye(classes)[y_true]

yhat = softmax(z)
loss = cross_entropy(y_oh, yhat)
grad = softmax_ce_gradient(z, y_oh)

print(f"Softmax output (sums to 1):\n{yhat.round(4)}")
print(f"Loss: {loss:.4f}")
print(f"Gradient shape: {grad.shape}")

# Finite difference verification
eps = 1e-5; grad_num = np.zeros_like(z)
for i in range(batch):
    for j in range(classes):
        z_plus = z.copy(); z_plus[i,j] += eps
        z_minus = z.copy(); z_minus[i,j] -= eps
        grad_num[i,j] = (cross_entropy(y_oh,softmax(z_plus)) - cross_entropy(y_oh,softmax(z_minus)))/(2*eps)

print(f"Max gradient error: {np.abs(grad - grad_num).max():.2e}")   # should be ~1e-7` },

  { id:"O11", track:"python", diff:5, title:"Implement a Mini Pipeline Framework",
    body:"Build a Pipeline class that chains callables together: Pipeline([step1, step2, step3]).fit(X,y).transform(X). Each step must expose .fit() and .transform(). Add .fit_transform() shortcut. Support step names as strings or (name, obj) tuples. Make it work with sklearn estimators too.",
    hint:"Store steps as (name, transformer) tuples. fit() calls each step's fit_transform() except the last. transform() calls each step's transform(). Use functools.reduce or a for loop.",
    answer:`import numpy as np
from sklearn.base import BaseEstimator, TransformerMixin

class Pipeline(BaseEstimator, TransformerMixin):
    def __init__(self, steps):
        # Accept list of objects or (name, obj) tuples
        self.steps = [
            (f"step_{i}", s) if not isinstance(s, tuple) else s
            for i, s in enumerate(steps)
        ]

    def _final_estimator(self):
        return self.steps[-1][1]

    def fit(self, X, y=None):
        Xt = X
        for name, step in self.steps[:-1]:
            if hasattr(step, 'fit_transform'):
                Xt = step.fit_transform(Xt, y)
            else:
                step.fit(Xt, y)
                Xt = step.transform(Xt)
        self._final_estimator().fit(Xt, y)
        return self

    def transform(self, X):
        Xt = X
        for name, step in self.steps:
            Xt = step.transform(Xt)
        return Xt

    def fit_transform(self, X, y=None):
        return self.fit(X, y).transform(X)

    def predict(self, X):
        Xt = X
        for name, step in self.steps[:-1]:
            Xt = step.transform(Xt)
        return self._final_estimator().predict(Xt)

    def __repr__(self):
        steps_str = ', '.join(f"{n}: {type(s).__name__}" for n,s in self.steps)
        return f"Pipeline([{steps_str}])"

# Test with sklearn components
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import load_iris

X, y = load_iris(return_X_y=True)
pipe = Pipeline([
    ('impute', SimpleImputer()),
    ('scale',  StandardScaler()),
    ('clf',    LogisticRegression(max_iter=200))
])
pipe.fit(X, y)
preds = pipe.predict(X)
acc = (preds == y).mean()
print(pipe)
print(f"Accuracy: {acc:.4f}")   # ~0.97` },

  { id:"D11", track:"pandas", diff:3, title:"Window Functions with Pandas",
    body:"Create a sales DataFrame (date, product, region, revenue). Compute for each row: (1) running total revenue per product, (2) revenue rank within each region per month, (3) % of monthly total each product contributes, (4) lag-1 and lag-2 revenue per product. All using groupby + transform/apply.",
    hint:"Running total: groupby('product')['revenue'].transform(lambda x: x.cumsum()). Rank: groupby(['region','month'])['revenue'].rank(ascending=False). Lag: groupby('product')['revenue'].shift(1).",
    answer:`import pandas as pd
import numpy as np

np.random.seed(42)
dates = pd.date_range('2023-01-01', periods=120, freq='W')
df = pd.DataFrame({
    'date':    np.tile(dates, 1)[:120],
    'product': np.random.choice(['Alpha','Beta','Gamma'], 120),
    'region':  np.random.choice(['North','South','East'], 120),
    'revenue': np.random.uniform(1000, 9000, 120).round(2)
})
df['month'] = df['date'].dt.to_period('M')
df = df.sort_values(['product','date']).reset_index(drop=True)

# (1) Running total per product
df['running_total'] = df.groupby('product')['revenue'].cumsum()

# (2) Revenue rank within region×month
df['region_month_rank'] = df.groupby(['region','month'])['revenue'] \
                            .rank(ascending=False, method='min')

# (3) % of monthly total
monthly_tot = df.groupby('month')['revenue'].transform('sum')
df['pct_of_month'] = (df['revenue'] / monthly_tot * 100).round(2)

# (4) Lag 1 and 2 per product
df['lag_1'] = df.groupby('product')['revenue'].shift(1)
df['lag_2'] = df.groupby('product')['revenue'].shift(2)

print(df[['date','product','revenue','running_total',
          'region_month_rank','pct_of_month','lag_1','lag_2']].head(12).to_string())` },

  { id:"S13", track:"stats", diff:2, title:"Z-Score Standardization & Interpretation",
    body:"Dataset of exam scores: [45, 60, 72, 75, 78, 80, 82, 88, 91, 99]. Compute z-scores manually. Which students are more than 1.5 standard deviations above the mean? Which are below the mean? Plot the original and z-scored distributions side by side.",
    hint:"z = (x − μ) / σ. A z-score tells you how many standard deviations a point is from the mean. The z-scored distribution always has mean=0 and std=1.",
    answer:`import numpy as np
import matplotlib.pyplot as plt

scores = np.array([45, 60, 72, 75, 78, 80, 82, 88, 91, 99])
mu, sigma = scores.mean(), scores.std(ddof=0)
print(f"Mean: {mu:.2f}, Std: {sigma:.2f}")   # 77.0, 14.56

z = (scores - mu) / sigma
print("\nScore → Z-score:")
for s, zi in zip(scores, z):
    print(f"  {s:3d}  →  {zi:+.3f}")

above_1_5 = scores[z > 1.5]
below_mean = scores[z < 0]
print(f"\nMore than 1.5 std above mean: {above_1_5}")    # [99]
print(f"Below mean: {below_mean}")                        # [45, 60, 72, 75]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.bar(range(len(scores)), scores, color='#0FB8B0', edgecolor='white')
ax1.axhline(mu, color='#E8A020', linestyle='--', label=f'Mean={mu:.0f}')
ax1.set_title('Original Scores'); ax1.set_xlabel('Student'); ax1.legend()

ax2.bar(range(len(z)), z, color=['#E07850' if zi < 0 else '#0FB8B0' for zi in z],
        edgecolor='white')
ax2.axhline(0, color='#E8A020', linestyle='--', label='Mean=0')
ax2.axhline(1.5, color='#A07AE8', linestyle=':', label='z=1.5')
ax2.axhline(-1.5, color='#A07AE8', linestyle=':')
ax2.set_title('Z-Scores'); ax2.set_xlabel('Student'); ax2.legend()
plt.tight_layout(); plt.show()` },

  { id:"P13", track:"prob", diff:5, title:"Markov Chain — Weather Model",
    body:"Build a weather Markov chain with states {Sunny, Cloudy, Rainy} and transition matrix: from Sunny: [0.7,0.2,0.1], from Cloudy: [0.3,0.4,0.3], from Rainy: [0.2,0.3,0.5]. Simulate 365 days. Find the stationary distribution analytically and by simulation. Compute the expected number of consecutive rainy days.",
    hint:"Stationary distribution π satisfies πP=π and Σπᵢ=1. Solve (P.T−I)π=0 as a linear system. Simulate by drawing from each row distribution at each step.",
    answer:`import numpy as np

P = np.array([
    [0.7, 0.2, 0.1],   # from Sunny
    [0.3, 0.4, 0.3],   # from Cloudy
    [0.2, 0.3, 0.5],   # from Rainy
])
states = ['Sunny','Cloudy','Rainy']

# ── Analytical stationary distribution ─────────────────────────────────────
# Solve πP = π  →  π(P - I) = 0  →  (Pᵀ - I)π = 0
A = P.T - np.eye(3)
A[-1] = 1                # replace last equation with normalization Σπᵢ=1
b = np.zeros(3); b[-1] = 1
pi = np.linalg.solve(A, b)
print("Stationary distribution (analytical):")
for s, p in zip(states, pi): print(f"  {s}: {p:.4f}")
# Sunny≈0.4286, Cloudy≈0.2857, Rainy≈0.2857

# ── Simulation ─────────────────────────────────────────────────────────────
np.random.seed(42)
n_days = 100_000
state  = 0   # start Sunny
counts = np.zeros(3, dtype=int)
for _ in range(n_days):
    state = np.random.choice(3, p=P[state])
    counts[state] += 1
print("\nStationary distribution (simulated):")
for s, c in zip(states, counts): print(f"  {s}: {c/n_days:.4f}")

# ── Expected consecutive rainy days ────────────────────────────────────────
# P(stay rainy) = P[2,2] = 0.5
# Geometric distribution: E[consecutive] = 1/(1-P[2,2]) = 2
# Then subtract the first day to get extra consecutive: mean streak = 1/(1-0.5) = 2 days
p_stay_rainy = P[2, 2]
expected_streak = 1 / (1 - p_stay_rainy)
print(f"\nExpected rainy streak length: {expected_streak:.2f} days")  # 2.0

# Simulate streak distribution
np.random.seed(0); state=0; streaks=[]; cur=0
for _ in range(200_000):
    state = np.random.choice(3, p=P[state])
    if state==2: cur+=1
    elif cur>0:  streaks.append(cur); cur=0
print(f"Simulated mean streak: {np.mean(streaks):.3f}")` }

);


// ─────────────────────────────────────────────────────────────────────────────
// APP LOGIC
// ─────────────────────────────────────────────────────────────────────────────
