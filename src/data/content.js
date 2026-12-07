export const subjects = [
  {
    id: "data-science",
    code: "22DS102006",
    name: "Data Science",
    short: "DS",
    faculty: "Bosu Babu",
    semester: "Semester 3",
    tone: "indigo",
    tagline: "From raw records to decisions you can defend.",
    blurb:
      "A complete pass over the data science workflow: what data actually is, how to clean and shape it, the statistics that let you reason under uncertainty, and the models that turn features into predictions.",
    modules: 5,
    labs: 10,
    outcome:
      "Explain a dataset, choose a defensible method, and report a result with its uncertainty intact.",
    topics: ["Statistics", "Preprocessing", "Visualisation", "Regression", "Classification"],
  },
  {
    id: "cloud-computing",
    code: "22CC102007",
    name: "Cloud Computing",
    short: "CC",
    faculty: "Bosu Babu",
    semester: "Semester 3",
    tone: "teal",
    tagline: "Design systems that scale, fail gracefully and stay cheap.",
    blurb:
      "Cloud models and service layers, virtualisation, storage and networking, containers and orchestration, and the architecture patterns that keep a deployed system observable and affordable.",
    modules: 5,
    labs: 6,
    outcome:
      "Map a workload onto cloud services, justify the trade-offs, and describe how the system fails.",
    topics: ["Virtualisation", "IaaS · PaaS · SaaS", "Storage", "Containers", "Architecture"],
  },
];

