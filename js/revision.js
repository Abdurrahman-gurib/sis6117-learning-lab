/* Sample papers handed out in the revision class (2 December 2026), with worked answers.
   real: true lists them in their own block. q.m = marks label; q.intro = scenario; part[3] = custom part label. */
const OPTS = items => `<ul class="opts">${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
const KEY = (ans, why) => `<p><b>Answer: ${ans}</b></p>${why ? `<p>${why}</p>` : ""}`;
const CURVES = `<svg viewBox="0 0 420 150" width="420" style="max-width:100%;height:auto;display:block;margin-top:8px" fill="none" stroke="currentColor" role="img" aria-label="Curve A is a straight line from 0 to 1. Curve B is an S-shaped sigmoid curve from 0 to 1."><g stroke-width="1" opacity=".35"><rect x="10" y="15" width="180" height="110"/><rect x="230" y="15" width="180" height="110"/><path d="M100 15v110M320 15v110M10 70h180M230 70h180"/></g><path d="M10 125L190 15" stroke-width="2.4" stroke="var(--t)"/><path d="M230 124C290 124 300 100 320 70S350 16 410 16" stroke-width="2.4" stroke="var(--t)"/><g fill="currentColor" stroke="none" font-size="13" font-weight="700"><text x="16" y="32">A</text><text x="236" y="32">B</text></g><g fill="currentColor" stroke="none" font-size="10" opacity=".8"><text x="104" y="66">0.5</text><text x="324" y="66">0.5</text><text x="6" y="140">−6</text><text x="97" y="140">0</text><text x="184" y="140">6</text><text x="226" y="140">−6</text><text x="317" y="140">0</text><text x="404" y="140">6</text><text x="104" y="24">1</text><text x="324" y="24">1</text></g></svg>`;

PAPERS.push(
{ name: "Revision class paper A · AdaBoost structured question", real: true, tag: "Boosting · 13 marks",
  note: "Sample structured question given in the revision class. The heading on the handout says 5 marks, but the three parts carry 5 + 5 + 3 = 13 marks.",
  qs: [
 { t: "Question · Boosting algorithm (AdaBoost)", m: "13 marks",
   intro: "A financial institution is developing a machine learning model to detect fraudulent transactions. A single decision tree has been trained on historical transaction data, but its predictive performance is unsatisfactory. The institution decides to implement the AdaBoost algorithm to improve classification performance.",
   parts: [
  ["Explain how AdaBoost combines multiple weak learners to construct a strong classifier. Describe how misclassified instances influence the training of subsequent weak learners.", 5, OL([
    "AdaBoost (Adaptive Boosting) is a <b>boosting</b> ensemble: weak learners, usually decision stumps (one-split trees that are only slightly better than guessing), are trained <b>sequentially</b>, each one trying to correct the errors of the ones before it.",
    "Every training transaction starts with the <b>same weight</b>, 1 ÷ N. A weak learner is trained on the weighted data and its <b>weighted error ε</b> is the sum of the weights of the transactions it gets wrong.",
    "The learner is given an <b>importance α = ½ ln((1 − ε) ÷ ε)</b>: the lower its error, the larger its say in the final vote.",
    "<b>Misclassified instances get their weights increased</b> (multiplied by e^α) and correctly classified ones get their weights decreased (multiplied by e^−α); the weights are then normalised to sum to 1. The next weak learner is therefore forced to <b>concentrate on the hard cases</b>, e.g. the fraudulent transactions the previous stump missed.",
    "After T rounds the strong classifier is the <b>weighted majority vote</b> of all weak learners: H(x) = sign(Σ α<sub>t</sub> · h<sub>t</sub>(x)). Many weak, high-bias learners are combined into one accurate model, mainly by <b>reducing bias</b>."])],
  ["A training dataset contains 100 instances, each initially assigned an equal weight. The first weak classifier incorrectly classifies 20 instances. Calculate (i) the weighted classification error of the first classifier and (ii) the importance (alpha) assigned to it, using" + FX("α<sub>t</sub> = ½ · ln((1 − ε<sub>t</sub>) ÷ ε<sub>t</sub>)") + "where ε<sub>t</sub> is the weighted classification error.", 5, OL([
    "Initial weight of each instance: w = 1 ÷ N = 1 ÷ 100 = <b>0.01</b>.",
    "Weighted error = sum of the weights of the misclassified instances: ε<sub>1</sub> = 20 × 0.01 = <b>0.20</b> (20%).",
    "Substitute: α<sub>1</sub> = ½ · ln((1 − 0.20) ÷ 0.20) = ½ · ln(0.80 ÷ 0.20) = ½ · ln(4).",
    "ln(4) = 1.386, so α<sub>1</sub> = 0.5 × 1.386 = <b>0.693</b> (this is exactly ln 2).",
    "Interpretation: ε &lt; 0.5, so α is positive: the classifier is better than random guessing and gets a positive say in the final vote. (ε = 0.5 would give α = 0; a smaller ε gives a larger α.)"]) +
    TIP("Extra, if asked for the next step: misclassified weights become 0.01 × e^0.693 = 0.02 and correct ones 0.01 × e^−0.693 = 0.005. The total is 20 × 0.02 + 80 × 0.005 = 0.8, so after normalising, each misclassified instance has weight 0.025 and each correct one 0.00625. The 20 wrong instances now hold half of the total weight.")],
  ["Explain why AdaBoost may be sensitive to noisy data and outliers, and discuss one possible consequence for the fraud detection model.", 3, OL([
    "<b>Why:</b> every time an instance is misclassified its weight grows exponentially. Noisy points (e.g. mislabelled transactions) and outliers are, by nature, hard or impossible to classify correctly, so they are misclassified round after round and their weights become very large.",
    "<b>Effect on training:</b> later weak learners are forced to focus on these few abnormal points instead of the genuine pattern, so the ensemble <b>fits the noise (overfitting)</b> and its decision boundary is distorted.",
    "<b>Consequence for fraud detection:</b> the model generalises poorly to new transactions. For example, if some legitimate transactions were wrongly labelled as fraud, the model learns to flag similar normal transactions, giving <b>more false positives</b> (genuine customers blocked, extra investigation cost); or it misses real fraud (false negatives) because its capacity was spent on noise."]) +
    TIP("One consequence is enough for the marks. A good closing line: clean the labels / remove outliers first, limit the number of rounds or use a lower learning rate.")]]}
]},

{ name: "Revision class paper B · Final test (19.11.24, Batch G)", real: true, tag: "Past final test · 40 marks · 1 hour",
  note: "The past Machine Learning final test shared in the revision class: 40 marks in 1 hour, questions may have more than one answer. Question numbers follow the original form (questions 1 to 3 were email, ID and name). The answers are worked model answers, not an official marking scheme; where the expected answer is debatable, the answer says so.",
  qs: [
 { t: "Section A · Fundamentals and tools (Q4 to Q10)", m: "9 marks", parts: [
  ["In supervised learning, the model learns to predict a target variable based on input features. What is the target variable called in machine learning terminology? <i>(Tick all that apply.)</i>" + OPTS(["Hyperparameter", "label", "predictor", "independent variable"]), 1,
    KEY("label", "The target (dependent variable, output) is the label. Predictor and independent variable are names for the input <i>features</i>; a hyperparameter is a setting chosen before training."), "Q4"],
  ["Which of the following statements is correct?" + OPTS(["Naïve Bayes classifiers assume that the value of a particular feature is <b>independent</b> of the value of any other feature, given the class variable.", "Naïve Bayes classifiers assume that the value of a particular feature is <b>dependent</b> of the value of any other feature, given the class variable."]), 1,
    KEY("the first statement (independent)", "This conditional independence assumption is exactly why the classifier is called “naïve”."), "Q5"],
  ["Which of the following is correct about data scaling? <i>(Tick all that apply.)</i>" + OPTS(["Data rescaling makes sure that attributes are at the same scale.", "We can rescale the data with the help of the MinMaxScaler class of the scikit-learn Python library.", "Scaling is a feature selection technique", "Scaling is a classification technique"]), 1,
    KEY("the first two statements", "Scaling is a data <b>pre-processing</b> step (MinMaxScaler puts values into 0 to 1). It does not select features and it does not classify anything."), "Q6"],
  ["Which library is used in Python for plotting graphs? <i>(Tick all that apply.)</i>" + OPTS(["NumPy", "SciPy", "Matplotlib", "Pandas"]), 1,
    KEY("Matplotlib", "NumPy = arrays and numerical computing, SciPy = scientific computing, pandas = data frames. (pandas has a .plot() shortcut, but it calls Matplotlib underneath.)"), "Q7"],
  ["What is the role of the loss function in a neural network? <i>(Tick all that apply.)</i>" + OPTS(["To initialize weights of the network", "To measure the error of the model’s predictions", "To activate neurons in the network", "To normalize the dataset"]), 1,
    KEY("To measure the error of the model’s predictions", "The loss compares predictions with the true values; back-propagation and the optimiser then adjust the weights to reduce it."), "Q8"],
  ["Training error causes underfitting by reducing model accuracy. How can the model be a better fit? <i>(Tick all that apply.)</i>" + OPTS(["Increasing data volume", "Creating feature engineering", "Reducing regularization parameters", "Adding features"]), 3,
    KEY("Creating feature engineering, Reducing regularization parameters, Adding features", "Underfitting means the model is too simple (high bias), so you must give it more capacity or better inputs: add or engineer features and relax regularisation. <b>More data does not fix underfitting</b>; it helps with overfitting. Three marks = three correct ticks."), "Q9"],
  ["Which of the following statements about gradient descent is <b>not</b> true?" + OPTS(["Stochastic gradient descent is a common form of gradient descent.", "Gradient descent includes stochastic gradient descent and batch gradient descent.", "The gradient descent algorithm is fast and reliable.", "Stochastic gradient descent is one of the commonly used optimization algorithms in Deep Learning."]), 1,
    KEY("“The gradient descent algorithm is fast and reliable.”", "Gradient descent can be slow on large datasets and is not guaranteed to be reliable: it can get stuck in local minima or saddle points and depends on the learning rate. The other three statements are true."), "Q10"]]},
 { t: "Section B · Neural networks and deep learning (Q11 to Q16)", m: "6 marks", parts: [
  ["Which neural network has only one hidden layer between the input and output?" + OPTS(["Shallow neural network", "Deep neural network", "Feed-forward neural networks", "Recurrent neural networks"]), 1,
    KEY("Shallow neural network", "A deep network has two or more hidden layers. Feed-forward and recurrent describe the direction of the connections, not the depth."), "Q11"],
  ["Which of the following is well suited for perceptual tasks?" + OPTS(["Feed-forward neural networks", "Recurrent neural networks", "Convolutional neural networks", "Reinforcement Learning"]), 1,
    KEY("Convolutional neural networks", "Perceptual tasks are tasks such as seeing and recognising images. CNNs learn local visual features with convolution and pooling, so they are the standard choice for computer vision."), "Q12"],
  ["Which of the following would have a constant input in each epoch of training a Deep Learning model?" + OPTS(["Weight between input and hidden layer", "Weight between hidden and output layer", "Biases of all hidden layer neurons", "Activation function of output layer"]), 1,
    KEY("Weight between input and hidden layer (most likely expected answer)", "These weights are fed by the raw input features, and the same training data is presented in every epoch. Everything deeper in the network receives hidden-layer outputs, which change after every weight update. <b>Debatable:</b> “biases” is also defensible because a bias input is fixed at 1. This looks like a widely circulated quiz question whose usual key is the first option, but confirm with the lecturer."), "Q13"],
  ["Which of the following functions can be used as an activation function in the output layer if we wish to predict the probabilities of n classes (p1, p2 … pk) such that the sum of p over all n equals 1?" + OPTS(["Softmax", "ReLU", "Sigmoid", "Tanh"]), 1,
    KEY("Softmax", "Softmax turns the output scores into probabilities between 0 and 1 that sum to 1. Sigmoid gives independent probabilities that need not sum to 1; ReLU and tanh are not probabilities."), "Q14"],
  ["Assuming a continuous explanatory variable on the x-axis and a binary proportion on the y-axis, which of the two curves would be most likely to reflect the relationship?" + CURVES + OPTS(["A", "B", "Both A and B"]), 1,
    KEY("B", "A proportion (probability) must stay between 0 and 1, which is what the S-shaped <b>sigmoid / logistic</b> curve does. A straight line (A) would go below 0 and above 1 outside the range. This is why logistic regression is used for a binary outcome."), "Q15"],
  ["Having multiple perceptrons can actually solve the XOR problem satisfactorily: this is because each perceptron can partition off a linear part of the space itself, and they can then combine their results." + OPTS(["True – this works always, and these multiple perceptrons learn to classify even complex problems", "False – perceptrons are mathematically incapable of solving linearly inseparable functions, no matter what you do", "True – perceptrons can do this but are unable to learn to do it – they have to be explicitly hand-coded", "False – just having a single perceptron is enough"]), 1,
    KEY("True – perceptrons can do this but are unable to learn to do it – they have to be explicitly hand-coded (most likely expected answer)", "Certain: a single perceptron cannot solve XOR (not linearly separable), so the last option is wrong; several perceptrons combined in layers <i>can</i> represent it, so the second option is wrong. Between the two “True” options, the usual key for this classic question is the third: the simple perceptron learning rule cannot train hidden step-function units, and “works always” is too strong. <b>Debatable:</b> a modern multi-layer network with differentiable activations does learn XOR by back-propagation, so confirm with the lecturer."), "Q16"]]},
 { t: "Section C · Ensembles, HMM, clustering, SVM and metrics (Q17 to Q24)", m: "10 marks", parts: [
  ["What is the primary benefit of using bagging in machine learning? <i>(Tick all that apply.)</i>" + OPTS(["It increases the bias of the model while reducing variance.", "It reduces overfitting by introducing penalties during training.", "It reduces the variance of the model and improves stability by averaging predictions across multiple models.", "It eliminates noise from the dataset by focusing only on relevant data points."]), 1,
    KEY("It reduces the variance of the model and improves stability by averaging predictions across multiple models.", "Bagging trains models on bootstrap samples in parallel and averages / votes. Penalties are regularisation, not bagging."), "Q17"],
  ["Which algorithm is used to find the most likely sequence of hidden states in the Hidden Markov Model (HMM)?" + OPTS(["Expectation-Maximization", "Viterbi Algorithm", "Forward Algorithm", "Backward Algorithm"]), 1,
    KEY("Viterbi Algorithm", "Viterbi = decoding (best hidden state sequence). Forward / backward = evaluation (probability of the observations). Expectation-Maximization (Baum-Welch) = learning the parameters."), "Q18"],
  ["Which of the following are real world examples of K-means clustering? <i>(Tick all that apply.)</i>" + OPTS(["customer profiling", "market segmentation", "computer vision", "search engines"]), 2,
    KEY("all four", "K-means is used to group customers (profiling, market segmentation), to segment or compress images (computer vision) and to cluster documents / search results (search engines). All four are commonly listed applications of K-means."), "Q19"],
  ["SVM is an unsupervised learning algorithm that classifies both linear and nonlinear data based on maximizing margin between support points and a nonlinear mapping to transform the original data into a higher dimension." + OPTS(["True", "False"]), 1,
    KEY("False", "Everything in the sentence is right except one word: SVM is a <b>supervised</b> learning algorithm (it needs labelled data). The margin and the kernel mapping to a higher dimension are correct."), "Q20"],
  ["Which of the following are true about ensembles? <i>(Tick all that apply.)</i>" + OPTS(["An ensemble is a group of machine learning algorithms / models made to work together to produce a better prediction.", "Ensembles work similarly to the collective intelligence of crowds, through which a set of wrong answers, if averaged, provides the right answer", "Ensembles leverage decision trees which have been part of ML for a long time", "The performance of an ensemble is usually not better than the algorithms used in isolation."]), 2,
    KEY("the first three statements", "The fourth is clearly false: the whole point of an ensemble is that it usually performs <b>better</b> than its members in isolation. The first is the definition, the second is the “wisdom of crowds” idea, and the most common ensembles (random forest, AdaBoost, gradient boosting) are built from decision trees."), "Q21"],
  ["Which of the following are examples of Boosting Algorithms? <i>(Tick all that apply.)</i>" + OPTS(["AdaBoost", "GMB", "XGBoost", "SVM"]), 1,
    KEY("AdaBoost, GMB (GBM) and XGBoost", "“GMB” is a typo for GBM, the Gradient Boosting Machine. SVM is a single classifier, not a boosting method."), "Q22"],
  ["Which evaluation metric is represented by the following formula?" + FX("True Positives ÷ (True Positives + False Positives)") + OPTS(["Precision", "Recall", "F1", "ROC Curve"]), 1,
    KEY("Precision", "Precision = TP ÷ (TP + FP): of everything predicted positive, how much was really positive. Recall = TP ÷ (TP + FN)."), "Q23"],
  ["Which of the following best describes the precision-recall curve?" + OPTS(["A precision-recall curve is a plot of the precision (y-axis) and the recall (x-axis) for different thresholds.", "A precision-recall curve is a plot of the precision (x-axis) and the recall (y-axis) for different thresholds.", "A precision-recall curve is a plot of the false positive rate (x-axis) versus the true positive rate (y-axis) for a number of different candidate threshold values between 0.0 and 1.0.", "A precision-recall curve is a plot of the false positive rate (y-axis) versus the true positive rate (x-axis) for a number of different candidate threshold values between 0.0 and 1.0."]), 1,
    KEY("the first statement: precision on the y-axis, recall on the x-axis", "The third option describes the <b>ROC curve</b> (false positive rate on x, true positive rate on y)."), "Q24"]]},
 { t: "Section D · Written questions (Q25 to Q27)", m: "15 marks", parts: [
  ["You are working on a research problem in the domain of customer behavior analysis for an e-commerce platform. The dataset contains over 500,000 customer transactions and is high dimensional, including features such as purchase history, browsing behavior, demographic details, and product ratings. Your objective is to uncover hidden customer segments and analyze their behavior patterns to assist in targeted marketing strategies.<br><br>Identify a suitable unsupervised learning method that can be used to cluster the customers into meaningful groups. Explain the steps involved in the chosen technique and discuss how it can be applied to achieve the objective.", 5, OL([
    "<b>Method:</b> <b>K-means clustering</b>, with <b>PCA</b> first to reduce the high dimensionality. K-means is simple and scales well to 500,000 records (hierarchical clustering would be too slow at this size).",
    "<b>Prepare the data:</b> clean missing values, encode categorical features (demographics), and <b>scale</b> the features (StandardScaler) because K-means uses distances. Apply PCA to keep the few components that explain most of the variance.",
    "<b>Choose k:</b> use the <b>elbow method</b> (plot WCSS / inertia against k) or the silhouette score.",
    "<b>Run K-means:</b> (1) randomly choose k data points as the initial centroids; (2) assign each customer to the closest centroid (Euclidean distance); (3) re-compute each centroid as the mean of its cluster; (4) repeat steps 2 and 3 until the assignments stop changing (convergence).",
    "<b>Apply it to the objective:</b> profile each cluster by its centroid (average spend, purchase frequency, browsing time, ratings) and give it a name, e.g. high-value loyal buyers, bargain hunters, window shoppers. Marketing then targets each segment differently: loyalty rewards, discount campaigns, personalised recommendations. Re-run periodically as behaviour changes."]), "Q25"],
  ["A ride-hailing company is facing challenges in determining the optimal fare for rides based on various factors such as distance, time of day, location, traffic conditions, and demand. The company aims to maximize revenue while ensuring customer satisfaction and competitiveness in the market. Explain how machine learning can be used to address this challenge, detailing the steps involved in building an effective pricing model.", 5, OL([
    "<b>Frame the problem:</b> the fare is a continuous value, so this is a <b>supervised regression</b> problem (dynamic pricing): learn fare = f(distance, time of day, location, traffic, demand) from historical rides.",
    "<b>Collect and prepare data:</b> past trips with fare, distance, duration, pick-up / drop-off zone, time, traffic, weather, number of requests versus available drivers, and whether the customer accepted the price. Clean missing values and outliers, encode categorical features (zone, day), scale numeric ones.",
    "<b>Feature engineering:</b> rush-hour and weekend flags, demand-to-supply ratio per zone, estimated trip time, special events, competitor prices.",
    "<b>Train and select a model:</b> split into training and test sets; start with linear regression as a baseline, then try decision tree / <b>random forest or gradient boosting (XGBoost)</b> regressors, which capture non-linear effects; tune hyperparameters with cross-validation.",
    "<b>Evaluate:</b> MAE, RMSE and R² on the test set; check there is no overfitting. Also check business measures: revenue per ride, ride acceptance rate, customer complaints.",
    "<b>Deploy and monitor:</b> serve real-time fare predictions in the app, apply business rules (price caps so surge prices stay fair and competitive), A/B test against the old pricing, and retrain regularly as demand patterns change."]) +
    TIP("Five marks = five clear steps. The pipeline (data → pre-processing → features → model → evaluation → deployment) is the answer; always tie each step back to the ride-hailing factors in the question."), "Q26"],
  ["Explain the steps involved in implementing the <b>Stochastic Gradient Descent (SGD)</b> algorithm for optimizing a machine learning model. Highlight how it differs from traditional gradient descent and discuss its advantages and limitations.", 5, OL([
    "<b>Steps:</b> (1) initialise the weights randomly and choose a learning rate η; (2) shuffle the training data; (3) take <b>one training example</b> (or a small mini-batch); (4) compute the prediction and the gradient of the loss for that example only; (5) update the weights: w ← w − η · ∇L; (6) repeat for every example (one pass = one epoch) and for several epochs until the loss converges.",
    "<b>Difference from traditional (batch) gradient descent:</b> batch GD computes the gradient over the <b>whole dataset</b> before making one update, so each step is exact but expensive. SGD updates after <b>every example</b>, so there are many cheap, noisy updates per epoch.",
    "<b>Advantages:</b> much faster per update and uses little memory, so it scales to very large datasets and online / streaming data; the noise in the updates can help it escape local minima and saddle points.",
    "<b>Limitations:</b> the path to the minimum is noisy, so the loss fluctuates and SGD oscillates around the minimum instead of settling exactly; it is sensitive to the learning rate (often needs a decaying schedule) and to feature scaling; single-example updates cannot use vectorised hardware well.",
    "<b>In practice:</b> <b>mini-batch</b> gradient descent (e.g. 32 examples per update) is the compromise, often with momentum or Adam to smooth the updates."]) +
    TB(["", "Batch gradient descent", "Stochastic gradient descent"], [["Data per update", "Whole dataset", "One example"], ["Updates per epoch", "One", "As many as there are examples"], ["Speed on big data", "Slow, memory heavy", "Fast, light"], ["Path to minimum", "Smooth, stable", "Noisy, fluctuating"]]), "Q27"]]}
]}
);

/* Extra AdaBoost calculation practice in the style of paper A (not from the lecturer). */
const ADA_F = FX("ε = Σ weights of misclassified instances &nbsp;·&nbsp; α = ½ · ln((1 − ε) ÷ ε) &nbsp;·&nbsp; new weight = old weight × e^(±α), then divide by the total");
PAPERS.push(
{ name: "AdaBoost calculation practice (like paper A)", real: true, tag: "Extra practice · 6 questions · full working",
  note: "Extra practice written in the style of revision class paper A; these questions are not from the lecturer. Every answer uses the same three formulas:" + ADA_F + "Use the natural log (ln) on your calculator and keep 3 or 4 decimal places.",
  qs: [
 { t: "Question 1 · Error, alpha and weight update", m: "10 marks",
   intro: "A bank trains AdaBoost on 200 labelled transactions, each with an equal initial weight. The first decision stump misclassifies 30 transactions.",
   parts: [
  ["State the initial weight of each instance and calculate the weighted classification error of the first stump.", 2, OL([
    "Initial weight: w = 1 ÷ N = 1 ÷ 200 = <b>0.005</b>.",
    "ε<sub>1</sub> = 30 × 0.005 = <b>0.15</b>."])],
  ["Calculate the importance (alpha) of the first stump.", 3, OL([
    "α<sub>1</sub> = ½ · ln((1 − 0.15) ÷ 0.15) = ½ · ln(0.85 ÷ 0.15) = ½ · ln(5.667).",
    "ln(5.667) = 1.735.",
    "α<sub>1</sub> = 0.5 × 1.735 = <b>0.867</b>."])],
  ["Calculate the new weight of (i) a misclassified instance and (ii) a correctly classified instance, after normalisation.", 5, OL([
    "e^α = e^0.867 = 2.380 and e^−α = 1 ÷ 2.380 = 0.420.",
    "Misclassified (weight goes up): 0.005 × 2.380 = 0.01190.",
    "Correct (weight goes down): 0.005 × 0.420 = 0.00210.",
    "Total: Z = 30 × 0.01190 + 170 × 0.00210 = 0.357 + 0.357 = 0.714.",
    "Normalised: misclassified = 0.01190 ÷ 0.714 = <b>0.01667</b>; correct = 0.00210 ÷ 0.714 = <b>0.00294</b>."]) +
    TIP("Quick check: after normalising, the misclassified instances always hold exactly half of the total weight. 30 × 0.01667 = 0.5 and 170 × 0.00294 = 0.5. So the shortcut is 0.5 ÷ 30 and 0.5 ÷ 170.")]]},
 { t: "Question 2 · Two full rounds on a small dataset", m: "12 marks",
   intro: "A dataset has 10 instances with equal initial weights. In round 1 the weak classifier misclassifies 3 instances.",
   parts: [
  ["Calculate ε<sub>1</sub> and α<sub>1</sub>.", 4, OL([
    "Initial weight = 1 ÷ 10 = 0.1.",
    "ε<sub>1</sub> = 3 × 0.1 = <b>0.30</b>.",
    "α<sub>1</sub> = ½ · ln(0.70 ÷ 0.30) = ½ · ln(2.333) = ½ × 0.847.",
    "α<sub>1</sub> = <b>0.424</b>."])],
  ["Calculate the normalised weights for round 2.", 4, OL([
    "e^0.424 = 1.528; e^−0.424 = 0.655.",
    "Misclassified: 0.1 × 1.528 = 0.1528. Correct: 0.1 × 0.655 = 0.0655.",
    "Total: Z = 3 × 0.1528 + 7 × 0.0655 = 0.458 + 0.458 = 0.917.",
    "Normalised: misclassified = 0.1528 ÷ 0.917 = <b>0.1667</b>; correct = 0.0655 ÷ 0.917 = <b>0.0714</b>. (Check: 3 × 0.1667 + 7 × 0.0714 = 1.)"])],
  ["In round 2 the new classifier misclassifies 2 instances, both of which were classified <b>correctly</b> in round 1. Calculate ε<sub>2</sub> and α<sub>2</sub>.", 4, OL([
    "Use the <b>new</b> weights, not 0.1: each of these two instances weighs 0.0714.",
    "ε<sub>2</sub> = 2 × 0.0714 = <b>0.143</b>.",
    "α<sub>2</sub> = ½ · ln((1 − 0.143) ÷ 0.143) = ½ · ln(6) = ½ × 1.792.",
    "α<sub>2</sub> = <b>0.896</b>. The second classifier has a lower weighted error, so it gets a bigger say than the first (0.896 against 0.424)."]) +
    TRAP("From round 2 onwards the error is <b>not</b> “number wrong ÷ N”. 2 ÷ 10 = 0.2 is wrong here; you must add the current weights of the misclassified instances.")]]},
 { t: "Question 3 · Interpreting alpha", m: "8 marks",
   intro: "Four weak classifiers have weighted errors of 0.10, 0.40, 0.50 and 0.60.",
   parts: [
  ["Calculate alpha for each classifier.", 4, TB(["ε", "(1 − ε) ÷ ε", "ln", "α = ½ · ln"], [["0.10", "0.90 ÷ 0.10 = 9", "2.197", "<b>1.099</b>"], ["0.40", "0.60 ÷ 0.40 = 1.5", "0.405", "<b>0.203</b>"], ["0.50", "0.50 ÷ 0.50 = 1", "0", "<b>0</b>"], ["0.60", "0.40 ÷ 0.60 = 0.667", "−0.405", "<b>−0.203</b>"]])],
  ["Explain what these four values tell you about how AdaBoost treats each classifier.", 4, OL([
    "ε = 0.10: a strong learner, large positive α, so it has a big say in the final vote.",
    "ε = 0.40: only slightly better than guessing, small positive α, so a small say.",
    "ε = 0.50: no better than random guessing, α = 0, so it contributes nothing.",
    "ε = 0.60: worse than guessing, α is negative, so its vote is counted in reverse. This is why a weak learner must have ε &lt; 0.5."])]]},
 { t: "Question 4 · The final weighted vote", m: "6 marks",
   intro: "A trained AdaBoost fraud model has three stumps with α<sub>1</sub> = 0.42, α<sub>2</sub> = 0.65 and α<sub>3</sub> = 1.10. Each stump outputs +1 (fraud) or −1 (legitimate). The final prediction is H(x) = sign(Σ α<sub>t</sub> · h<sub>t</sub>(x)).",
   parts: [
  ["For transaction X the stumps predict +1, +1, −1. What is the final prediction?", 3, OL([
    "Score = 0.42 × (+1) + 0.65 × (+1) + 1.10 × (−1).",
    "Score = 0.42 + 0.65 − 1.10 = <b>−0.03</b>.",
    "The sign is negative, so the final prediction is <b>−1: legitimate</b>, even though two of the three stumps voted fraud. The most accurate stump outweighs the other two."])],
  ["For transaction Y the stumps predict −1, +1, +1. What is the final prediction?", 3, OL([
    "Score = −0.42 + 0.65 + 1.10.",
    "Score = <b>+1.33</b>.",
    "The sign is positive, so the final prediction is <b>+1: fraud</b>."])]]},
 { t: "Question 5 · Unequal weights: which stump is chosen?", m: "8 marks",
   intro: "At the start of a round, five instances have the weights 0.1, 0.1, 0.2, 0.2 and 0.4 (instances 1 to 5). Stump A misclassifies instances 1 and 3. Stump B misclassifies only instance 5.",
   parts: [
  ["Calculate the weighted error of each stump.", 2, OL([
    "Stump A: ε = 0.1 + 0.2 = <b>0.30</b>.",
    "Stump B: ε = <b>0.40</b>."])],
  ["Which stump does AdaBoost select in this round, and why?", 2, OL([
    "<b>Stump A</b>, because AdaBoost picks the weak learner with the lowest <b>weighted</b> error (0.30 &lt; 0.40).",
    "Stump B makes fewer mistakes (1 against 2), but its mistake is on the heaviest instance, one that earlier rounds kept getting wrong."])],
  ["Calculate alpha for the selected stump and the normalised weights for the next round.", 4, OL([
    "α = ½ · ln(0.70 ÷ 0.30) = ½ × 0.847 = <b>0.424</b>; e^α = 1.528, e^−α = 0.655.",
    "Misclassified: instance 1 = 0.1 × 1.528 = 0.1528; instance 3 = 0.2 × 1.528 = 0.3055.",
    "Correct: instance 2 = 0.1 × 0.655 = 0.0655; instance 4 = 0.2 × 0.655 = 0.1309; instance 5 = 0.4 × 0.655 = 0.2619.",
    "Total Z = 0.9166. Normalised weights (instances 1 to 5): <b>0.167, 0.071, 0.333, 0.143, 0.286</b>. (Check: they sum to 1, and the misclassified pair holds 0.167 + 0.333 = 0.5.)"])]]},
 { t: "Question 6 · Working backwards from alpha", m: "6 marks",
   intro: "The first weak classifier trained on 80 equally weighted instances is given an importance of α = 0.549.",
   parts: [
  ["Calculate its weighted classification error.", 4, OL([
    "Rearrange: 2α = ln((1 − ε) ÷ ε), so (1 − ε) ÷ ε = e^(2α).",
    "e^(2 × 0.549) = e^1.098 = 3.",
    "1 − ε = 3ε, so 1 = 4ε.",
    "ε = <b>0.25</b>. (In general ε = 1 ÷ (1 + e^(2α)).)"])],
  ["How many instances did it misclassify?", 2, OL([
    "Each instance has weight 1 ÷ 80 = 0.0125.",
    "Number misclassified = 0.25 ÷ 0.0125 = <b>20 instances</b> (25% of 80)."])]]}
]}
);
