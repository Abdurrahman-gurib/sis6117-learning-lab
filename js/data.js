/* SIS6117 Learning Lab: module data (built from the SIS 6117 lecture files, labs, practical sheets and module catalogue) */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TB = (head, rows) => `<div class="scroll-x"><table class="t">${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const UL = items => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
const OL = items => `<ol>${items.map(i => `<li>${i}</li>`).join("")}</ol>`;
const FX = s => `<div class="formula">${s}</div>`;
const CODE = s => `<div class="codebox">${esc(s)}</div>`;
const REM = items => `<div class="mini" style="border-color:var(--t);background:color-mix(in srgb,var(--t) 7%,var(--panel))"><span class="k">★ Memorise this</span>${UL(items)}</div>`;
const TIP = s => `<div class="verdict mid"><b>Exam tip:</b> ${s}</div>`;
const TRAP = s => `<div class="verdict no"><b>Common mistake:</b> ${s}</div>`;
const NOTE = s => `<div class="verdict mid"><b>Source note:</b> ${s}</div>`;
const FLOW = steps => `<div class="flow">${steps.map((s, i) => `${i ? '<span class="fa">→</span>' : ""}<div class="fb">${Array.isArray(s) ? `${s[0]}<small>${s[1]}</small>` : s}</div>`).join("")}</div>`;

const TOPICS = [
  { id: "intro", code: "CH1", name: "Introduction to machine learning", sess: "Chapter 1 · Week 1", lec: "MHM", src: "Lecture 1 Week1 - Introduction to machine learning.pdf", c: "--c-ont",
    one: "Machine learning lets a computer <b>learn from data and improve with experience without being explicitly programmed</b>. Three paradigms: supervised, unsupervised, reinforcement.",
    outcome: "Demonstrate a clear understanding of machine learning in organisations: explain the difference between supervised and unsupervised learning; show how ML is used in organisations." },
  { id: "py", code: "CH2", name: "Python for ML and data preparation", sess: "Chapter 2 · Week 2", lec: "MHM", src: "Lecture 2 - ML Programming.pdf + Lecture 2 labs", c: "--c-swrl",
    one: "The toolchain (<b>NumPy, pandas, scikit-learn, Jupyter</b>) and the steps before any model: load, describe, visualise, <b>pre-process</b> and select features.",
    outcome: "Build machine learning models: build ML models using Python and existing datasets." },
  { id: "sup", code: "CH3", name: "Supervised learning: regression and classification", sess: "Chapter 3 · Week 3", lec: "MHM", src: "Lecture 3 Week3 - Regression & Classification.pdf + Lecture 3 labs", c: "--c-rpa",
    one: "Learn from labelled data. <b>Regression predicts a continuous value; classification predicts a discrete class.</b> Judge a classifier with the confusion matrix.",
    outcome: "Differentiate between different machine learning algorithms: explain and discuss each algorithm once implemented." },
  { id: "ens", code: "CH4", name: "Ensemble learning: bagging, boosting, random forest", sess: "Chapter 4 · Week 4", lec: "MHM", src: "Lecture 4 Week 4 - Ensemble learning.pdf + practical demos", c: "--c-nlp",
    one: "<b>Combine many models into one stronger model.</b> Bagging trains in parallel and cuts variance; boosting trains in sequence and cuts bias and variance.",
    outcome: "Differentiate between different machine learning algorithms (boosting techniques)." },
  { id: "uns", code: "CH5", name: "Unsupervised learning: clustering and PCA", sess: "Chapter 5 · Week 5", lec: "MHM", src: "Lecture 5 + week 5 part a (K-means) + part b (PCA) + Week 5 Practical", c: "--c-asr",
    one: "No labels. The algorithm <b>finds hidden structure</b>: groups (clustering, K-means), fewer dimensions (PCA) and anomalies.",
    outcome: "Explain the difference between supervised and unsupervised learning; build models using Python." },
  { id: "hmm", code: "CH6", name: "Hidden Markov models and Bayesian networks", sess: "Chapter 6 · Week 6", lec: "MHM", src: "Lecture 6 Week6 - hidden markov model.pdf + practicals 1 and 2", c: "--c-ca",
    one: "An HMM links <b>a sequence of observations to a sequence of hidden states</b> using transition and emission probabilities.",
    outcome: "Differentiate between different machine learning algorithms (Hidden Markov models; Bayesian networks)." },
  { id: "ann", code: "CH7", name: "Artificial neural networks", sess: "Chapter 7 · Week 7", lec: "MHM", src: "Lecture 7 Week7_lecture.pdf + Week 7 Practical", c: "--c-cv",
    one: "Layers of artificial neurons. Each neuron takes a <b>weighted sum of its inputs and passes it through an activation function</b>; training adjusts the weights.",
    outcome: "Explain what neural networks and deep learning are, and why they are important in today's AI field." },
  { id: "dl", code: "CH8", name: "Deep learning 1: perceptron, MLP, backpropagation", sess: "Chapter 8 · Week 8", lec: "MHM", src: "Lecture 8 Week8 DNNs - part 1.pdf + labs", c: "--c-cld",
    one: "From one perceptron to a multi-layer network trained by <b>gradient descent and backpropagation</b>, with the right activation function.",
    outcome: "Explain the concepts of deep learning, activation functions and regularisation." },
  { id: "cnn", code: "CH9", name: "Deep learning 2: cross-entropy and CNNs", sess: "Chapter 9 · Week 9", lec: "MHM", src: "Week9_Deep learning Part 2 - CNNs.pdf", c: "--c-lab",
    one: "Better loss (<b>cross-entropy</b>) and the network that excels at images: <b>convolution → pooling → fully connected</b>.",
    outcome: "Apply deep learning on case studies / problems." },
  { id: "llm", code: "CH10", name: "Large language models and generative AI", sess: "Chapter 10 · Week 10", lec: "MHM", src: "Week10_intro to LLMs.pdf", c: "--c-paper",
    one: "Very large Transformer networks trained with <b>self-supervised learning to predict the next token</b>, then used zero-shot or fine-tuned for many tasks.",
    outcome: "Explain what neural networks and deep learning are, and why they are important in today's AI field (LLM, Generative AI)." }
];

const THEORY = {};
const CARDS = {};

/* ------------------------------------------------------------------ CH1 */
THEORY.intro = [
{ t: "What machine learning is", src: "Lecture 1, slides 6–8", h: `
${TB(["Source", "Definition"], [
 ["Arthur Samuel (1958)", "\"Field of study that gives computers the <b>ability to learn without being explicitly programmed</b>.\""],
 ["Herbert Simon", "\"Learning is any process by which a system <b>improves performance from experience</b>.\""],
 ["Lecture", "Computer programs that <b>automatically improve their performance through experience</b>. A branch of AI concerned with systems that can <b>learn from data</b>."],
 ["Lecture", "A set of techniques that can learn from observational data and <b>make predictions</b> based on it. Programming computers to <b>optimize a performance criterion using example data or past experience</b>."]])}
<p>Slide quiz: ML is <b>not</b> Skynet, manufacturing robots, or programs with lots of if-then rules. It is <b>enabling a system to automatically learn and improve from experience/data without being explicitly programmed</b>.</p>` },
{ t: "The concept of learning: T, P, E", src: "Lecture 1, slides 21–22", h: `
${FX("Learning = improving over <b>task T</b>, with respect to <b>performance measure P</b>, based on <b>experience E</b>")}
${TB(["", "Spam filter example"], [["T (task)", "Identify spam emails"], ["P (performance)", "% of spam emails filtered; % of ham (non-spam) emails incorrectly filtered out"], ["E (experience)", "A dataset of emails labelled by users"]])}
${TIP("Any \"describe the learning problem\" question: write the three letters T, P, E and fill them with the scenario's words.")}` },
{ t: "Why machine learning, and why now", src: "Lecture 1, slides 12–19", h: `
<p><b>ML is great for:</b></p>
${UL(["Complex problems with <b>no algorithmic solution</b>; hand-crafted rules would need a huge number of rules and exceptions.", "Replacing <b>long lists of hand-tuned rules</b>.", "Systems that <b>adapt to changing environments</b>.", "Helping humans learn and decide (<b>data mining</b>)."])}
<p><b>Learning is used when:</b></p>
${TB(["Situation", "Example"], [["Human expertise does not exist", "Navigating on Mars"], ["Humans cannot explain their expertise", "Speech recognition"], ["The solution changes over time (<b>concept drift</b>)", "Fraud detection, weather prediction, customer behaviour"], ["The solution must be adapted to particular cases", "User biometrics"]])}
<p>There is <b>no need to \"learn\" to calculate payroll</b>: a fixed formula exists.</p>
<p><b>Why now?</b> (1) Flood of available <b>data</b> (Internet, IoT). (2) Increasing <b>computational power</b>: cloud, GPUs, CPUs, TPUs, HPC. (3) Progress in <b>algorithms and theory</b>. (4) Increasing <b>support from industry</b> (IBM Watson, TensorFlow, cloud ML).</p>` },
{ t: "The three learning paradigms", src: "Lecture 1, slides 43–69", h: `
${TB(["", "Supervised", "Unsupervised", "Reinforcement"], [
 ["Data", "<b>Labelled</b> examples: the data comes with the \"correct\" answers", "<b>No labels</b>: only the observations", "Sequences of states/actions with a <b>reward</b> after completing the sequence"],
 ["Goal", "Learn a model that predicts the label of new examples", "Make sense of the data: find latent variables / hidden structure", "Learn which action to take in each state"],
 ["Types", "Classification, regression, ranking", "Clustering, dimensionality reduction, anomaly detection", ""],
 ["Examples", "Spam detection, digit recognition, used-car price", "Customer segmentation, image compression, text mining", "Backgammon, robot goalkeeper, robot walking on unknown terrain"]])}