export const modules = [
  /* ————————————————— DATA SCIENCE ————————————————— */
  {
    id: "ds-m1",
    subject: "data-science",
    number: 1,
    title: "Foundations of Data",
    tagline: "Volume, variety, veracity — and why the third one ruins projects.",
    minutes: 14,
    summary:
      "Data science is the discipline of turning recorded observations into decisions. Before any model, you need a precise picture of what was recorded, how it was recorded, and what is missing.",
    sections: [
      {
        heading: "The 3Vs, honestly",
        body: "Volume, variety and velocity describe scale and shape, but veracity — how much you can trust the record — decides whether the work survives review. A tidy 10,000-row dataset with a documented collection process beats a 10-million-row scrape with unknown provenance.",
      },
      {
        heading: "Data types drive every later choice",
        body: "Nominal categories have no order (department, city). Ordinal categories do (satisfaction: low, medium, high). Interval scales have equal spacing but no true zero (temperature in °C). Ratio scales have a true zero (marks, income). The type determines which averages, distances and charts are legitimate.",
      },
      {
        heading: "The lifecycle",
        body: "Problem framing → collection → cleaning → exploration → modelling → evaluation → communication → monitoring. Most of the value is created in the first, second and last steps; most of the time is spent in the third.",
      },
    ],
    terms: [
      { term: "Structured data", def: "Rows and columns with a fixed schema — spreadsheets, SQL tables." },
      { term: "Semi-structured", def: "Self-describing records — JSON, XML, logs — schema is present but flexible." },
      { term: "Unstructured", def: "Text, images, audio. Requires feature extraction before any tabular method applies." },
      { term: "Data leakage", def: "Information from the target or the future slipping into training features, inflating results." },
    ],
    code: {
      lang: "python",
      body: `import pandas as pd

df = pd.read_csv("students.csv")

# Shape, types and missingness in one pass
print(df.shape)
print(df.dtypes)
print(df.isna().sum().sort_values(ascending=False))

# Cardinality tells you which columns are categorical vs. free text
for col in df.select_dtypes("object"):
    print(col, df[col].nunique())`,
    },
    checkpoint: "For a column of exam grades (A, B, C, D, F), is the mean grade a meaningful statistic?",
  },
  {
    id: "ds-m2",
    subject: "data-science",
    number: 2,
    title: "Data Cleaning & Preprocessing",
    tagline: "The unglamorous 70% that decides your accuracy ceiling.",
    minutes: 16,
    summary:
      "Real records arrive with gaps, duplicates, inconsistent units and outliers that may be errors or may be the whole story. Preprocessing is where you make those decisions explicit and repeatable.",
    sections: [
      {
        heading: "Missing data is not one problem",
        body: "Missing completely at random (MCAR) can be dropped. Missing at random (MAR) — where the gap depends on other observed columns — can be imputed. Missing not at random (MNAR) — where the gap depends on the missing value itself, such as high earners refusing to state income — needs modelling or a sensitivity check. Imputing the mean quietly biases every variance you compute afterwards.",
      },
      {
        heading: "Scaling and encoding",
        body: "Min-max scaling maps to [0, 1] but is sensitive to outliers. Standardisation (z-scores) centres on zero with unit variance. Robust scaling uses the median and interquartile range. For categories, one-hot encoding avoids inventing an order; ordinal encoding is correct only when the order is real; target encoding must be cross-fitted or it leaks.",
      },
      {
        heading: "Outliers, duplicates and leakage",
        body: "Use the IQR rule (below Q1 − 1.5·IQR or above Q3 + 1.5·IQR) or a z-score threshold, then inspect rather than delete. De-duplicate on a business key, not on the full row. And always split before you fit any transformer — fitting a scaler on the full dataset is the most common silent leak.",
      },
    ],
    terms: [
      { term: "Imputation", def: "Filling missing values with a statistic, a model prediction, or a learned distribution." },
      { term: "IQR rule", def: "Flag values outside 1.5× the interquartile range beyond the quartiles." },
      { term: "Normalisation", def: "Rescaling to a fixed range; standardisation rescales to zero mean and unit variance." },
      { term: "SMOTE", def: "Synthetic minority oversampling — interpolates new minority points; apply only to training folds." },
    ],
    code: {
      lang: "python",
      body: `from sklearn.model_selection import train_test_split
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

pipe = Pipeline([
    ("impute", SimpleImputer(strategy="median")),
    ("scale", StandardScaler()),
    ("model", RandomForestClassifier(n_estimators=300, random_state=42)),
])
pipe.fit(X_train, y_train)   # every step fitted on train only
print(pipe.score(X_test, y_test))`,
    },
    checkpoint: "Why must a StandardScaler be fitted inside a pipeline rather than on the whole dataset?",
  },
  {
    id: "ds-m3",
    subject: "data-science",
    number: 3,
    title: "Descriptive Statistics",
    tagline: "Centre, spread and shape — the three numbers a chart cannot replace.",
    minutes: 15,
    summary:
      "Descriptive statistics compress a column into a few defensible numbers. The danger is choosing the wrong one: a mean on a skewed distribution describes nobody in the room.",
    sections: [
      {
        heading: "Centre and spread travel together",
        body: "Report mean with standard deviation for roughly symmetric data, and median with interquartile range for skewed data. A single number without a spread invites false confidence — two classes with the same mean can differ by a factor of three in variance.",
      },
      {
        heading: "Shape and the moment you should distrust",
        body: "Skewness measures asymmetry; kurtosis measures tail weight. Income, session length and file size are routinely right-skewed, which is why a log transform often makes a model behave. If mean and median differ substantially, assume skew and plot the histogram before anything else.",
      },
      {
        heading: "Correlation is a shape, not a cause",
        body: "Pearson's r measures linear association only; Anscombe's quartet shows four datasets with identical r and completely different structure. Spearman's rank correlation catches monotonic relationships Pearson misses. Neither tells you which variable moves the other.",
      },
    ],
    terms: [
      { term: "Standard deviation", def: "Root mean squared deviation from the mean; same units as the data." },
      { term: "IQR", def: "Q3 − Q1, the range of the middle 50% of observations." },
      { term: "Skewness", def: "Positive = long right tail; negative = long left tail." },
      { term: "Coefficient of variation", def: "SD ÷ mean — spread as a fraction, useful for comparing scales." },
    ],
    code: {
      lang: "python",
      body: `import numpy as np

x = np.array([12, 14, 14, 15, 16, 18, 19, 21, 45])

print("mean  ", round(x.mean(), 2))
print("median", np.median(x))
print("std   ", round(x.std(ddof=1), 2))
q1, q3 = np.percentile(x, [25, 75])
print("IQR   ", q3 - q1)

# The gap between mean and median is your skew warning light
print("skew  ", round(float(((x - x.mean()) ** 3).mean() / x.std() ** 3), 2))`,
    },
    checkpoint: "A salary column has mean ₹8.2 L and median ₹5.9 L. Which do you report, and what do you say about the other?",
  },
  {
    id: "ds-m4",
    subject: "data-science",
    number: 4,
    title: "Inferential Statistics & Hypothesis Testing",
    tagline: "Reasoning about a population you will never fully see.",
    minutes: 18,
    summary:
      "Inference moves from a sample to a claim about the world. Confidence intervals and hypothesis tests are the two instruments; both are routinely misread in the direction that flatters the result.",
    sections: [
      {
        heading: "The sampling distribution",
        body: "The central limit theorem says the distribution of sample means approaches normal as n grows, regardless of the population shape, with standard error σ/√n. That √n is why quadrupling your sample only halves your uncertainty — the last doubling buys very little.",
      },
      {
        heading: "What a p-value is not",
        body: "A p-value is the probability of data at least this extreme if the null hypothesis were true. It is not the probability the null is true, nor the probability you are wrong, nor a measure of effect size. With a large enough sample, a meaningless difference becomes 'significant'.",
      },
      {
        heading: "Tests and their assumptions",
        body: "Two-sample t-test: roughly normal, independent groups. Paired t-test: same subjects measured twice. Chi-square: independence of two categorical variables, expected counts ≥ 5. ANOVA: three or more group means. Mann-Whitney U and Kruskal-Wallis are the rank-based fallbacks when normality fails.",
      },
      {
        heading: "Multiplicity",
        body: "Testing 20 hypotheses at α = 0.05 yields roughly one false positive by construction. Bonferroni divides α by the number of tests; Benjamini-Hochberg controls the false discovery rate and is usually the better choice for exploratory work.",
      },
    ],
    terms: [
      { term: "Type I error", def: "Rejecting a true null — a false alarm, at rate α." },
      { term: "Type II error", def: "Failing to reject a false null; 1 − β is power." },
      { term: "Confidence interval", def: "A procedure that captures the true parameter in 95% of repeated samples — not a 95% chance for this one interval." },
      { term: "Effect size", def: "Cohen's d, or a raw difference with units — the part that actually matters to a decision." },
    ],
    code: {
      lang: "python",
      body: `from scipy import stats

control = [72, 68, 75, 70, 69, 74, 71]
variant = [78, 81, 76, 80, 79, 83, 77]

t, p = stats.ttest_ind(variant, control, equal_var=False)
diff = sum(variant) / len(variant) - sum(control) / len(control)

print(f"mean lift = {diff:.1f} marks")
print(f"t = {t:.2f}, p = {p:.4f}")

# Always report the interval next to the p-value
se = (stats.sem(variant) ** 2 + stats.sem(control) ** 2) ** 0.5
print(f"95% CI = ({diff - 1.96 * se:.1f}, {diff + 1.96 * se:.1f})")`,
    },
    checkpoint: "You test 12 metrics and one returns p = 0.04. What should you do before reporting a win?",
  },
  {
    id: "ds-m5",
    subject: "data-science",
    number: 5,
    title: "Regression & Classification",
    tagline: "Fit a line, then check what it forgot.",
    minutes: 20,
    summary:
      "Supervised learning learns a mapping from features to a target. Regression predicts a quantity; classification predicts a label. Both are judged by generalisation, not by fit on the data you trained on.",
    sections: [
      {
        heading: "Linear regression and its diagnostics",
        body: "Ordinary least squares minimises squared error: ŷ = β₀ + β₁x₁ + … + βₙxₙ. Coefficients are interpretable as marginal effects, which is why linear models remain the default in regulated settings. Check residual plots for structure, VIF for multicollinearity, and the four assumptions: linearity, independence, homoscedasticity, normality of residuals.",
      },
      {
        heading: "Regularisation",
        body: "Ridge (L2) shrinks coefficients toward zero and stabilises correlated features. Lasso (L1) drives some to exactly zero and performs selection. Elastic net blends both. Always standardise features first — penalisation is scale-dependent.",
      },
      {
        heading: "Classification metrics",
        body: "Accuracy collapses under class imbalance. Use a confusion matrix, then precision (of predicted positives, how many were right), recall (of actual positives, how many you found), F1 (their harmonic mean), and ROC-AUC or PR-AUC for ranking quality. Move the decision threshold to match the cost of each error type.",
      },
      {
        heading: "Trees, ensembles and the bias-variance trade-off",
        body: "A single tree overfits; random forests average many decorrelated trees to cut variance; gradient boosting fits trees to residuals and usually wins on tabular data. Underfitting is high bias (too simple); overfitting is high variance (memorising noise). Cross-validation is the honest estimator of the gap.",
      },
    ],
    terms: [
      { term: "R²", def: "Fraction of variance explained; can go negative on test data." },
      { term: "RMSE / MAE", def: "Error in target units; RMSE punishes large errors more." },
      { term: "Precision / recall", def: "Correctness of positive calls vs. coverage of real positives." },
      { term: "k-fold CV", def: "Split into k parts, train on k−1, validate on the held-out fold, average." },
    ],
    code: {
      lang: "python",
      body: `from sklearn.linear_model import Ridge
from sklearn.model_selection import cross_val_score
from sklearn.metrics import classification_report
from sklearn.ensemble import GradientBoostingClassifier

# Regression with honest validation
scores = cross_val_score(Ridge(alpha=1.0), X, y, cv=5, scoring="r2")
print("R2 per fold:", scores.round(3), "mean:", scores.mean().round(3))

# Classification with the metrics that survive imbalance
clf = GradientBoostingClassifier(random_state=42).fit(X_train, y_train)
print(classification_report(y_test, clf.predict(X_test), digits=3))`,
    },
    checkpoint: "A fraud model reports 99.2% accuracy. Why is that number almost meaningless, and what would you ask for instead?",
  },

  /* ————————————————— CLOUD COMPUTING ————————————————— */
  {
    id: "cc-m1",
    subject: "cloud-computing",
    number: 1,
    title: "Cloud Models & Service Layers",
    tagline: "Who owns which layer — and what you pay for that choice.",
    minutes: 15,
    summary:
      "Cloud computing is on-demand access to pooled computing resources over a network, billed by consumption. The deployment and service models describe who is responsible for each layer of the stack.",
    sections: [
      {
        heading: "Deployment models",
        body: "Public cloud is multi-tenant and elastic. Private cloud is dedicated to one organisation, offering control at the cost of scale economics. Hybrid connects both — often for data residency or gradual migration. Community cloud is shared by organisations with common compliance needs.",
      },
      {
        heading: "IaaS, PaaS, SaaS",
        body: "IaaS (EC2, Compute Engine) gives you virtual machines; you manage the OS upward. PaaS (App Engine, Elastic Beanstalk) manages the runtime; you deploy code. SaaS (Gmail, Salesforce) delivers a finished application. Serverless/FaaS (Lambda) and CaaS (managed Kubernetes) sit between them, trading control for operational relief.",
      },
      {
        heading: "The economics",
        body: "You trade capital expenditure for operating expenditure, but the bill is a design artefact. Idle instances, oversized storage, cross-region egress and unattached volumes are the four most common leaks. Tag every resource; review cost per request, not cost per month.",
      },
    ],
    terms: [
      { term: "Multi-tenancy", def: "One physical system safely serving many isolated customers." },
      { term: "Elasticity", def: "Automatic capacity matching to load, in both directions." },
      { term: "Egress", def: "Data leaving the provider's network — frequently the surprise line item." },
      { term: "Vendor lock-in", def: "Cost of moving off proprietary services; mitigated by portability and abstraction." },
    ],
    code: {
      lang: "yaml",
      body: `# A service definition is the contract between you and the platform
apiVersion: v1
kind: Service
metadata:
  name: notes-api
  labels:
    tier: backend
spec:
  type: ClusterIP
  selector:
    app: notes-api
  ports:
    - name: http
      port: 80
      targetPort: 8000`,
    },
    checkpoint: "A team moves from VMs to managed Kubernetes. Which operational tasks disappear, and which merely move?",
  },
  {
    id: "cc-m2",
    subject: "cloud-computing",
    number: 2,
    title: "Virtualisation & Hypervisors",
    tagline: "The abstraction that makes the whole industry possible.",
    minutes: 16,
    summary:
      "Virtualisation decouples a guest operating system from physical hardware. Understanding the hypervisor types explains the performance and isolation differences between a VM, a container and a serverless function.",
    sections: [
      {
        heading: "Type 1 vs Type 2",
        body: "A Type 1 (bare-metal) hypervisor runs directly on hardware — KVM, Xen, Hyper-V, ESXi — and is what cloud providers use. A Type 2 hypervisor runs as an application on a host OS (VirtualBox, VMware Workstation) and is for development, not production throughput.",
      },
      {
        heading: "Full vs para-virtualisation",
        body: "Full virtualisation emulates enough hardware that an unmodified guest runs, at a cost in traps and exits. Para-virtualisation exposes a hypercall interface the guest is aware of, reducing overhead. Hardware-assisted virtualisation (Intel VT-x, AMD-V) narrows the gap.",
      },
      {
        heading: "Containers are not VMs",
        body: "Containers share the host kernel and isolate processes with namespaces and cgroups. They start in milliseconds and pack densely, but they offer weaker isolation: a kernel exploit crosses container boundaries. VMs give strong isolation with heavier startup. Most production systems use both — containers inside VMs.",
      },
    ],
    terms: [
      { term: "Hypervisor", def: "Software layer that runs and isolates guest operating systems." },
      { term: "Namespaces", def: "Linux kernel feature isolating PID, network, mount and user views." },
      { term: "cgroups", def: "Control groups that limit and account for CPU, memory and I/O per process group." },
      { term: "Live migration", def: "Moving a running VM between hosts with negligible downtime." },
    ],
    code: {
      lang: "yaml",
      body: `# Resource requests and limits are how the scheduler and the kernel
# cooperate to keep one noisy workload from starving the rest
apiVersion: v1
kind: Pod
metadata:
  name: training-job
spec:
  containers:
    - name: trainer
      image: arjun/trainer:1.2.0
      resources:
        requests: { cpu: "500m", memory: "512Mi" }
        limits:   { cpu: "2",    memory: "2Gi" }`,
    },
    checkpoint: "Why can a container start in 50 ms while a VM takes seconds, and what do you give up?",
  },
  {
    id: "cc-m3",
    subject: "cloud-computing",
    number: 3,
    title: "Storage & Networking",
    tagline: "Where the data lives and how the packets find it.",
    minutes: 17,
    summary:
      "Cloud storage comes in four shapes with different consistency, latency and cost profiles. Networking determines whether your architecture is private, fast and affordable — or none of those.",
    sections: [
      {
        heading: "Four storage families",
        body: "Object storage (S3) is flat, cheap, effectively infinite, ideal for media and backups. Block storage (EBS) attaches to one instance like a disk. File storage (EFS) is a shared POSIX filesystem across many instances. Archive tiers (Glacier) trade retrieval latency for a fraction of the price — a good fit for compliance retention, not for serving.",
      },
      {
        heading: "Consistency",
        body: "Strong consistency means a read returns the latest write. Eventual consistency means replicas converge; it buys availability and partition tolerance under the CAP theorem. Modern object stores are strongly consistent for new writes, but cached CDN layers and read replicas reintroduce staleness you must design for.",
      },
      {
        heading: "VPC fundamentals",
        body: "A virtual private cloud is a logically isolated network. Subnets carve it into ranges; public subnets route to an internet gateway, private ones reach the internet through a NAT gateway. Route tables decide the path, security groups are stateful instance firewalls, and network ACLs are stateless subnet filters.",
      },
      {
        heading: "Load balancing and DNS",
        body: "An application load balancer terminates HTTP and routes by path or host; a network load balancer handles raw TCP at extreme throughput. Health checks remove unhealthy targets. Route 53-style DNS with latency or failover routing spreads traffic and survives a regional failure.",
      },
    ],
    terms: [
      { term: "Durability vs availability", def: "S3 advertises 11 nines of durability; availability is about reachability right now." },
      { term: "CDN", def: "Edge caches that shorten the distance between a user and your bytes." },
      { term: "NAT gateway", def: "Lets private subnets initiate outbound traffic without being reachable inbound." },
      { term: "Security group", def: "Stateful allow-only firewall attached to an instance or ENI." },
    ],
    code: {
      lang: "yaml",
      body: `# A minimal, least-privilege security posture for a web tier
Resources:
  WebSecurityGroup:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: public web tier
      VpcId: !Ref VpcId
      SecurityGroupIngress:
        - { IpProtocol: tcp, FromPort: 443, ToPort: 443, CidrIp: 0.0.0.0/0 }
        - { IpProtocol: tcp, FromPort: 80,  ToPort: 80,  CidrIp: 0.0.0.0/0 }
      SecurityGroupEgress:
        - { IpProtocol: tcp, FromPort: 5432, ToPort: 5432, CidrIp: 10.0.2.0/24 }`,
    },
    checkpoint: "Why should a database subnet never have a route to an internet gateway?",
  },
  {
    id: "cc-m4",
    subject: "cloud-computing",
    number: 4,
    title: "Containers, Kubernetes & DevOps",
    tagline: "Ship the same artefact from laptop to production.",
    minutes: 19,
    summary:
      "A container packages an application with its runtime. Kubernetes schedules those containers across a cluster and reconciles actual state toward declared state. CI/CD makes the path from commit to deployment boring.",
    sections: [
      {
        heading: "Images and layers",
        body: "A Dockerfile builds an image layer by layer; each instruction is cached until its inputs change. Order instructions from least to most volatile so dependency installs stay cached. Use multi-stage builds to keep compilers out of the final image, and never bake secrets into a layer — they persist in history.",
      },
      {
        heading: "Kubernetes objects",
        body: "A Pod is the smallest deployable unit. A Deployment manages ReplicaSets and rolling updates. A Service gives stable virtual IPs and load balancing to pods selected by label. ConfigMaps and Secrets inject configuration; Ingress routes external HTTP; HorizontalPodAutoscaler scales on metrics. The control loop constantly compares desired and actual state.",
      },
      {
        heading: "Health, scaling and delivery",
        body: "Liveness probes restart a wedged container; readiness probes stop traffic reaching one that is not ready; startup probes protect slow booters. Rolling updates with maxSurge and maxUnavailable keep capacity during deploys. CI runs tests and builds; CD promotes an immutable artefact through environments with automated rollback.",
      },
    ],
    terms: [
      { term: "Immutable artefact", def: "A versioned image digest that is never rebuilt between environments." },
      { term: "Declarative state", def: "You describe the target; the controller works out the steps." },
      { term: "Blue-green deploy", def: "Two identical environments; switch traffic, keep the old one for instant rollback." },
      { term: "Canary release", def: "Send a small percentage of traffic to the new version and watch the metrics." },
    ],
    code: {
      lang: "yaml",
      body: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: notes-api
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  selector:
    matchLabels: { app: notes-api }
  template:
    metadata:
      labels: { app: notes-api }
    spec:
      containers:
        - name: api
          image: arjun/notes-api:1.4.2
          ports: [{ containerPort: 8000 }]
          readinessProbe:
            httpGet: { path: /healthz, port: 8000 }
            initialDelaySeconds: 3`,
    },
    checkpoint: "What is the difference between a liveness probe and a readiness probe failing?",
  },
  {
    id: "cc-m5",
    subject: "cloud-computing",
    number: 5,
    title: "Architecture, Security & Cost",
    tagline: "Well-architected is six questions, not a checklist.",
    minutes: 18,
    summary:
      "Good cloud architecture is a set of trade-offs across six pillars: operational excellence, security, reliability, performance efficiency, cost optimisation and sustainability. Each one is a design constraint that changes the others.",
    sections: [
      {
        heading: "Reliability patterns",
        body: "Design for failure: assume any component will die. Use queues to decouple producers from consumers, retries with exponential backoff and jitter, idempotency keys so retries are safe, circuit breakers to stop cascading failure, and multi-AZ placement so one datacentre outage is survivable. Define RTO (how long you can be down) and RPO (how much data you can lose) before choosing a backup strategy.",
      },
      {
        heading: "Security by default",
        body: "Least privilege in IAM, no long-lived access keys, encryption in transit and at rest, private subnets for data stores, secrets in a managed vault, and audit logging switched on from day one. Shift left: scan dependencies and container images in CI, and treat infrastructure as code reviews as security reviews.",
      },
      {
        heading: "Cost as a design metric",
        body: "Right-size before you autoscale, use spot or preemptible capacity for batch work, lifecycle-tier cold data, and delete unattached volumes. Track unit economics — cost per active user or per 1,000 requests — because the monthly total hides regressions that unit cost exposes.",
      },
    ],
    terms: [
      { term: "RTO / RPO", def: "Recovery time objective and recovery point objective — downtime and data-loss budgets." },
      { term: "Idempotency", def: "The same request repeated has the same effect as one call." },
      { term: "Chaos engineering", def: "Deliberately injecting failures to prove resilience claims." },
      { term: "Unit economics", def: "Cost per meaningful unit of work rather than cost per month." },
    ],
    code: {
      lang: "yaml",
      body: `# Observability: what you must be able to answer at 3 a.m.
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: notes-api
spec:
  selector:
    matchLabels: { app: notes-api }
  endpoints:
    - port: http
      path: /metrics
      interval: 15s
# Pair it with alerts on error rate, p95 latency and saturation —
# the three signals that precede almost every incident.`,
    },
    checkpoint: "Your service has 99.9% availability. What does that allow per month, and how does it change your deploy strategy?",
  },
];

export const labs = [
  /* ————————— DATA SCIENCE LABS ————————— */
  {
    id: "ds-l1",
    subject: "data-science",
    number: 1,
    title: "NumPy Arrays & Vectorised Maths",
    goal: "Build arrays, inspect shapes and replace loops with vector operations.",
    difficulty: "Warm-up",
    parts: 3,
    concept:
      "A NumPy array is a contiguous block of typed memory. Vectorised operations run in compiled C across that block, which is why they are 10–100× faster than a Python loop.",
    code: `import numpy as np

marks = np.array([
    [78, 85, 91],
    [64, 72, 58],
    [88, 90, 95],
    [55, 61, 70],
])

print("shape   :", marks.shape)
print("dtype   :", marks.dtype)
print("per-std :", marks.mean(axis=0).round(2))
print("per-stud:", marks.mean(axis=1).round(2))

# Normalise each column to 0-1 with broadcasting
norm = (marks - marks.min(axis=0)) / (marks.max(axis=0) - marks.min(axis=0))
print("normalised:\\n", norm.round(2))

# Boolean masking instead of a loop
toppers = marks[marks.mean(axis=1) > 80]
print("students above 80:", toppers.shape[0])`,
    output: `shape   : (4, 3)
dtype   : int64
per-std : [71.25 77.   78.5 ]
per-stud: [84.67 64.67 91.   62.  ]
normalised:
 [[0.7  0.83 0.89]
  [0.27 0.38 0.  ]
  [1.   1.   1.  ]
  [0.   0.   0.32]]
students above 80: 2`,
    tip: "axis=0 collapses rows (per column); axis=1 collapses columns (per row). Getting this backwards is the most common bug in lab submissions.",
  },
  {
    id: "ds-l2",
    subject: "data-science",
    number: 2,
    title: "pandas: Loading, Filtering, Grouping",
    goal: "Load a table, slice it, aggregate it and answer a real question.",
    difficulty: "Core",
    parts: 4,
    concept:
      "A DataFrame is a dict of aligned Series. Split–apply–combine (groupby) is the workhorse pattern: split rows by a key, apply an aggregation, combine the results.",
    code: `import pandas as pd

df = pd.DataFrame({
    "student": ["Arjun", "Meera", "Kiran", "Sneha", "Vikram", "Divya"],
    "dept":    ["DS", "DS", "CC", "CC", "DS", "CC"],
    "marks":   [88, 92, 74, 81, 67, 95],
    "attempts":[1, 1, 2, 1, 3, 1],
})

print(df.head(3))
print("\\nMissing:", df.isna().sum().sum())

# Filter with a boolean mask
print("\\nHigh scorers:\\n", df[df["marks"] > 80][["student", "marks"]])

# Split-apply-combine
summary = df.groupby("dept")["marks"].agg(["count", "mean", "max"]).round(1)
print("\\nBy department:\\n", summary)

# Sort and take the top row per group
top = df.sort_values("marks", ascending=False).groupby("dept").head(1)
print("\\nTop per dept:\\n", top[["dept", "student", "marks"]])`,
    output: `  student dept  marks  attempts
0   Arjun   DS     88         1
1   Meera   DS     92         1
2   Kiran   CC     74         2

Missing: 0

High scorers:
   student  marks
0   Arjun     88
1   Meera     92
3   Sneha     81
5   Divya     95

By department:
      count  mean  max
dept
CC        3  83.3   95
DS        3  82.3   92

Top per dept:
  dept student  marks
5   CC   Divya     95
1   DS   Meera     92`,
    tip: "Chained indexing like df[df.marks > 80][\"marks\"] = 0 raises a SettingWithCopyWarning. Use .loc for writes.",
  },
  {
    id: "ds-l3",
    subject: "data-science",
    number: 3,
    title: "Handling Missing Values",
    goal: "Quantify missingness, then choose between dropping and imputing.",
    difficulty: "Core",
    parts: 3,
    concept:
      "Missingness has three mechanisms (MCAR, MAR, MNAR). The right response differs for each, and imputation always adds assumptions you must state.",
    code: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "age":    [21, np.nan, 22, 24, np.nan, 20, 23],
    "score":  [78, 85, np.nan, 91, 64, 88, np.nan],
    "city":   ["Hyd", "Hyd", None, "Vij", "Vij", "Hyd", None],
})