${TB(["Supervised task", "Label", "Examples"], [["<b>Classification</b>", "A finite set of labels (apple / banana)", "Low-risk vs high-risk customers, digit recognition, face recognition, spam, medical diagnosis, biometrics"], ["<b>Regression</b>", "Real-valued (−4.5, 10.1)", "Price of a used car (y = w·x + w0), stock value, steering angle, weather over time"], ["<b>Ranking</b>", "A ranking (1, 4, 2, 3)", "Rank web pages for a query, Netflix \"My List\", flight search"]])}
${REM(["Robot walking in unknown terrains → <b>reinforcement learning</b>.", "Face recognition → <b>supervised learning</b> (faces come with names).", "Unsupervised results depend on the <b>similarity measure</b> used."])}` },
{ t: "Applications, data and the ML process", src: "Lecture 1, slides 20–42, 70–73", h: `
<p><b>Applications:</b> search engines, movie recommendation, market basket analysis, machine translation (with OCR), biometrics (iris, fingerprint, voice, face, gait, signature), computer-aided diagnosis, forecasting prices, fraud detection, brain-computer interface, bio-informatics, transportation (driverless cars, traffic anomalies), anomaly detection in nuclear plants, network intrusion detection.</p>
<p><b>Data types:</b> numerical, text, speech, images, videos, sensor data, EEG signals.</p>
<h3>The ML process: customer churn example</h3>
${FLOW([["1. Get data", "set-top boxes, web logs, transactions"], ["2. Explore + fit models", "on past or real-time data"], ["3. Apply + validate", "until predictions are accurate"], ["4. Identify", "customers likely to churn"], ["5. Act", "escalate to business operations"]])}
<p><b>Challenges:</b> size and dimensionality of the data; splitting into training and test sets; is the data linearly separable; computational efficiency (model building vs real-time prediction); online vs batch learning; prediction performance vs speed; <b>interpretability</b> vs \"just work well\".</p>` }
];
CARDS.intro = [["Machine learning (Samuel)", "Giving computers the ability to learn without being explicitly programmed."], ["T, P, E", "Improve at task T, measured by performance P, from experience E."], ["Supervised learning", "Learning from labelled examples to predict labels of new ones."], ["Unsupervised learning", "No labels: find hidden structure in the observations."], ["Reinforcement learning", "Learn actions from rewards given after sequences of states."], ["Classification", "Supervised task with a finite set of labels."], ["Regression", "Supervised task where the label is real-valued."], ["Ranking", "Supervised task where the label is an ordering."], ["Concept drift", "The solution changes over time, e.g. fraud patterns."], ["Why now?", "Data flood, computing power, better algorithms, industry support."], ["Churn", "Customers leaving; classic predictive-analytics problem."], ["Interpretability", "Being able to explain why the model predicts what it does."]];