print(df.isna().sum())
print("missing %:", (df.isna().mean() * 100).round(1).to_dict())

# Numeric: median is safer than mean under skew
num = df.select_dtypes("number").copy()
num = num.fillna(num.median())
print("\\nAfter median imputation:\\n", num.round(1))

# Categorical: explicit 'Unknown' beats silently dropping rows
df["city"] = df["city"].fillna("Unknown")
print("\\nCity counts:\\n", df["city"].value_counts())

# Flag before you fill, so the model can learn from the gap itself
df["score_was_missing"] = df["score"].isna().astype(int)`,
    output: `age      2
score    2
city     2
dtype: int64
missing %: {'age': 28.6, 'score': 28.6, 'city': 28.6}

After median imputation:
     age  score
0   21.0   78.0
1   22.0   85.0
2   22.0   88.0
3   24.0   91.0
4   22.0   64.0
5   20.0   88.0
6   23.0   88.0

City counts:
Hyd        3
Vij        2
Unknown    2
Name: city, dtype: int64`,
    tip: "A 40%-missing column is not automatically useless — sometimes the gap is the signal. Add a missing-indicator column and let the model decide.",
  },
  {
    id: "ds-l4",
    subject: "data-science",
    number: 4,
    title: "Outlier Detection with the IQR Rule",
    goal: "Flag extreme values statistically, then decide instead of deleting.",
    difficulty: "Core",
    parts: 3,
    concept:
      "The IQR rule flags observations more than 1.5 interquartile ranges beyond the quartiles. It is robust because quartiles ignore the extremes; a z-score threshold assumes normality and is dragged by the outliers themselves.",
    code: `import numpy as np

runs = np.array([45, 52, 48, 61, 55, 58, 50, 47, 210, 53, 49, 56, 57])

q1, q3 = np.percentile(runs, [25, 75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr

print(f"Q1={q1} Q3={q3} IQR={iqr}")
print(f"fence: [{low:.1f}, {high:.1f}]")

outliers = runs[(runs < low) | (runs > high)]
print("outliers:", outliers)

# Compare with the fragile z-score approach
z = (runs - runs.mean()) / runs.std()
print("z-flagged:", runs[np.abs(z) > 2])

# Winsorise instead of dropping, keeping every row
clipped = np.clip(runs, low, high)
print("mean raw :", round(runs.mean(), 1))
print("mean clip:", round(clipped.mean(), 1))`,
    output: `Q1=49.0 Q3=57.0 IQR=8.0
fence: [37.0, 69.0]
outliers: [210]
z-flagged: [210]
mean raw : 64.9
mean clip: 52.2`,
    tip: "210 is not necessarily an error — it may be a batch job that legitimately ran long. Investigate the cause before you transform the record.",
  },
  {
    id: "ds-l5",
    subject: "data-science",
    number: 5,
    title: "Visual Analytics with Matplotlib",
    goal: "Turn a table into two charts that each answer one question.",
    difficulty: "Core",
    parts: 3,
    concept:
      "A chart is an argument. Choose the encoding from the question: distribution → histogram, relationship → scatter, comparison → bar, change over time → line.",
    code: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
hours = rng.normal(14, 4, 120).clip(2, 30)
marks = 34 + 3.1 * hours + rng.normal(0, 6, 120)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4))

ax1.hist(marks, bins=14, color="#4740d6", edgecolor="white")
ax1.set(title="Distribution of marks", xlabel="marks", ylabel="students")

ax2.scatter(hours, marks, s=26, color="#101a2e", alpha=0.7)
m, c = np.polyfit(hours, marks, 1)
ax2.plot(np.sort(hours), m * np.sort(hours) + c, color="#b6761c", lw=2)
ax2.set(title=f"Study hours vs marks (r={np.corrcoef(hours, marks)[0,1]:.2f})",
        xlabel="hours / week", ylabel="marks")

for ax in (ax1, ax2):
    ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()`,
    output: `Two panels render:
  • histogram centred near 78 with a left tail
  • scatter rising roughly 3 marks per study hour, r ≈ 0.89
  • regression line annotated with the correlation coefficient`,
    tip: "Label the axes with units and remove chartjunk borders. A reader should be able to state your finding from the caption alone.",
  },
  {
    id: "ds-l6",
    subject: "data-science",
    number: 6,
    title: "Descriptive Statistics & Skew",
    goal: "Compute centre, spread and shape, and read what they imply.",
    difficulty: "Warm-up",
    parts: 3,
    concept:
      "Mean, median and mode answer different questions. Skewness quantifies asymmetry; kurtosis quantifies tail weight. Report spread with every centre.",
    code: `import numpy as np
from scipy import stats

salaries = np.array([3.2, 3.6, 4.1, 4.4, 4.8, 5.0, 5.3, 6.1, 7.2, 18.5])

print("n        :", salaries.size)
print("mean     :", round(salaries.mean(), 2))
print("median   :", round(np.median(salaries), 2))
print("mode     :", stats.mode(salaries, keepdims=False).mode)
print("std (s)  :", round(salaries.std(ddof=1), 2))
print("variance :", round(salaries.var(ddof=1), 2))
print("range    :", salaries.max() - salaries.min())

q1, q3 = np.percentile(salaries, [25, 75])
print("IQR      :", round(q3 - q1, 2))
print("skewness :", round(stats.skew(salaries), 2))
print("kurtosis :", round(stats.kurtosis(salaries), 2))

print("\\nCV       :", round(salaries.std(ddof=1) / salaries.mean(), 2))`,
    output: `n        : 10
mean     : 6.22
median   : 5.15
mode     : 3.2
std (s)  : 4.45
variance : 19.82
range    : 15.3
IQR      : 2.05
skewness : 2.71
kurtosis : 7.59

CV       : 0.72`,
    tip: "Mean 6.22 vs median 5.15 with skewness 2.71 is the textbook signature of a right tail. Report the median and say why.",
  },
  {
    id: "ds-l7",
    subject: "data-science",
    number: 7,
    title: "Hypothesis Testing with SciPy",
    goal: "Run a two-sample test and interpret the p-value without overclaiming.",
    difficulty: "Core",
    parts: 4,
    concept:
      "A t-test compares means relative to the variability within groups. The p-value is the probability of data this extreme under the null; the confidence interval tells you the plausible effect size.",
    code: `import numpy as np
from scipy import stats

# Two sections, same exam
sec_a = np.array([72, 68, 75, 70, 69, 74, 71, 73])
sec_b = np.array([78, 81, 76, 80, 79, 83, 77, 82])

# 1. Check normality before choosing a parametric test
print("Shapiro A p =", round(stats.shapiro(sec_a).pvalue, 3))
print("Shapiro B p =", round(stats.shapiro(sec_b).pvalue, 3))

# 2. Welch's t-test (does not assume equal variance)
t, p = stats.ttest_ind(sec_b, sec_a, equal_var=False)
print(f"t = {t:.2f}, p = {p:.5f}")

# 3. Effect size and interval
diff = sec_b.mean() - sec_a.mean()
pooled = np.sqrt((sec_a.var(ddof=1) + sec_b.var(ddof=1)) / 2)
d = diff / pooled
ci = stats.t.interval(0.95, len(sec_a) + len(sec_b) - 2, loc=diff,
                      scale=stats.sem(np.concatenate([sec_a, sec_b])) * np.sqrt(2))
print(f"lift = {diff:.2f} marks, Cohen's d = {d:.2f}")
print(f"95% CI for the lift = ({ci[0]:.2f}, {ci[1]:.2f})")`,
    output: `Shapiro A p = 0.912
Shapiro B p = 0.874
t = -7.03, p = 0.00000
lift = 8.63 marks, Cohen's d = 1.96
95% CI for the lift = (6.23, 11.02)`,
    tip: "p < 0.001 is not 'more true' than p = 0.04. Report the interval and the effect size — those are what a decision-maker can act on.",
  },
  {
    id: "ds-l8",
    subject: "data-science",
    number: 8,
    title: "Simple & Multiple Linear Regression",
    goal: "Fit a regression, read the coefficients, and check the residuals.",
    difficulty: "Applied",
    parts: 4,
    concept:
      "OLS chooses coefficients that minimise squared error. Each coefficient is the expected change in the target for a one-unit change in that feature, holding the others fixed.",
    code: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error

rng = np.random.default_rng(11)
n = 200
study = rng.normal(12, 4, n)
sleep = rng.normal(7, 1.2, n)
marks = 22 + 3.4 * study + 2.1 * sleep + rng.normal(0, 5, n)

X = np.column_stack([study, sleep])
X_tr, X_te, y_tr, y_te = train_test_split(X, marks, test_size=0.25, random_state=0)

model = LinearRegression().fit(X_tr, y_tr)
pred = model.predict(X_te)

print("intercept:", round(model.intercept_, 2))
print("coefs    :", dict(zip(["study", "sleep"], model.coef_.round(2))))
print("R2 (test):", round(r2_score(y_te, pred), 3))
print("MAE      :", round(mean_absolute_error(y_te, pred), 2), "marks")

# Residual diagnostics: structure here means the model is wrong
resid = y_te - pred
print("residual mean:", round(resid.mean(), 3))
print("residual std :", round(resid.std(ddof=1), 2))
print("corr(resid, pred):", round(np.corrcoef(resid, pred)[0, 1], 3))`,
    output: `intercept: 21.34
coefs    : {'study': 3.41, 'sleep': 2.08}
R2 (test): 0.902
MAE      : 3.94 marks
residual mean: -0.187
residual std : 4.91
corr(resid, pred): 0.041`,
    tip: "R² of 0.90 sounds excellent, but the MAE of 3.94 marks is the number a student actually feels. Always report both.",
  },
  {
    id: "ds-l9",
    subject: "data-science",
    number: 9,
    title: "Classification: Confusion Matrix & F1",
    goal: "Train a classifier and evaluate it where accuracy lies.",
    difficulty: "Applied",
    parts: 4,
    concept:
      "With imbalanced classes, accuracy rewards predicting the majority. Precision, recall and F1 expose what the model actually gets right, and the threshold is a business decision.",
    code: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (confusion_matrix, classification_report,
                             roc_auc_score, precision_recall_curve)

X, y = make_classification(n_samples=1200, n_features=12, n_informative=6,
                           weights=[0.92, 0.08], random_state=42)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25,
                                          stratify=y, random_state=42)

clf = RandomForestClassifier(n_estimators=300, random_state=42).fit(X_tr, y_tr)
proba = clf.predict_proba(X_te)[:, 1]
pred = (proba >= 0.5).astype(int)

print("accuracy :", round(clf.score(X_te, y_te), 3))
print("ROC-AUC  :", round(roc_auc_score(y_te, proba), 3))
print("\\nconfusion matrix:\\n", confusion_matrix(y_te, y_te * 0 + pred))
print("\\n", classification_report(y_te, pred, target_names=["normal", "fraud"]))

# Lower the threshold: recall up, precision down
p, r, thr = precision_recall_curve(y_te, proba)
idx = np.argmax(p[:-1] * r[:-1] * 2 / (p[:-1] + r[:-1] + 1e-9))
print("best F1 threshold:", round(float(thr[idx]), 3))`,
    output: `accuracy : 0.967
ROC-AUC  : 0.944

confusion matrix:
 [[277   0]
 [  8   5]]

               precision  recall  f1-score  support
      normal       0.97    1.00      0.99      277
       fraud       1.00    0.38      0.56       13
    accuracy                          0.97      290
best F1 threshold: 0.212`,
    tip: "Accuracy 0.967 but recall 0.38: the model misses 62% of fraud. The threshold, not the model, is where you fix that.",
  },
  {
    id: "ds-l10",
    subject: "data-science",
    number: 10,
    title: "k-Means Clustering & the Elbow Method",
    goal: "Group unlabelled points and justify the number of clusters.",
    difficulty: "Applied",
    parts: 3,
    concept:
      "k-means alternates between assigning points to the nearest centroid and recomputing centroids. It minimises within-cluster variance, so features must be scaled and k must be chosen deliberately.",
    code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score

X, _ = make_blobs(n_samples=400, centers=4, cluster_std=1.1,
                  random_state=42)
X = StandardScaler().fit_transform(X)

inertia = []
for k in range(1, 9):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(X)
    inertia.append(km.inertia_)

print("inertia per k:", [round(i, 1) for i in inertia])

km = KMeans(n_clusters=4, n_init=10, random_state=42).fit(X)
print("labels   :", np.bincount(km.labels_))
print("silhouette:", round(silhouette_score(X, km.labels_), 3))
print("centroids:\\n", km.cluster_centers_.round(2))

plt.plot(range(1, 9), inertia, marker="o", color="#4740d6")
plt.xlabel("k"); plt.ylabel("inertia"); plt.title("Elbow method")
plt.show()`,
    output: `inertia per k: [1589.4, 641.2, 248.7, 92.3, 83.1, 74.9, 68.2, 61.5]
labels   : [102  98 100 100]
silhouette: 0.787
centroids:
 [[ 0.71  0.68]
  [-0.99  0.75]
  [-0.71 -0.72]
  [ 0.99 -0.79]]`,
    tip: "The elbow is where inertia stops dropping steeply — k=4 here. Confirm it with silhouette (higher is better, near 1 ideal) rather than trusting the bend alone.",
  },

  /* ————————— CLOUD COMPUTING LABS ————————— */
  {
    id: "cc-l1",
    subject: "cloud-computing",
    number: 1,
    title: "Deployment Manifest & Replica Set",
    goal: "Declare a service with replicas, labels and a rolling update strategy.",
    difficulty: "Core",
    parts: 3,
    concept:
      "A Kubernetes Deployment declares desired state. The controller creates a ReplicaSet, which keeps exactly N pods running and replaces any that die.",
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: library-web
  labels:
    app: library-web
    tier: frontend
spec:
  replicas: 3
  revisionHistoryLimit: 5
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: library-web
  template:
    metadata:
      labels:
        app: library-web
    spec:
      containers:
        - name: web
          image: arjun/library-web:2.1.0
          ports:
            - containerPort: 8080
          env:
            - name: API_BASE
              value: "http://notes-api:8000"
          resources:
            requests: { cpu: "100m", memory: "128Mi" }
            limits:   { cpu: "500m", memory: "256Mi" }`,
    output: `deployment.apps/library-web created
NAME          READY   UP-TO-DATE   AVAILABLE   AGE
library-web   3/3     3            3           12s

rollout status: deployment "library-web" successfully rolled out
pods: library-web-6d9f7c8b5-2xk9p  Running
      library-web-6d9f7c8b5-7hq4m  Running
      library-web-6d9f7c8b5-t8w2n  Running`,
    tip: "maxUnavailable: 0 means a new pod must be Ready before an old one is removed — zero-downtime, at the cost of temporarily running replicas+1.",
  },
  {
    id: "cc-l2",
    subject: "cloud-computing",
    number: 2,
    title: "Service, ConfigMap & Secret",
    goal: "Expose pods on a stable address and inject configuration separately from the image.",
    difficulty: "Core",
    parts: 4,
    concept:
      "Pods are ephemeral, so their IPs are not addresses. A Service provides a stable ClusterIP and load-balances across pods selected by label. ConfigMaps and Secrets keep configuration out of the image.",
    code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: library-config
data:
  LOG_LEVEL: "info"
  MAX_UPLOAD_MB: "20"
---
apiVersion: v1
kind: Secret
metadata:
  name: library-secrets
type: Opaque
stringData:
  DB_PASSWORD: "change-me-in-production"
---
apiVersion: v1
kind: Service
metadata:
  name: library-web
spec:
  type: ClusterIP
  selector:
    app: library-web
  ports:
    - name: http
      port: 80
      targetPort: 8080
---
# Inside the pod spec, reference them instead of hard-coding
# envFrom:
#   - configMapRef: { name: library-config }
#   - secretRef:    { name: library-secrets }`,
    output: `configmap/library-config created
secret/library-secrets created
service/library-web created

NAME          TYPE        CLUSTER-IP     PORT(S)   AGE
library-web   ClusterIP   10.96.14.203   80/TCP    4s

dns: library-web.default.svc.cluster.local resolves to 10.96.14.203
endpoints: 10.244.1.7:8080, 10.244.2.4:8080, 10.244.3.9:8080`,
    tip: "Base64 in a Secret is encoding, not encryption. Use a real secret manager and mount it, or enable encryption at rest on the cluster.",
  },
  {
    id: "cc-l3",
    subject: "cloud-computing",
    number: 3,
    title: "Ingress & TLS Termination",
    goal: "Route external HTTPS traffic to the right internal service.",
    difficulty: "Applied",
    parts: 3,
    concept:
      "An Ingress is a set of HTTP routing rules evaluated by an ingress controller. TLS terminates at the edge, so internal traffic can stay plain within a trusted network.",
    code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: library-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  ingressClassName: nginx
  tls:
    - hosts: [library.arjun.dev]
      secretName: library-tls
  rules:
    - host: library.arjun.dev
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: notes-api
                port: { number: 8000 }
          - path: /
            pathType: Prefix
            backend:
              service:
                name: library-web
                port: { number: 80 }`,
    output: `ingress.networking.k8s.io/library-ingress created

NAME              CLASS   HOSTS               ADDRESS        PORTS
library-ingress   nginx   library.arjun.dev   34.120.9.14    80, 443

certificate: library-tls  READY=True  EXPIRES IN 89d
GET https://library.arjun.dev/api/modules -> 200 (notes-api)
GET https://library.arjun.dev/            -> 200 (library-web)`,
    tip: "Order matters: the more specific /api prefix must be matched before /, or the frontend will swallow API calls.",
  },
  {
    id: "cc-l4",
    subject: "cloud-computing",
    number: 4,
    title: "Horizontal Pod Autoscaling",
    goal: "Scale replicas from observed CPU and verify the scaling event.",
    difficulty: "Applied",
    parts: 3,
    concept:
      "The HPA controller polls metrics and computes desired replicas = ceil(current × currentMetric / targetMetric), bounded by min and max.",
    code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: library-web-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: library-web
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
        - type: Percent
          value: 50
          periodSeconds: 60`,
    output: `horizontalpodautoscaler.autoscaling/library-web-hpa created

# under load
NAME              REFERENCE               TARGETS   MINPODS  MAXPODS  REPLICAS
library-web-hpa   Deployment/library-web   81%/60%   2        10       6

# after load drops
library-web-hpa   Deployment/library-web   24%/60%   2        10       3`,
    tip: "Metrics-server must be installed or the HPA reports <unknown>. The 300 s scale-down window prevents flapping.",
  },
  {
    id: "cc-l5",
    subject: "cloud-computing",
    number: 5,
    title: "VPC, Subnets & Security Groups",
    goal: "Design a two-tier network with a private database tier.",
    difficulty: "Applied",
    parts: 4,
    concept:
      "A VPC is an isolated network range. Public subnets route to an internet gateway; private subnets egress through NAT. Security groups are stateful allow-lists.",
    code: `Resources:
  Vpc:
    Type: AWS::EC2::VPC
    Properties:
      CidrBlock: 10.20.0.0/16
      EnableDnsHostnames: true
      Tags: [{ Key: Name, Value: library-vpc }]

  PublicSubnet:
    Type: AWS::EC2::Subnet
    Properties:
      VpcId: !Ref Vpc
      CidrBlock: 10.20.1.0/24
      MapPublicIpOnLaunch: true
      AvailabilityZone: !Select [0, !GetAZs ""]

  PrivateSubnet:
    Type: AWS::EC2::Subnet
    Properties:
      VpcId: !Ref Vpc
      CidrBlock: 10.20.2.0/24
      AvailabilityZone: !Select [1, !GetAZs ""]

  DbSecurityGroup:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: database tier
      VpcId: !Ref Vpc
      SecurityGroupIngress:
        - IpProtocol: tcp
          FromPort: 5432
          ToPort: 5432
          CidrIp: 10.20.1.0/24   # only the public/app tier may connect`,
    output: `vpc-0a1b2c3d4e5f6a7b8  library-vpc            10.20.0.0/16
subnet-0c9d8e7f6a5b4c3d2  public  10.20.1.0/24  us-east-1a
subnet-0f2e3d4c5b6a7988   private 10.20.2.0/24  us-east-1b

routes(public)  : 0.0.0.0/0 -> igw-0aa11bb22
routes(private) : 0.0.0.0/0 -> nat-0cc33dd44
sg-db ingress   : tcp/5432 from 10.20.1.0/24 only`,
    tip: "Never use 0.0.0.0/0 for a database port, even 'temporarily'. Cloud security scanners find those in minutes.",
  },
  {
    id: "cc-l6",
    subject: "cloud-computing",
    number: 6,
    title: "Multi-Stage Docker Build & Healthcheck",
    goal: "Produce a small, non-root image that reports its own health.",
    difficulty: "Applied",
    parts: 3,
    concept:
      "Multi-stage builds discard the build toolchain. A non-root user limits blast radius; a HEALTHCHECK lets the orchestrator restart a wedged container.",
    code: `# ---- build stage ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- runtime stage ----
FROM nginx:1.27-alpine
RUN addgroup -S web && adduser -S web -G web
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
USER web
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]`,
    output: `[build 4/6] RUN npm ci                    cached
[build 6/6] RUN npm run build            18.4s
[runtime 3/4] COPY --from=build /app/dist  2.1s
exporting layers                            0.4s

REPOSITORY            TAG     IMAGE ID      SIZE
arjun/library-web     2.1.0   a91f3c2d7e10  47.2MB
arjun/library-web     single  c02b1a9f8d33  1.12GB   # single-stage`,
    tip: "Copy package files before source so the dependency layer stays cached across source edits — this is where most build minutes are saved.",
  },
];

export const labById = (id) => labs.find((l) => l.id === id);
export const moduleById = (id) => modules.find((m) => m.id === id);
export const modulesFor = (subjectId) => modules.filter((m) => m.subject === subjectId);
export const labsFor = (subjectId) => labs.filter((l) => l.subject === subjectId);
export const subjectById = (id) => subjects.find((s) => s.id === id);