/* ------------------------------------------------------------------ CH2 */
THEORY.py = [
{ t: "Why Python, and the main libraries", src: "Lecture 2, slides 3–13", h: `
<p><b>Why Python:</b> open source with community support; easy to understand; multipurpose (structured, object-oriented, functional); extensive packages for ML and data science; good for collaboration. Install individually or use the pre-packaged distribution <b>Anaconda</b>.</p>
${TB(["Tool", "What it is for"], [
 ["<b>Jupyter Notebook</b>", "Arrange code, images, text and output step by step; document the thought process; capture results; share work with peers."],
 ["<b>NumPy</b>", "<b>Numerical Python</b>: a library for working with <b>arrays</b>; functions for linear algebra, Fourier transform and matrices. <code>import numpy as np</code>"],
 ["<b>pandas</b>", "Data <b>manipulation, wrangling and analysis</b>: load, prepare, manipulate, model, analyze."],
 ["<b>scikit-learn</b>", "The most useful and robust ML library: classification, regression, clustering and dimensionality reduction through a consistent interface. Built on <b>NumPy, SciPy and Matplotlib</b>."]])}
${TB(["pandas structure", "Dimensions", "Data"], [["<b>Series</b>", "1-D", "Homogeneous; a one-dimensional ndarray with axis labels"], ["<b>DataFrame</b>", "2-D", "Heterogeneous; tabular data; the most useful structure"], ["<b>Panel</b>", "3-D", "Heterogeneous; a container of DataFrames"]])}
${CODE(`import pandas as pd
import numpy as np
s  = pd.Series(np.array(['a','b','c','d']))                      # 1-D
df = pd.DataFrame([['Alex',10],['Bob',12],['Clarke',13]],
                  columns=['Name','Age'])                         # 2-D table`)}` },
{ t: "Loading, describing and visualising data", src: "Lecture 2, slides 14–18 + LoadData / ViewData notebooks", h: `
${UL(["<b>CSV files:</b> with a header, column names are assigned automatically; without a header you must assign them. Comments use <b>#</b>. The standard delimiter is the <b>comma</b>; the default quote character is the <b>double quotation mark</b>.",
 "<b>Understanding the data:</b> look at the header, rows (<code>head</code>), shape, a statistical summary (<code>describe</code>), <b>correlation</b> between attributes and <b>skew</b> of each attribute.",
 "<b>Univariate</b> methods look at <b>one variable at a time</b>; <b>multivariate</b> methods look at two or more to explore relationships."])}
${TB(["Univariate plots", "Multivariate plots"], [["Histogram, density plot, box-and-whisker plot", "Correlation matrix plot, scatter matrix plot"]])}
<p>Lab datasets: <b>iris.csv</b> and <b>pima-indians-diabetes.csv</b>.</p>` },
{ t: "Data pre-processing (most examined part of this chapter)", src: "Lecture 2, slides 19–24", h: `
<p>Pre-processing <b>converts the selected data into a form we can feed to ML algorithms</b>. It is the most important task after selecting the raw data.</p>
${TB(["Technique", "What it does", "scikit-learn class"], [
 ["<b>Rescaling</b>", "Puts attributes on the same scale, generally the range <b>0 to 1</b>.", "<code>MinMaxScaler</code>"],
 ["<b>Normalisation</b>", "Rescales <b>each row</b> to have a length of 1. Useful for <b>sparse</b> data with many zeros.", "<code>Normalizer</code>"],
 ["L1 normalisation", "In each row the <b>sum of absolute values</b> is 1. Also called Least Absolute Deviations.", "<code>Normalizer(norm='l1')</code>"],
 ["L2 normalisation", "In each row the <b>sum of squares</b> is 1. Also called least squares.", "<code>Normalizer(norm='l2')</code>"],
 ["<b>Binarization</b>", "Uses a <b>threshold</b>: values above become 1, values below become 0.", "<code>Binarizer</code>"],
 ["<b>Standardization</b>", "Transforms attributes to a standard Gaussian distribution with <b>mean 0 and standard deviation 1</b>. Useful for linear and logistic regression.", "<code>StandardScaler</code>"],
 ["<b>Label encoding</b>", "Converts <b>word labels into number labels</b>, which most sklearn functions expect.", "<code>LabelEncoder</code>"]])}
${FX("Min-max: x' = (x − min) ÷ (max − min) &nbsp;&nbsp;&nbsp; Standardization: z = (x − mean) ÷ standard deviation")}
<p><b>Worked example:</b> ages 20, 30, 40, 60. Min-max of 30 = (30 − 20) ÷ (60 − 20) = <b>0.25</b>. Mean = 37.5.</p>` },
{ t: "Feature selection and the first model", src: "Lecture 2, slides 25–26 + FeatureExtraction / ClassificationExample notebooks", h: `
${UL(["<b>Model performance is directly proportional to the data features</b> used to train it. Irrelevant features hurt performance; relevant features increase accuracy, especially for linear and logistic regression.",
 "<b>Univariate selection:</b> use statistical tests to select the features with the strongest relationship with the prediction variable.",
 "<b>Recursive Feature Elimination (RFE):</b> e.g. RFE with logistic regression to select the best attributes."])}
<h3>The standard scikit-learn workflow</h3>
${FLOW(["Load data", "Split X and y", "train_test_split", "Scale / encode", "model.fit(X_train, y_train)", "model.predict(X_test)", "Evaluate"])}
${CODE(`from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
from sklearn.preprocessing import StandardScaler
sc = StandardScaler()
X_train = sc.fit_transform(X_train)     # learn mean and SD on the training set
X_test  = sc.transform(X_test)          # reuse them on the test set (no fitting on test data)`)}
${TRAP("Calling <code>fit_transform</code> on the test set. The scaler must be <b>fitted on the training set only</b>, then <code>transform</code> is applied to the test set, otherwise information leaks from the test data.")}` }
];
CARDS.py = [["NumPy", "Numerical Python: arrays, linear algebra, matrices."], ["pandas", "Data manipulation, wrangling and analysis."], ["scikit-learn", "ML library built on NumPy, SciPy and Matplotlib."], ["Series", "1-D labelled array with homogeneous data."], ["DataFrame", "2-D table that can hold heterogeneous data."], ["MinMaxScaler", "Rescales attributes into the range 0 to 1."], ["Normalizer", "Rescales each row to length 1; good for sparse data."], ["Standardization", "Mean 0 and standard deviation 1 (StandardScaler)."], ["Binarization", "Above the threshold → 1, below → 0."], ["LabelEncoder", "Turns word labels into number labels."], ["Univariate", "Looks at one variable at a time."], ["RFE", "Recursive Feature Elimination: keeps the best attributes."]];

/* ------------------------------------------------------------------ CH3 */
THEORY.sup = [
{ t: "Core terms: dataset, generalization, fitting, capacity", src: "Lecture 3, slides 4–6", h: `
${TB(["Term", "Meaning"], [
 ["Dataset / sample / feature", "A set of data; each piece is a <b>sample (instance)</b>; an attribute describing a sample is a <b>feature</b>."],
 ["Training set", "Data used in the training process. Learning a model from data is called learning (training)."],
 ["Test set", "Data used to test: using the learnt model for prediction."],
 ["Generalization capability", "The ability to <b>perform well on new samples</b>, not just those the model was trained on."],
 ["Training error", "Error of the model on the training set."],
 ["Generalization error", "Error on new samples. We prefer a model with a smaller generalization error."],
 ["<b>Underfitting</b>", "The <b>training error is too large</b>."],
 ["<b>Overfitting</b>", "<b>Training error is small but generalization error is large</b> (weak generalization)."],
 ["Capacity", "The ability to fit a wide variety of functions. Low capacity → underfitting. Capacity higher than the task needs → overfitting."]])}` },
{ t: "Linear regression", src: "Lecture 3, slides 7–23", h: `
<p><b>Regression</b> predicts a <b>continuous quantity</b> (weight, cost, sale price). Applications: house prices, sales forecasting, stock prices, weather, disease progression, energy consumption.</p>
${FX("Simple: y = p0 + p1·x &nbsp;&nbsp;&nbsp; Multiple: Y = p0 + p1·X1 + p2·X2 + … + pn·Xn")}
${UL(["<b>p0 = bias</b>, also called the <b>intercept</b>: where the line crosses the y axis.", "<b>p1 = slope</b>: how x correlates with y.", "<b>Target:</b> the line within a proper distance from all points. <b>Error</b> = the aggregated distance between the data points and the line. The best line has the <b>minimum error</b>.", "<b>Ordinary least squares:</b> the best line gives the smallest sum of squared differences between the actual y and the predicted ŷ.", "With more than one input the line becomes a <b>plane or hyper-plane</b>."])}
${FX("Squared error (cost) function: J(P) = (1 ÷ (2m)) × Σ (h(xᵢ) − yᵢ)² &nbsp;&nbsp; m = number of samples, h(xᵢ) = prediction, yᵢ = actual")}
<p><b>Stochastic gradient descent</b> minimises J: in each iteration a training instance is shown to the model, a prediction is made, the error is calculated and the weights are updated to reduce the error for the next prediction.</p>
<p><b>Worked example:</b> points (1, 3), (2, 5), (3, 7) and the line ŷ = 1 + 2x. Predictions 3, 5, 7: every error is 0, so J = 0. With ŷ = 2x: predictions 2, 4, 6; errors −1, −1, −1; J = (1 ÷ 6) × 3 = <b>0.5</b>.</p>
${CODE(`from sklearn.linear_model import LinearRegression
regressor = LinearRegression()          # create the model object
regressor.fit(X_train, y_train)         # learn p0 and p1 from the training set
y_pred = regressor.predict(X_test)      # predict the test set`)}
<p><b>Dummy variable trap</b> (multiple regression): one-hot encoding a category creates duplicated information; the libraries handle it by selecting the required variables. Encode with <code>OneHotEncoder</code> inside a <code>ColumnTransformer</code>.</p>` },
{ t: "Other regression models and their pros and cons", src: "Lecture 3, slides 24–33 + 001 Regression labs", h: `
${TB(["Model", "Concept", "Pros", "Cons"], [
 ["Linear regression", "Straight line / plane", "Works on any size of dataset; gives information about relevance of features", "The linear regression assumptions"],
 ["Polynomial regression", "nth-degree polynomial; <b>still linear regression</b> because it is linear in the coefficients; sensitive to outliers", "Works on any size of dataset; very good on non-linear problems", "Need to choose the right polynomial degree for a good bias/variance trade-off"],
 ["SVR", "A tube instead of a line: the <b>ε-insensitive tube</b>, allowing a margin of error", "Easily adaptable; very good on non-linear problems; not biased by outliers", "<b>Feature scaling is compulsory</b>; less well known; harder to understand"],
 ["Decision tree regression", "Splits the data into smaller and smaller subsets: decision nodes and leaf nodes", "Interpretable; <b>no feature scaling needed</b>; linear and non-linear problems", "Poor results on small datasets; overfitting occurs easily"],
 ["Random forest regression", "Ensemble: many decision trees; output = <b>mean</b> of the trees' predictions", "Powerful and accurate; good on many problems", "No interpretability; overfitting can occur; need to choose the number of trees"]])}
${CODE(`from sklearn.preprocessing import PolynomialFeatures
poly_reg = PolynomialFeatures(degree = 4)        # nth degree
X_poly = poly_reg.fit_transform(X)

from sklearn.svm import SVR
regressor = SVR(kernel = 'rbf')                  # Radial Basis Function kernel; scale X and y first
sc_y.inverse_transform(regressor.predict(sc_X.transform([[6.5]])))   # undo the scaling

from sklearn.ensemble import RandomForestRegressor
regressor = RandomForestRegressor(n_estimators = 10, random_state = 0)   # n_estimators = number of trees`)}` },
{ t: "Classification and logistic regression", src: "Lecture 3, slides 36–41, 52", h: `
<p><b>Classification</b> predicts a <b>discrete class label</b> (tumour or not tumour). <b>Logistic regression</b> is a supervised classification algorithm despite its name: the output variable is a category.</p>
${FX("Sigmoid (logistic) function: Y = 1 ÷ (1 + e^(−z)) = e^z ÷ (1 + e^z), with z = p0 + p1·X")}
${UL(["The sigmoid is an <b>S-shaped curve</b> that <b>squeezes any real input into the range 0 to 1</b>.", "The output is read as the probability of class 1. If the output is 0.77 it is closer to 1, so the predicted class is 1 (threshold 0.5)."])}
<p><b>Lecture example:</b> predict gender from height with p0 = −120, p1 = 0.5 (class 0 = female, class 1 = male). For height 150: z = −120 + 0.5 × 150 = <b>−45</b>, so Y = e^(−45) ÷ (1 + e^(−45)) ≈ <b>0</b>: P(male | height = 150) is 0, predict female. (The value 0.0000454 printed on the slide equals the sigmoid of −10.)</p>
<p><b>Second example:</b> height 244: z = −120 + 122 = 2; Y = 1 ÷ (1 + e^(−2)) = <b>0.881</b>: predict male.</p>` },
{ t: "Confusion matrix and performance metrics", src: "Lecture 3, slides 42–51", h: `
${TB(["", "Predicted Yes", "Predicted No", "Total"], [["<b>Actual Yes</b>", "TP (true positive)", "FN (false negative)", "P"], ["<b>Actual No</b>", "FP (false positive)", "TN (true negative)", "N"]])}
<p>We want the <b>diagonal to be heavy</b> and the off-diagonal to be light. The matrix captures everything about the classifier, but it is not a single number.</p>
${TB(["Measure", "Formula"], [["Accuracy (correct classification rate)", "(TP + TN) ÷ (P + N)"], ["Error rate", "(FP + FN) ÷ (P + N)"], ["Sensitivity, true positive rate, <b>recall</b>", "TP ÷ P = TP ÷ (TP + FN)"], ["Specificity, true negative rate", "TN ÷ N = TN ÷ (TN + FP)"], ["<b>Precision</b>", "TP ÷ (TP + FP)"], ["<b>F score</b> (harmonic mean)", "2 × precision × recall ÷ (precision + recall)"]])}
<h3>The lecture's cat example</h3>
<p>200 test images: 170 contain cats, 30 do not. The model says 160 contain cats and 40 do not.</p>
${TB(["", "Predicted cat", "Predicted not cat", "Total"], [["Actual cat", "<b>140</b> (TP)", "30 (FN)", "170"], ["Actual not cat", "20 (FP)", "<b>10</b> (TN)", "30"], ["Total", "160", "40", "200"]])}
${UL(["Precision = 140 ÷ (140 + 20) = <b>87.5%</b>", "Recall = 140 ÷ 170 = <b>82.4%</b>", "Accuracy = (140 + 10) ÷ 200 = <b>75%</b>", "Specificity = 10 ÷ 30 = 33.3%.  Error rate = 25%.  F score = 2 × 0.875 × 0.824 ÷ (0.875 + 0.824) = 0.848"])}
${CODE(`from sklearn.metrics import confusion_matrix, accuracy_score
cm = confusion_matrix(y_test, y_pred)
accuracy_score(y_test, y_pred)`)}` },
{ t: "SVM and the other classifiers", src: "Lecture 3, slides 53–57 + 002 Classification labs", h: `
<p><b>Support Vector Machine:</b> find a <b>separating hyperplane</b> between positive and negative examples. It is a <b>\"large margin classifier\"</b>: it seeks the hyperplane with the <b>largest margin</b>, i.e. the largest distance to the nearest sample points (the support vectors). Many lines may separate the data, but only one is optimal.</p>
${TB(["Classifier", "Idea", "Pros", "Cons"], [
 ["Logistic regression", "Sigmoid of a linear combination", "Probabilistic; information about significance of features", "The logistic regression assumptions"],
 ["K-NN", "Class of the k nearest neighbours", "Simple to understand, fast and efficient", "Need to choose the number of neighbours k"],
 ["SVM", "Largest-margin hyperplane", "Performant, not biased by outliers, not sensitive to overfitting", "Not appropriate for non-linear problems; not best for many features"],
 ["Kernel SVM", "Kernel (e.g. RBF) maps data so a non-linear boundary becomes possible", "High performance on non-linear problems; not biased by outliers", "Not best for a large number of features; more complex"],
 ["Naive Bayes", "Bayes' theorem assuming independent features", "Efficient, not biased by outliers, works on non-linear problems, probabilistic", "Assumes features have the same statistical relevance"],
 ["Decision tree", "Tree of feature tests", "Interpretable; no feature scaling; linear and non-linear", "Poor on small datasets; overfits easily"],
 ["Random forest", "Many trees, majority vote", "Powerful and accurate", "No interpretability; overfitting possible; choose number of trees"]])}
<p>The classification labs all use <b>Social_Network_Ads.csv</b> (age and estimated salary → purchased or not), with feature scaling and a confusion matrix.</p>` }
];
CARDS.sup = [["Regression", "Predicting a continuous quantity."], ["Classification", "Predicting a discrete class label."], ["Overfitting", "Small training error, large generalization error."], ["Underfitting", "Training error is too large."], ["Intercept (p0)", "The bias: where the line crosses the y axis."], ["Sigmoid", "S-shaped function squeezing inputs into 0 to 1."], ["Precision", "TP ÷ (TP + FP)."], ["Recall", "TP ÷ (TP + FN); also sensitivity."], ["Accuracy", "(TP + TN) ÷ all predictions."], ["F score", "Harmonic mean of precision and recall."], ["SVM", "Large margin classifier: hyperplane with the largest margin."], ["ε-insensitive tube", "The margin of error allowed by SVR."]];

/* ------------------------------------------------------------------ CH4 */
THEORY.ens = [
{ t: "What ensemble learning is and why it works", src: "Lecture 4, slides 3–8", h: `
<p><b>Ensemble methods combine multiple models to improve overall prediction accuracy and model stability</b>, like a panel of experts deciding better together than any one expert. Each model predicts; the predictions are combined by <b>averaging or voting</b>.</p>
${TB(["Why use it", "Explanation"], [["Improved performance", "Ensembles reduce errors, especially variance and sometimes bias. Winning Kaggle solutions often use them."], ["Increased robustness", "The errors of one weak learner have less impact: more stable predictions."], ["Flexibility", "<b>Homogeneous</b> ensembles use the same type of model; <b>heterogeneous</b> ensembles use different models."]])}
<h3>Bias-variance trade-off</h3>
${UL(["<b>Bias:</b> the model is too simple to capture the data (<b>underfitting</b>).", "<b>Variance:</b> the model is too sensitive to the training data (<b>overfitting</b>).", "A good model finds the best trade-off for optimal generalization."])}
${TB(["Type", "How models are trained", "Key idea", "Examples"], [
 ["<b>Bagging</b> (Bootstrap Aggregating)", "On different bootstrap samples of the data, <b>in parallel, independently</b>; combined by averaging or voting", "Reduces <b>variance</b>", "Random Forest"],
 ["<b>Boosting</b>", "<b>Sequentially</b>: each model corrects the errors of the previous one; weighted by accuracy", "Reduces <b>both bias and variance</b>", "AdaBoost, Gradient Boosting, XGBoost"],
 ["<b>Stacking</b>", "Predictions of several models become input features for a <b>meta-model</b>", "Learns the best way to combine base models", "Decision trees + SVM + neural networks together"]])}` },
{ t: "Bagging and out-of-bag error", src: "Lecture 4, slides 9–14", h: `
${FLOW([["Training data", ""], ["Bootstrap samples", "random subsets, drawn with replacement"], ["Base learners", "one model per sample, trained in parallel"], ["Aggregate", "vote (classification) or average (regression)"]])}
${UL(["A single high-variance model such as a decision tree easily overfits. Bagged models do not overfit the same points, and combining them <b>smooths out the fluctuations</b>.",
 "<b>Out-of-bag (OOB) error:</b> each bootstrap sample leaves out <b>about 1/3 of the data points</b>. Those out-of-bag points are used to test the trees. OOB error = average prediction error on them across all trees.",
 "OOB estimates the generalization error <b>without a separate validation set and without cross-validation</b>, saving computation."])}
<p><b>Advantages of bagging:</b> reduces overfitting; decreases variance; improves stability; handles high variability (decision trees); <b>parallelizable</b>; easy to understand and implement; good with noisy data; helps with imbalanced data.</p>` },
{ t: "Random forest", src: "Lecture 4, slides 16–17", h: `
${UL(["A <b>bagging technique specifically designed for decision trees</b>.", "Uses <b>bootstrap sampling</b> to give each tree a random subset of the data.", "Adds a second layer of randomness: a <b>random subset of features at each split</b>. This makes the trees more diverse and further reduces overfitting.", "Final prediction: <b>majority voting</b> for classification, <b>averaging</b> for regression."])}
${REM(["Random forest = bagging + random feature selection at each split."])}` },
{ t: "Boosting: AdaBoost, Gradient Boosting, XGBoost", src: "Lecture 4, slides 19–29 + AdaBoost and XGBoost demos", h: `
${TB(["", "Bagging", "Boosting"], [["Training", "Independent, in parallel", "Sequential: each model learns from the previous errors"], ["Data", "Different random subsets", "Focus on the mistakes of prior models"], ["Combination", "Simple averaging / voting", "Weights assigned based on accuracy"], ["Reduces", "Variance", "Bias and variance"]])}
${TB(["Algorithm", "Key facts"], [
 ["<b>AdaBoost</b>", "<b>Adaptive Boosting</b>. Combines multiple <b>weak or base learners</b> (e.g. decision trees) into a strong learner. Used for classification and regression."],
 ["<b>Gradient Boosting</b>", "For regression and classification; popular for handling complex relationships and protecting against overfitting. Each new tree fits the remaining errors."],
 ["<b>XGBoost</b>", "<b>Extreme Gradient Boosting</b>: a scalable, distributed gradient-boosted decision tree (GBDT) library with <b>parallel tree boosting</b>; leading library for regression, classification and ranking."]])}
<p>Lab demos: bagging on synthetic data and on iris (single tree vs bagging ensemble); AdaBoost on iris; <b>XGBoost on the breast cancer dataset</b>; bagging for diabetes prediction. Research paper: Liew et al. (2021), XGBoost for breast cancer classification.</p>
${CODE(`from sklearn.ensemble import BaggingClassifier, RandomForestClassifier, AdaBoostClassifier
from sklearn.tree import DecisionTreeClassifier
bag = BaggingClassifier(DecisionTreeClassifier(), n_estimators=50, oob_score=True)
ada = AdaBoostClassifier(DecisionTreeClassifier(max_depth=1), n_estimators=50)   # depth-1 trees = stumps
from xgboost import XGBClassifier
xgb = XGBClassifier()`)}` }
];
CARDS.ens = [["Ensemble learning", "Combining multiple models for better accuracy and stability."], ["Bagging", "Bootstrap Aggregating: parallel models on bootstrap samples; cuts variance."], ["Boosting", "Sequential models, each correcting the previous errors."], ["Stacking", "A meta-model learns how to combine base models."], ["Bootstrap sample", "Random subset of the data drawn with replacement."], ["OOB error", "Error on the ~1/3 of points left out of each bootstrap sample."], ["Random forest", "Bagged decision trees + random features at each split."], ["AdaBoost", "Adaptive Boosting of weak learners into a strong one."], ["XGBoost", "Extreme Gradient Boosting; parallel tree boosting."], ["Bias", "Model too simple: underfitting."], ["Variance", "Model too sensitive to training data: overfitting."], ["Weak learner", "A simple model only slightly better than guessing."]];

/* ------------------------------------------------------------------ CH5 */
THEORY.uns = [
{ t: "What unsupervised learning is and where it is used", src: "Lecture 5, slides 3–12", h: `
<p>The model is trained on data <b>without explicit labels or predefined outcomes</b>. It relies only on input features X, with no target Y, and <b>finds hidden structures, patterns or groupings</b>.</p>
${TB(["Application", "Example"], [["Dimensionality reduction", "Gene expression data with thousands of values per patient reduced by PCA for visualisation"], ["Customer segmentation (clustering)", "Amazon or Netflix group users by purchasing or viewing behaviour"], ["Image compression and denoising", "JPEG compression uses clustering to reduce the number of colours"], ["Document clustering and topic modelling", "Google News groups related articles under common topics"], ["Anomaly detection", "Banks flag unusual credit-card transactions (fraud)"]])}
<p><b>Three main types:</b> clustering, dimensionality reduction, anomaly detection.</p>` },
{ t: "Clustering and its quality", src: "Lecture 5, slides 13–15", h: `
<p><b>Clustering</b> groups objects so that those in the same cluster are <b>more similar to each other</b> than to those in other clusters. It needs: a clustering algorithm (partitional, hierarchical…), a <b>distance (similarity) function</b>, and a measure of quality.</p>
${UL(["<b>Inter-cluster distance</b> (between clusters) should be <b>maximized</b>.", "<b>Intra-cluster distance</b> (inside a cluster) should be <b>minimized</b>.", "<b>Inertia</b> measures how well the clusters are defined (sum of squared distances to centroids); the <b>silhouette score</b> evaluates how close each sample is to its own cluster compared with other clusters."])}
<p><b>Common algorithms:</b> K-Means, Hierarchical clustering, DBSCAN (Density-Based Spatial Clustering of Applications with Noise).</p>
${NOTE("The catalogue names <b>agglomerative and divisive</b> clustering, which the slides only list under \"hierarchical\". Standard definitions: <b>Agglomerative</b> = bottom-up: every point starts as its own cluster and the two closest clusters are merged repeatedly. <b>Divisive</b> = top-down: all points start in one cluster which is split repeatedly. The result is drawn as a <b>dendrogram</b>, and k does not have to be chosen in advance.")}` },
{ t: "K-means, step by step", src: "week 5 part a (K-means) + Week 5 Practical", h: `
<p>K-means is a <b>partitional</b> clustering algorithm. It partitions the data into <b>k clusters</b>, each with a centre called the <b>centroid</b>. <b>k is specified by the user.</b></p>
${OL(["Randomly choose k data points (<b>seeds</b>) as the initial centroids.", "<b>Assign</b> each data point to the closest centroid.", "<b>Re-compute</b> the centroids using the current cluster memberships (the mean of the points).", "If the convergence criterion is not met, go back to step 2."])}
<p><b>Stopping criteria:</b> no (or minimum) re-assignment of points; no (or minimum) change of centroids; minimum decrease in the <b>sum of squared error (SSE)</b>.</p>
${FX("Centroid: m = (1 ÷ |C|) × Σ x &nbsp;&nbsp;&nbsp; Euclidean distance: d = √((x₁ − m₁)² + (x₂ − m₂)²)")}
${TB(["Strengths", "Weaknesses"], [["Simple to understand and implement", "The user must <b>specify k</b>"], ["Efficient: <b>O(tkn)</b> (t iterations, k clusters, n points); considered linear", "<b>Sensitive to outliers</b>"], ["The most popular clustering algorithm", "<b>Sensitive to the initial seeds</b>"], ["", "Ends at a <b>local optimum</b> when SSE is used"]])}
<p><b>Dealing with outliers:</b> remove points much further from the centroids than the others (monitor them over a few iterations first), or use <b>random sampling</b> so an outlier is unlikely to be chosen.</p>
<h3>Worked example (k = 2)</h3>
<p>Points A(1,1), B(2,1), C(4,3), D(5,4). Seeds: c1 = A(1,1), c2 = B(2,1).</p>
${TB(["Point", "Distance to c1 (1,1)", "Distance to c2 (2,1)", "Cluster"], [["A (1,1)", "0", "1", "1"], ["B (2,1)", "1", "0", "2"], ["C (4,3)", "√(9+4) = 3.61", "√(4+4) = 2.83", "2"], ["D (5,4)", "√(16+9) = 5", "√(9+9) = 4.24", "2"]])}
<p>New centroids: c1 = (1,1); c2 = mean of B, C, D = ((2+4+5)÷3, (1+3+4)÷3) = <b>(3.67, 2.67)</b>. Next pass: B is now closer to c1 (distance 1 vs 2.36), so clusters become {A, B} and {C, D} with centroids (1.5, 1) and (4.5, 3.5). Nothing changes after that: converged.</p>
${CODE(`from sklearn.cluster import KMeans
X = np.array([[1, 2], [1, 4], [1, 0], [10, 2], [10, 4], [10, 0]])
kmeans = KMeans(n_clusters=2, random_state=0).fit(X)
kmeans.labels_                         # array([1, 1, 1, 0, 0, 0])
kmeans.predict([[0, 0], [12, 3]])      # array([1, 0])
kmeans.cluster_centers_                # [[10., 2.], [1., 2.]]`)}` },
{ t: "Dimensionality reduction and PCA", src: "Lecture 5, slides 17–19 + week 5 part b (PCA)", h: `
<p><b>Dimensionality reduction</b> reduces the number of input features while keeping as much information as possible. <b>Curse of dimensionality:</b> as features increase, the volume of the space grows exponentially, making meaningful patterns hard to find. Techniques: <b>PCA</b>, t-SNE, autoencoders.</p>
<p><b>Why reduce?</b> Less computation (time complexity); fewer parameters (space complexity); saves the cost of acquiring features; simpler models are more robust; easier to interpret; <b>visualisation</b> in 2 or 3 dimensions.</p>
<p><b>PCA</b> transforms the data into a new coordinate system so that the <b>greatest variance is captured in the first few principal components</b>.</p>
${FX("z = Wᵀ(x − m) &nbsp;&nbsp; W = eigenvectors of the covariance matrix, m = sample mean")}
${UL(["In lay terms: PCA <b>centres the data at the origin and rotates the axes</b>.", "Objectives: <b>reduce dimensionality</b>; <b>maximize variance</b>; produce <b>uncorrelated (orthogonal) components</b>.", "Durham and Munich temperatures: z1 explains <b>83%</b> of the variance. Durham and Newcastle: z1 explains <b>99.4%</b>, so axis 2 is treated as noise and the data is reduced from 2-D to 1-D.", "Applications: facial recognition, computer vision, image compression; finance, data mining, bioinformatics, psychology."])}
${CODE(`from sklearn.decomposition import PCA
X = np.array([[-1, -1], [-2, -1], [-3, -2], [1, 1], [2, 1], [3, 2]])
pca = PCA(n_components=2).fit(X)
print(pca.explained_variance_ratio_)   # [0.9924..., 0.0075...]  -> the first component keeps 99.2%`)}` }
];
CARDS.uns = [["Unsupervised learning", "Training without labels to find hidden structure."], ["Clustering", "Grouping similar objects together."], ["Centroid", "The centre (mean) of a cluster."], ["K-means", "Partitional clustering into k clusters by nearest centroid."], ["SSE", "Sum of squared error between points and their centroids."], ["O(tkn)", "Time complexity of k-means."], ["Inter-cluster distance", "Distance between clusters: maximize it."], ["Intra-cluster distance", "Distance inside a cluster: minimize it."], ["PCA", "Projects data onto the directions of greatest variance."], ["Curse of dimensionality", "Space grows exponentially with features; patterns get hard to find."], ["Agglomerative", "Bottom-up hierarchical clustering: merge closest clusters."], ["DBSCAN", "Density-based clustering that also finds noise."]];

/* ------------------------------------------------------------------ CH6 */
THEORY.hmm = [
{ t: "What a hidden Markov model is", src: "Lecture 6, slides 2–7", h: `
<p>An HMM is a <b>statistical model describing the probabilistic relationship between a sequence of observations and a sequence of hidden states</b>. It is used when the process generating the observations is unknown or hidden. It predicts future observations or classifies sequences.</p>
${UL(["Two kinds of variables: <b>hidden states</b> (generate the data, not directly observable) and <b>observations</b> (measured).", "There is an <b>invisible process</b>, which is a <b>Markov chain</b> of hidden states, and an <b>observable process</b>.", "<b>Transition probabilities:</b> the probability of moving from one hidden state to another.", "<b>Emission probabilities:</b> the probability of observing an output given a hidden state.", "Used in <b>finance, bioinformatics and speech recognition</b>, because HMMs capture uncertainty and temporal dependencies."])}
${REM(["Markov property: the next state depends only on the <b>current</b> state.", "HMM = Markov chain you cannot see + observations you can."])}` },
{ t: "The seven steps of the HMM algorithm", src: "Lecture 6, slides 8–10", h: `
${OL(["Define the <b>state space</b> (all hidden states) and the <b>observation space</b> (all observations).", "Define the <b>initial state distribution</b>.", "Define the <b>state transition probabilities</b>: the <b>transition matrix</b>.", "Define the <b>observation likelihoods</b>: the <b>emission matrix</b>.", "<b>Train</b> the model: parameters estimated with the <b>Baum-Welch algorithm</b> (the forward-backward algorithm), updated iteratively until convergence.", "<b>Decode</b> the most likely sequence of hidden states with the <b>Viterbi algorithm</b>.", "<b>Evaluate</b> the model: accuracy, precision, recall, F1 score."])}
${TB(["Problem", "Algorithm"], [["Training / learning the parameters", "<b>Baum-Welch</b> (forward-backward)"], ["Decoding the most likely hidden-state sequence", "<b>Viterbi</b>"], ["Probability of an observation sequence", "Forward algorithm"]])}` },
{ t: "Example 1: predicting the weather (learn these numbers)", src: "Example1_HMM_predicting_the_weather.ipynb", h: `
${TB(["Element", "Values"], [["Hidden states", "Sunny, Rainy"], ["Observations", "Dry, Wet"], ["Initial distribution", "P(Sunny) = 0.6, P(Rainy) = 0.4"]])}
${TB(["Transition", "→ Sunny", "→ Rainy"], [["From Sunny", "0.7", "0.3"], ["From Rainy", "0.3", "0.7"]])}
${TB(["Emission", "Dry", "Wet"], [["In Sunny", "0.9", "0.1"], ["In Rainy", "0.2", "0.8"]])}
<h3>Calculations</h3>
${UL(["<b>P(first observation is Dry)</b> = P(Sunny) × P(Dry | Sunny) + P(Rainy) × P(Dry | Rainy) = 0.6 × 0.9 + 0.4 × 0.2 = <b>0.62</b>.", "<b>P(states Sunny, Sunny and observations Dry, Dry)</b> = 0.6 × 0.9 × 0.7 × 0.9 = <b>0.3402</b>.", "<b>P(states Sunny, Rainy and observations Dry, Wet)</b> = 0.6 × 0.9 × 0.3 × 0.8 = <b>0.1296</b>.", "Each row of the transition and emission matrices <b>sums to 1</b>."])}
${CODE(`from hmmlearn import hmm
model = hmm.CategoricalHMM(n_components=2)
model.startprob_    = np.array([0.6, 0.4])
model.transmat_     = np.array([[0.7, 0.3], [0.3, 0.7]])
model.emissionprob_ = np.array([[0.9, 0.1], [0.2, 0.8]])
hidden_states = model.predict(observations_sequence)      # Viterbi decoding`)}
<p><b>Example 2</b> uses an HMM for <b>speech recognition</b>: hidden states are the sounds or words, observations are the acoustic features.</p>` },
{ t: "Markov chains and Bayesian networks (catalogue topics)", src: "Module catalogue: \"Bayesian Nets, Markov models, HMM\" (standard definitions)", h: `
${NOTE("The catalogue lists Bayesian networks and Markov models for this week. The lecture slides cover the HMM; the definitions below are the standard ones.")}
${TB(["Model", "Definition"], [
 ["<b>Markov chain</b>", "A sequence of states where the probability of the next state depends <b>only on the current state</b>. All states are visible."],
 ["<b>Hidden Markov model</b>", "A Markov chain whose states are hidden; each state emits an observation."],
 ["<b>Bayesian network</b>", "A <b>directed acyclic graph</b>: nodes are random variables, edges are direct dependencies, and each node has a <b>conditional probability table</b> given its parents."],
 ["<b>Naive Bayes</b>", "The simplest Bayesian network: the class is the only parent of every feature, so features are assumed <b>independent given the class</b>."]])}
${FX("Bayes' theorem: P(A | B) = P(B | A) × P(A) ÷ P(B)")}
<p><b>Worked example:</b> 1% of emails are spam. The word \"prize\" appears in 80% of spam and 10% of ham. P(spam | prize) = 0.8 × 0.01 ÷ (0.8 × 0.01 + 0.1 × 0.99) = 0.008 ÷ 0.107 = <b>0.075</b>.</p>` }
];
CARDS.hmm = [["HMM", "Model linking a sequence of observations to a sequence of hidden states."], ["Hidden state", "Underlying variable that generates data but cannot be observed."], ["Observation", "The variable that is measured."], ["Transition probability", "Probability of moving from one hidden state to another."], ["Emission probability", "Probability of an observation given a hidden state."], ["Baum-Welch", "Algorithm that trains the HMM parameters."], ["Viterbi", "Algorithm that decodes the most likely hidden-state sequence."], ["Markov chain", "Next state depends only on the current state."], ["Initial distribution", "Probabilities of starting in each state."], ["Bayesian network", "Directed acyclic graph of variables with conditional probability tables."], ["Bayes' theorem", "P(A|B) = P(B|A) P(A) ÷ P(B)."], ["hmmlearn", "Python library used in the HMM practicals."]];

/* ------------------------------------------------------------------ CH7 */
THEORY.ann = [
{ t: "From biological to artificial neurons", src: "Lecture 7, slides 3–5, 11–15", h: `
${TB(["Biological neuron", "Artificial neuron"], [["Dendrite (receives signals)", "Inputs"], ["Cell nucleus or soma (processes)", "Node"], ["Synapses (modulate the signal)", "Weights"], ["Axon (sends the signal on)", "Output"]])}
${UL(["In the perceptron the electrical signals are <b>numerical values</b>; the modulation at the synapse is modelled by <b>multiplying each input by a weight</b>.", "A real neuron <b>fires only when the total input strength exceeds a threshold</b>; an artificial neuron uses an <b>activation function</b> to map the input to the output.", "Biological learning: <b>synaptic plasticity</b> (synapses get stronger or weaker). Artificial learning: <b>backpropagation</b> adjusts the weights according to the error."])}` },
{ t: "Components and how an ANN works", src: "Lecture 7, slides 6–9", h: `
${FLOW([["Input layer", "receives the data"], ["Hidden layers", "process the inputs; there can be several"], ["Output layer", "produces the final result"]])}
${FX("neuron output = activation( w₁x₁ + w₂x₂ + … + wₙxₙ + bias )")}
${TB(["Activation", "Output", "Typical use"], [["<b>Sigmoid</b>", "Smooth S-curve, 0 to 1", "Binary classification (output layer)"], ["<b>ReLU</b>", "max(0, x)", "Most common in deep learning; hidden layers"], ["<b>Tanh</b>", "−1 to 1", "Like sigmoid but centred on zero"]])}
<h3>Training (the learning process)</h3>
${OL(["<b>Forward pass:</b> calculate the output from the current weights.", "<b>Loss calculation:</b> measure the difference between actual and predicted output with a loss function (e.g. Mean Squared Error).", "<b>Backpropagation:</b> adjust the weights to minimise the loss.", "<b>Optimization:</b> a technique such as <b>gradient descent</b> updates the weights over time."])}
<p><b>Worked neuron:</b> inputs x = (1, 0.5), weights w = (0.4, −0.2), bias 0.1. Weighted sum = 0.4 − 0.1 + 0.1 = <b>0.4</b>. Sigmoid(0.4) = 1 ÷ (1 + e^(−0.4)) = <b>0.599</b>. ReLU(0.4) = 0.4.</p>` },
{ t: "Types of ANN architecture", src: "Lecture 7, slide 10", h: `
${TB(["Architecture", "Key idea", "Used for"], [
 ["<b>Feedforward</b> neural network", "The simplest: information moves in one direction, input → output", "General prediction"],
 ["<b>CNN</b> (convolutional)", "Convolutional layers automatically detect patterns", "Image processing"],
 ["<b>RNN</b> (recurrent)", "<b>Loops</b> in the architecture carry information from earlier steps", "Sequential data: time series, natural language"],
 ["<b>GAN</b> (generative adversarial)", "Two networks, a <b>generator</b> and a <b>discriminator</b>, competing against each other", "Generating realistic data"]])}` },
{ t: "Building an ANN in Keras", src: "Lecture 7, slides 17–26 + Week 7 Practical", h: `
${CODE(`X, y = make_classification(n_samples=1000, n_features=20, n_classes=2, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train);  X_test = scaler.transform(X_test)

model = Sequential()
model.add(Dense(units=16, activation='relu', input_dim=X_train.shape[1]))   # input + first hidden layer
model.add(Dense(units=8,  activation='relu'))                               # second hidden layer
model.add(Dense(units=1,  activation='sigmoid'))                            # output: binary classification
model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
history = model.fit(X_train, y_train, batch_size=32, epochs=50, validation_data=(X_test, y_test))
loss, accuracy = model.evaluate(X_test, y_test)
predictions = (model.predict(X_test) > 0.5).astype(int)`)}
${TB(["Concept", "Meaning"], [["<b>Dense layer</b>", "Fully connected: every neuron of the previous layer connects to every neuron of the next"], ["<b>ReLU</b>", "Rectified Linear Unit, commonly used for hidden layers"], ["<b>Sigmoid</b>", "S-shaped curve for binary classification in the output layer"], ["<b>Binary cross-entropy</b>", "The loss function for binary classification"], ["<b>Adam</b>", "Efficient optimizer that adjusts learning rates during training"], ["<b>Epoch</b>", "One pass over the whole training set"], ["<b>Batch size</b>", "Number of samples processed before the weights are updated"]])}
<h3>Week 7 practical: house prices</h3>
${UL(["<b>housepricedata</b>: 10 input features; label = is the house price above the median (1 or 0).", "<code>X = dataset[:,0:10]</code> takes all rows and columns 0 to 9; <code>Y = dataset[:,10]</code> takes the last column.", "<code>MinMaxScaler</code> scales every feature to between 0 and 1, because lot area is in thousands while fireplaces range 0 to 2.", "Two calls of <code>train_test_split</code> (test_size 0.3, then 0.5) give <b>70% training, 15% validation, 15% test</b>.", "Model: Dense(32, relu) → Dense(32, relu) → Dense(1, sigmoid); optimizer <b>sgd</b>; batch size 32; 100 epochs.", "Part 2 plots training loss against validation loss to see whether the model is <b>overfitting</b> (validation loss rising while training loss keeps falling)."])}
<p><b>Counting parameters:</b> a Dense layer has (inputs × units) weights + units biases. 10 → 32: 10 × 32 + 32 = <b>352</b>. 32 → 32: 1,056. 32 → 1: 33. Total <b>1,441</b>.</p>` }
];
CARDS.ann = [["Dendrite ↔", "Inputs of the artificial neuron."], ["Synapse ↔", "Weights."], ["Axon ↔", "Output."], ["Activation function", "Maps the weighted sum to the neuron's output."], ["Feedforward network", "Information flows one way, input to output."], ["RNN", "Has loops; handles sequential data."], ["GAN", "Generator and discriminator competing."], ["Dense layer", "Fully connected layer."], ["Epoch", "One pass over the entire training set."], ["Adam", "Optimizer that adapts learning rates during training."], ["Binary cross-entropy", "Loss for two-class problems."], ["Backpropagation", "Adjusting weights from the error, output back to input."]];

/* ------------------------------------------------------------------ CH8 */
THEORY.dl = [
{ t: "What deep learning is", src: "Lecture 8, slides 10–16", h: `
${UL(["A subfield of machine learning <b>based on artificial neural networks</b>. \"Deep\" refers to the <b>number of layers</b>.", "Deep learning algorithms create <b>feature extractors from data</b>: they <b>do not require feature engineering</b> and automatically extract features if trained well.", "<b>Feature engineering</b> = using domain knowledge to extract features from raw data (needed in classical ML).", "State of the art for <b>image and voice recognition</b>. You can also take a <b>pre-trained model</b> and apply it to your dataset.", "Software: <b>TensorFlow, Keras, PyTorch, Theano</b>."])}
<p><b>Neural network (Hecht-Nielsen):</b> \"a computing system made up of a number of simple, highly interconnected processing elements, which process information by their dynamic state response to external inputs.\"</p>
<p>A neural network is composed of: a <b>learning process</b> (adjusting weights to minimise a cost function; weights start random), a set of <b>neurons and weights</b> (each with an activation function), and <b>connectivity / transfer functions</b>.</p>` },
{ t: "Perceptron and gradient descent", src: "Lecture 8, slides 17–22", h: `
<p>The <b>perceptron</b> is the simplest ANN: a <b>single-layer network</b>. Inside a neuron there is a <b>combination function</b> (the weighted sum of the inputs) and an <b>activation function</b>.</p>
${UL(["If the training samples are <b>linearly separable</b>, the perceptron converges to a classifier that classifies all of them correctly.", "If they are <b>not linearly separable</b>, no hyperplane separates them perfectly and training may not converge. The <b>delta rule</b> then uses <b>gradient descent</b> to find the weights that best fit the examples.", "The error is parameterised by the <b>loss function</b> (also called error function or cost function): the error between target output and actual output."])}
${FX("Gradient descent: w ← w − η × (∂Loss ÷ ∂w) &nbsp;&nbsp; η = learning rate")}
${UL(["<b>Gradient descent</b> is a first-order iterative optimization algorithm for finding a <b>local minimum</b> of a differentiable function: take repeated steps in the <b>opposite direction of the gradient</b>, the direction of steepest descent.", "<b>Stochastic gradient descent</b> updates the weights after each training instance."])}
<p><b>Worked step:</b> Loss = (w − 3)². Gradient = 2(w − 3). Start w = 0, η = 0.1: gradient = −6, new w = 0 − 0.1 × (−6) = <b>0.6</b>. Next: gradient = −4.8, w = 1.08. The weight walks towards 3.</p>` },
{ t: "Activation functions", src: "Lecture 8, slides 23–29 + sigmoid_function.ipynb", h: `
${TB(["Function", "Formula", "Range", "Notes"], [
 ["<b>Sigmoid</b>", "1 ÷ (1 + e^(−x))", "0 to 1", "Derivative = y(1 − y), maximum 0.25, close to 0 far from the centre → <b>vanishing gradient</b> in deep networks"],
 ["<b>tanh</b>", "(e^x − e^(−x)) ÷ (e^x + e^(−x))", "−1 to 1", "Zero-centred"],
 ["<b>Softsign</b>", "x ÷ (1 + |x|)", "−1 to 1", ""],
 ["<b>ReLU</b>", "max(0, x)", "0 to ∞", "Derivative 0 or 1"],
 ["<b>Softplus</b>", "ln(1 + e^x)", "0 to ∞", "A smooth version of ReLU"]])}
<p><b>Vanishing gradient:</b> when the network is very deep, more and more backpropagated gradients fall into the saturation area of the sigmoid, so the gradient shrinks towards 0 and the network is difficult to train.</p>
${TB(["ReLU advantages", "ReLU disadvantages"], [["Faster convergence in SGD than sigmoid and tanh", "No upper bound: training can diverge"], ["Simpler calculation (no exponential)", "Not differentiable at 0 (a derivative is forcibly defined)"], ["Effectively alleviates the vanishing gradient problem", "The surface is \"angular\", not smooth enough for some regression problems"], ["Good performance without unsupervised pre-training", ""]])}` },
{ t: "The multi-layer perceptron and universal approximation", src: "Lecture 8, slides 30–39, 51", h: `
${UL(["An MLP has an <b>input layer, a hidden layer and an output layer</b>. Each unit is connected to the units of the next layer through <b>weight coefficients</b>. Bias units are usually set to 1.", "<b>General learning process:</b> compute the outputs → compare with the desired targets → adjust the weights and repeat.", "<b>Universal approximation</b> (Cybenko): a linear combination of enough sigmoids can approximate any smooth function, so a single hidden layer is adequate <b>in theory</b>. In practice it may need an impractical number of neurons; <b>more hidden layers achieve better results</b> with a finite number of neurons.", "<b>Epoch:</b> one round of updating the network for the entire training dataset.", "<b>Prediction:</b> only the network topology and the final weights need to be saved; a prediction is a forward pass."])}
<p><b>Design example, recognise the digit '4':</b> an 8 × 8 grid = <b>64 inputs</b>; a hidden layer (e.g. 4 neurons); <b>one output neuron</b> for the yes/no decision; sigmoid activation.</p>
${CODE(`model = keras.Sequential()
model.add(Dense(12, input_dim=8, activation='relu'))
model.add(Dense(8, activation='relu'))
model.add(Dense(1, activation='sigmoid'))
model.compile(loss='binary_crossentropy', optimizer='adam', metrics=['accuracy'])
model.fit(x_train, y_train, batch_size=32, epochs=15, verbose=1, validation_data=(x_test, y_test))`)}` },
{ t: "Backpropagation: the lecture's worked example", src: "Lecture 8, slides 40–50", h: `
<p><b>Two phases:</b> the <b>forward pass</b> computes the functional signal; the <b>backward pass</b> computes the error signal, starting at the output units. Steps: (1) initialise weights at random and choose a learning rate η; (2) forward pass; (3) back-propagate the error; (4) update all weights by gradient descent and return to step 2.</p>
<p><b>Network:</b> inputs x1 = 1, x2 = 0, bias x0 = 1. Hidden units u3, u4; output u5. Target = 1. Weights: w13 = 3, w23 = 4, w03 = 1; w14 = 6, w24 = 5, w04 = −6; w35 = 2, w45 = 4, w05 = −3.93. Sigmoid everywhere.</p>
${TB(["Step", "Working", "Result"], [
 ["Forward u3", "a3 = 1×1 + 3×1 + 4×0 = 4; y3 = 1 ÷ (1 + e^(−4))", "y3 = <b>0.982</b>"],
 ["Forward u4", "a4 = −6×1 + 6×1 + 5×0 = 0; y4 = sigmoid(0)", "y4 = <b>0.5</b>"],
 ["Forward u5", "a5 = −3.93 + 2×0.982 + 4×0.5 = 0.04", "y5 = <b>0.51</b>"],
 ["Error", "target − y5 = 1 − 0.51", "<b>0.49</b>"],
 ["δ5 (output)", "y5(1 − y5)(target − y5) = 0.51 × 0.49 × 0.49", "<b>0.1225</b>"],
 ["δ4 (hidden)", "y4(1 − y4) × w45 × δ5 = 0.5 × 0.5 × 4 × 0.1225", "<b>0.1225</b>"],
 ["δ3 (hidden)", "y3(1 − y3) × w35 × δ5 = 0.982 × 0.018 × 2 × 0.1225", "<b>0.0043</b>"],
 ["Update (η = 0.1)", "Δw = η × δ(receiving unit) × input.  Δw03 = 0.1 × 0.0043 × 1 = 0.0004", "w03 = 1.0004; w13 = 3.0004"],
 ["Check", "Next forward pass: y5 = 0.5239", "Error falls from 0.490 to <b>0.476</b>"]])}
${REM(["Output delta: δ = y(1 − y)(target − y).", "Hidden delta: δ = y(1 − y) × (weight to the next unit) × (that unit's δ).", "Weight change: Δw = η × δ × input."])}` },
{ t: "Regularisation and optimisers (catalogue topics)", src: "Module catalogue: \"Regularization in Deep Learning, Optimizer\" (standard definitions)", h: `
${NOTE("The catalogue lists regularisation and optimisers under deep learning. The slides mention the Adam optimizer, SGD and overfitting; the summary below uses standard definitions.")}
<p><b>Regularisation</b> = any technique that reduces overfitting so the model generalises better.</p>
${TB(["Technique", "How it works"], [["<b>L1 regularisation</b>", "Adds the sum of absolute weights to the loss; pushes some weights to exactly zero"], ["<b>L2 regularisation</b> (weight decay)", "Adds the sum of squared weights to the loss; keeps weights small"], ["<b>Dropout</b>", "Randomly switches off a fraction of neurons during training"], ["<b>Early stopping</b>", "Stop training when the validation loss stops improving"], ["<b>Data augmentation</b>", "Create extra training examples by transforming existing ones"]])}
${TB(["Optimiser", "Idea"], [["Batch gradient descent", "One update per pass using the whole training set"], ["<b>SGD</b>", "One update per training instance (or mini-batch): fast, noisy"], ["Momentum", "Adds a fraction of the previous update to keep moving in a consistent direction"], ["<b>Adam</b>", "Adapts the learning rate for each weight during training; the default choice in the labs"]])}` }
];
CARDS.dl = [["Deep learning", "ML based on neural networks with many layers."], ["Feature engineering", "Using domain knowledge to extract features; not needed in deep learning."], ["Perceptron", "The simplest ANN: a single-layer network."], ["Loss function", "Measures the error between target and actual output."], ["Gradient descent", "Step repeatedly opposite to the gradient to reach a minimum."], ["Learning rate η", "Size of each weight-update step."], ["Vanishing gradient", "Gradients shrink towards 0 in deep sigmoid networks."], ["ReLU", "max(0, x): fast, alleviates vanishing gradients."], ["MLP", "Input layer, hidden layer(s), output layer, fully connected."], ["Universal approximation", "Enough sigmoids in one hidden layer can approximate any smooth function."], ["Epoch", "One update round over the entire training set."], ["Dropout", "Randomly disabling neurons during training to reduce overfitting."]];

/* ------------------------------------------------------------------ CH9 */
THEORY.cnn = [
{ t: "Recap, saturation and cross-entropy", src: "Week 9, slides 2–8", h: `
${UL(["<b>Combination function</b> = linear combination / weighted sum: the dot product of the input and weight vectors, plus the bias. <b>Activation function</b> introduces <b>non-linearity</b>.", "The <b>quadratic cost</b> squares the difference between predicted and actual values and sums it across predictions.", "A neuron is <b>saturated</b> when its input is large (positive or negative), so its output is extremely close to 0 or 1. There the sigmoid's slope is close to zero, and adjusting the weights slightly makes no big difference: <b>learning slows down</b>.", "<b>Cross-entropy</b> can be more effective than the quadratic function in preventing saturation issues in classification."])}
<p><b>Cross-entropy</b> comes from information theory. It takes the output probabilities and <b>measures the distance from the truth values</b>: the difference between two probability distributions.</p>
${FX("Binary (sigmoid output): L = −( y·log(ŷ) + (1 − y)·log(1 − ŷ) )")}
${FX("Multi-class (softmax output): L = − Σ yᵢ·log(ŷᵢ) &nbsp;&nbsp; yᵢ is 1 for the correct class, 0 otherwise (one-hot)")}
<p><b>Worked examples</b> (natural log): true label 1, ŷ = 0.9 → L = −ln(0.9) = <b>0.105</b>. True label 1, ŷ = 0.1 → L = −ln(0.1) = <b>2.303</b>: confident and wrong is punished heavily. Three classes, true class 2, softmax output (0.2, 0.7, 0.1) → L = −ln(0.7) = <b>0.357</b>.</p>
${REM(["Binary classification → <b>sigmoid</b> output + binary cross-entropy.", "Multi-class classification → <b>softmax</b> output + categorical cross-entropy."])}` },
{ t: "What a CNN is", src: "Week 9, slides 10–13, 17–21", h: `
${UL(["A CNN is a <b>feedforward neural network</b> that <b>excels at image processing</b>.", "It includes a <b>convolutional layer, a pooling layer and a fully connected layer</b>.", "It can <b>avoid complex pre-processing</b> and take original images directly as input.", "<b>Key idea:</b> learn the <b>hierarchy of features directly from the data</b>: low-level → mid-level → high-level features."])}
${FLOW([["Input image", ""], ["Convolution + activation", "feature maps"], ["Pooling", "smaller maps"], ["Convolution + pooling", "repeated"], ["Fully connected", "classification"], ["Output", "class probabilities"]])}
${TB(["Layer", "What it does"], [
 ["<b>Convolutional layer</b>", "The <b>core building block</b>, carrying most of the computational load. It performs a <b>dot product</b> between the <b>kernel</b> (a set of learnable parameters, the weights) and the restricted portion of the image called the <b>receptive field</b>. The result is biased and passed through an activation function."],
 ["<b>Kernel / filter</b>", "Spatially smaller than the image but <b>extends through all the channels</b> (for RGB, depth 3). All units in a feature plane <b>share the same weights</b>."],
 ["<b>Pooling / subsampling layer</b>", "Reduces the size of the feature map; gives <b>invariance to small distortions</b>."],
 ["<b>Fully connected layer</b>", "Combines the extracted features to make the final classification."]])}` },
{ t: "The convolution calculation", src: "Week 9, slides 14–16", h: `
${FX("Output size = (n − f + 2p) ÷ s + 1 &nbsp;&nbsp; n = input size, f = filter size, p = padding, s = stride")}
<p><b>Lecture example:</b> a 6 × 6 input, a 3 × 3 filter, stride 1, padding 0 → (6 − 3 + 0) ÷ 1 + 1 = <b>4 × 4</b> output.</p>
${TB(["Input (top-left 3 × 3)", "Filter", "Working", "Result"], [
 ["4 9 2 / 5 6 2 / 2 4 5", "1 0 −1 / 1 0 −1 / 1 0 −1", "(4 + 5 + 2) × 1 + 0 + (2 + 2 + 5) × (−1) = 11 − 9", "<b>2</b>"],
 ["9 2 5 / 6 2 4 / 4 5 4 (one step right)", "same", "(9 + 6 + 4) − (5 + 4 + 4) = 19 − 13", "<b>6</b>"]])}
${UL(["Place the filter on the image, multiply each pair of overlapping numbers, add everything up: that single number goes in the output.", "Slide the filter by the stride and repeat.", "This filter (1, 0, −1 columns) responds to <b>vertical edges</b>: it subtracts the right column from the left column."])}
<h3>Pooling</h3>
<p>2 × 2 <b>max pooling</b> with stride 2 keeps the largest value of each 2 × 2 block: a 4 × 4 map becomes 2 × 2. Example block (1, 3 / 2, 9) → <b>9</b>. Average pooling would give 3.75.</p>` },
{ t: "A convolutional net architecture and applications", src: "Week 9, slides 21–27", h: `
<p><b>Convolutional net for handwriting recognition</b> (about 400,000 synapses):</p>
${TB(["Stage", "Operation", "Output"], [["Input", "", "1 @ 32 × 32"], ["Layer 1", "5 × 5 convolution", "6 @ 28 × 28"], ["Layer 2", "2 × 2 pooling / subsampling", "6 @ 14 × 14"], ["Layer 3", "5 × 5 convolution", "12 @ 10 × 10"], ["Layer 4", "2 × 2 pooling / subsampling", "12 @ 5 × 5"], ["Layer 5", "5 × 5 convolution", "100 @ 1 × 1"], ["Layer 6", "fully connected", "10 outputs"]])}
${UL(["Check with the formula: 32 − 5 + 1 = 28; pooling halves it to 14; 14 − 5 + 1 = 10; pooling gives 5; 5 − 5 + 1 = 1.", "\"6 @ 28 × 28\" means <b>6 feature maps</b>, each 28 × 28.", "Trained by <b>supervised gradient descent using back-propagation</b>; the entire network is trained <b>end-to-end</b>, all layers simultaneously."])}
<p><b>Applications:</b> object detection, face detection, facial emotion recognition, driverless cars, automatic colourisation, medical imaging diagnosis.</p>
<p>Labs: shallow, intermediate and deep networks in TensorFlow (Lab 5.2a, 5.2b, 5.2c).</p>` }
];
CARDS.cnn = [["Saturated neuron", "Output stuck near 0 or 1; gradient near zero."], ["Cross-entropy", "Loss measuring distance between predicted probabilities and the truth."], ["Softmax", "Output activation giving a probability distribution over classes."], ["CNN", "Feedforward network with convolution, pooling and fully connected layers."], ["Kernel / filter", "Small matrix of learnable weights slid over the image."], ["Receptive field", "The portion of the image the kernel currently covers."], ["Feature map", "The output of applying one filter."], ["Stride", "How many pixels the filter moves each step."], ["Padding", "Extra border pixels added around the input."], ["Pooling", "Subsampling that shrinks feature maps; invariance to small distortions."], ["Output size", "(n − f + 2p) ÷ s + 1."], ["End-to-end training", "All layers trained simultaneously by backpropagation."]];

/* ------------------------------------------------------------------ CH10 */
THEORY.llm = [
{ t: "Language models and large language models", src: "Week 10, slides 2–5", h: `
${UL(["A <b>language model</b> learns to <b>predict the next token or sentence</b>, and can therefore perform many tasks.", "Classic approach: <b>pre-train a base model, then fine-tune</b> it for each task. Practical issues: too many copies of the model; needs large labelled data for fine-tuning; each copy does only a specific task.", "Better: train one model that performs tasks in a <b>zero-shot</b> manner.", "A <b>large language model</b> is an AI algorithm that applies <b>neural network techniques with lots of parameters</b> to process and understand human language, using <b>self-supervised learning</b>.", "LLMs are <b>purely based on deep learning</b> and consist of <b>embedding layers, attention layers and feedforward layers</b>.", "<b>Attention mechanisms</b> such as <b>self-attention</b> weigh the importance of different tokens in a sequence to capture dependencies and relationships."])}
${TB(["Model", "Year", "Size (from the slide)"], [["GPT-1", "2018", "117 million parameters"], ["GPT-2", "2019", "1.5 billion parameters"], ["GPT-3", "2020", "175 billion parameters; ChatGPT is based on it"], ["GPT-4", "2023", "trillions of parameters"]])}
<p>GPT = <b>Generative Pre-trained Transformer</b>.</p>` },
{ t: "Transformer architecture", src: "Week 10, slides 6–11", h: `
<p><b>Factors that influence LLM architecture:</b> model size and parameter count; input representations; self-attention mechanisms; training objectives; computational efficiency; decoding and output generation.</p>
${FLOW([["Input embeddings", "tokens → vectors"], ["Positional encoding", "adds token order"], ["Encoder layers", "self-attention + feed-forward"], ["Decoder layers", "autoregressive generation"], ["Output layer", "linear projection + softmax"]])}
${TB(["Component", "What it does"], [
 ["<b>Input embeddings</b>", "Text is <b>tokenized</b> into words or sub-words; each token becomes a continuous vector capturing semantic and syntactic information."],
 ["<b>Positional encoding</b>", "Added to the embeddings because <b>transformers do not naturally encode the order</b> of tokens."],
 ["<b>Encoder</b>", "Analyses the input and creates hidden states that keep the context and meaning. Each encoder layer has two sub-components: <b>self-attention</b> and a <b>feed-forward neural network</b>."],
 ["<b>Self-attention</b>", "Computes attention scores to weigh the importance of different tokens, in a context-aware manner."],
 ["<b>Feed-forward network</b>", "Applied to each token independently; fully connected layers with non-linear activations."],
 ["<b>Decoder</b>", "Enables <b>autoregressive generation</b>: generates outputs one after another by attending to previously generated tokens."],
 ["<b>Multi-head attention</b>", "Self-attention performed <b>several times in parallel</b> with different learned weights, capturing different types of relationships."],
 ["<b>Layer normalization</b>", "Applied after each sub-component; stabilises learning and improves generalisation."],
 ["<b>Output layers</b>", "For language modelling: a linear projection followed by <b>softmax</b> to give the probability distribution over the next token."]])}` },
{ t: "Examples, use cases and applications", src: "Week 10, slides 12–17", h: `
${TB(["Model", "Full name", "By"], [["GPT-3", "Generative Pre-trained Transformer", "OpenAI"], ["BERT", "Bidirectional Encoder Representations from Transformers", "Google; also used to generate embeddings"], ["RoBERTa", "Robustly Optimized BERT Pretraining Approach", "Facebook AI Research"], ["BLOOM", "The first multilingual LLM built by a collaboration of organisations and researchers", "Similar to the GPT-3 architecture"]])}
<p><b>Use cases:</b> code generation; debugging and documentation of code; question answering; language transfer (more than 50 languages; grammar correction).</p>
<p><b>Applications:</b> natural language understanding (chatbots, virtual assistants); content generation; language translation; text summarisation; sentiment analysis.</p>
<p><b>NLP vs LLM:</b> NLP is the <b>broader field</b> of AI: the algorithms and techniques for language. An LLM is one kind of model within it. NLP applications: automating routine tasks, improving search, search engine optimisation, organising large documents, social media analytics.</p>` },
{ t: "Advantages, challenges and NLG", src: "Week 10, slides 18–23", h: `
${TB(["Advantages of LLMs", "Challenges in training LLMs"], [
 ["<b>Zero-shot learning</b>: generalise to tasks they were not explicitly trained for", "<b>Cost</b>: millions of dollars of computing power for parallel training"],
 ["<b>Efficiently handle vast amounts of data</b> (translation, summarisation)", "<b>Time</b>: months of training, then humans in the loop for fine-tuning"],
 ["Can be <b>fine-tuned</b> on specific datasets or domains", "<b>Data</b>: a huge text corpus is hard to obtain; accusations of illegally scraped data"],
 ["<b>Automate</b> language-related tasks, freeing people for strategic work", "<b>Carbon footprint</b>: training one model from scratch is said to equal five cars over their whole lifetime"]])}
<p><b>Natural Language Generation (NLG):</b> a subfield of AI and NLP that <b>produces human-like text from data</b>, transforming structured or unstructured data into coherent, readable language.</p>
${TB(["NLG application", "Example"], [["Automated reporting", "Reports from stock prices or sports scores"], ["Customer support", "Chatbots generating context-specific responses"], ["Content creation", "Product descriptions, summaries, advertisements"], ["Personalised communication", "Emails, notifications, recommendations"]])}
<p><b>NLG advantages:</b> fast, scalable, adapts to styles and tones. <b>Challenges:</b> factual accuracy, managing tone, avoiding bias, grammatical and contextual correctness.</p>` },
{ t: "Prompt engineering lab", src: "Week 10, slide 24 (LLM_prompt_engineering.ipynb)", h: `
<p>The lab uses the <b>OpenAI API</b> and four prompting techniques:</p>
${TB(["Technique", "Idea", "Example"], [
 ["<b>Zero-shot</b>", "Give only the instruction, no examples", "\"Classify this review as positive or negative: …\""],
 ["<b>Few-shot</b>", "Give a few worked examples first", "Two labelled reviews, then the new review"],
 ["<b>Chain-of-thought</b>", "Ask the model to reason step by step before answering", "\"Let's think step by step.\""],
 ["<b>Self-consistency</b>", "Ask several times and take the most common answer", "Run the same reasoning prompt five times and vote"]])}
${TIP("Link the chapters: an LLM is a deep neural network (chapter 8), its output layer uses softmax with cross-entropy (chapter 9), and it is trained by self-supervised learning, which sits between supervised and unsupervised learning (chapter 1).")}` }
];
CARDS.llm = [["LLM", "Neural network with lots of parameters that processes language, trained self-supervised."], ["GPT", "Generative Pre-trained Transformer."], ["BERT", "Bidirectional Encoder Representations from Transformers (Google)."], ["Self-attention", "Weighs the importance of different tokens in a sequence."], ["Positional encoding", "Gives the transformer the order of the tokens."], ["Multi-head attention", "Several self-attentions in parallel with different weights."], ["Zero-shot learning", "Doing a task the model was not explicitly trained for."], ["Fine-tuning", "Further training on a specific dataset or domain."], ["Autoregressive generation", "Generating tokens one by one from the previous ones."], ["NLG", "Producing human-like text from data."], ["Few-shot prompting", "Including a few examples in the prompt."], ["Chain-of-thought", "Prompting the model to reason step by step."]];
