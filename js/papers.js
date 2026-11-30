/* Written mock papers: 4 questions x 10 marks. part = [question, marks, model answer HTML] */
const PAPERS = [
{ name: "Written paper 1", qs: [
 { t: "Question 1 · Introduction to ML", parts: [
  ["Define machine learning and explain T, P and E for a spam filter.", 4, OL(["ML gives computers the ability to learn from data and improve with experience without being explicitly programmed (Samuel).", "T (task): identify spam emails.", "P (performance): % of spam filtered and % of ham wrongly filtered.", "E (experience): a dataset of emails labelled by users."])],
  ["Differentiate supervised, unsupervised and reinforcement learning, with one example each.", 6, OL(["Supervised: learns from labelled examples; e.g. spam detection.", "Unsupervised: no labels, finds hidden structure; e.g. customer segmentation.", "Reinforcement: learns actions from rewards after sequences of states; e.g. a robot learning to walk."])]]},
 { t: "Question 2 · Supervised learning", parts: [
  ["A classifier is tested on 200 images: 170 contain cats, 30 do not. It predicts 160 as cats, of which 140 are correct. Build the confusion matrix and compute accuracy, precision and recall.", 6, OL(["TP = 140. FP = 160 − 140 = 20. FN = 170 − 140 = 30. TN = 30 − 20 = 10.", "Accuracy = (TP + TN) ÷ total = 150 ÷ 200 = <b>75%</b>.", "Precision = TP ÷ (TP + FP) = 140 ÷ 160 = <b>87.5%</b>.", "Recall = TP ÷ (TP + FN) = 140 ÷ 170 = <b>82.4%</b>."])],
  ["Explain overfitting and underfitting.", 4, OL(["Underfitting: the training error is too large; the model is too simple (low capacity).", "Overfitting: the training error is small but the generalization error is large; the model has learnt noise (capacity too high)."])]]},
 { t: "Question 3 · Unsupervised learning", parts: [
  ["State the four steps of the k-means algorithm.", 4, OL(["Randomly choose k data points as the initial centroids.", "Assign each data point to the closest centroid.", "Re-compute the centroids from the current cluster memberships.", "Repeat steps 2 and 3 until the convergence criterion is met."])],
  ["Points A(1,1), B(2,1), C(4,3), D(5,4); initial centroids c1 = (1,1), c2 = (5,4). Do one iteration.", 6, OL(["A: distance to c1 = 0, to c2 = 5 → cluster 1.", "B: to c1 = 1, to c2 = √(9 + 9) = 4.24 → cluster 1.", "C: to c1 = √(9 + 4) = 3.61, to c2 = √(1 + 1) = 1.41 → cluster 2.", "D: to c1 = 5, to c2 = 0 → cluster 2.", "New c1 = mean of A, B = (1.5, 1). New c2 = mean of C, D = (4.5, 3.5)."])]]},
 { t: "Question 4 · Neural networks", parts: [
  ["Map the parts of a biological neuron to an artificial neuron.", 4, OL(["Dendrite → inputs.", "Soma / cell nucleus → node.", "Synapses → weights.", "Axon → output."])],
  ["A neuron has inputs (1, 0.5), weights (0.4, −0.2) and bias 0.1. Compute the output with (i) sigmoid, (ii) ReLU.", 6, OL(["Weighted sum = 0.4 × 1 + (−0.2) × 0.5 + 0.1 = 0.4 − 0.1 + 0.1 = 0.4.", "(i) Sigmoid: 1 ÷ (1 + e^(−0.4)) = 1 ÷ 1.670 = <b>0.599</b>.", "(ii) ReLU: max(0, 0.4) = <b>0.4</b>."])]]}
]},
{ name: "Written paper 2", qs: [
 { t: "Question 1 · Data preparation", parts: [
  ["Explain rescaling, standardization, normalization and binarization.", 4, OL(["Rescaling (MinMaxScaler): puts attributes into the range 0 to 1.", "Standardization (StandardScaler): mean 0 and standard deviation 1.", "Normalization (Normalizer): each row rescaled to length 1.", "Binarization: values above a threshold become 1, others 0."])],
  ["Ages: 20, 30, 40, 60. Compute the min-max scaled value of each.", 4, OL(["Formula: (x − min) ÷ (max − min), with min = 20, max = 60, range 40.", "20 → 0; 30 → 10 ÷ 40 = 0.25; 40 → 0.5; 60 → 1."])],
  ["Why must the scaler be fitted on the training set only?", 2, OL(["Fitting on test data leaks information about the test set into training.", "So use fit_transform on the training set and transform on the test set."])]]},
 { t: "Question 2 · Regression", parts: [
  ["Explain p0 and p1 in simple linear regression and how the best line is chosen.", 4, OL(["y = p0 + p1·x. p0 is the bias or intercept; p1 is the slope.", "The best line has the minimum error: the smallest sum of squared differences between actual and predicted values (ordinary least squares)."])],
  ["Data (1, 3), (2, 5), (3, 7). Compute the cost J = (1/(2m)) Σ(ŷ − y)² for the line ŷ = 2x.", 4, OL(["Predictions: 2, 4, 6.", "Errors: −1, −1, −1; squares 1, 1, 1; sum 3.", "m = 3, so J = 3 ÷ (2 × 3) = <b>0.5</b>."])],
  ["Give one pro and one con of decision tree regression.", 2, OL(["Pro: interpretable; no feature scaling needed.", "Con: poor results on small datasets; overfits easily."])]]},
 { t: "Question 3 · Ensemble learning", parts: [
  ["Compare bagging and boosting.", 6, TB(["", "Bagging", "Boosting"], [["Training", "Independent, in parallel", "Sequential"], ["Data", "Different bootstrap samples", "Focus on previous errors"], ["Combination", "Averaging / voting", "Weighted by accuracy"], ["Reduces", "Variance", "Bias and variance"], ["Example", "Random Forest", "AdaBoost, XGBoost"]])],
  ["What is the out-of-bag error and why is it useful?", 4, OL(["Each bootstrap sample leaves out about 1/3 of the data points.", "The OOB error is the average prediction error on these left-out points across all trees.", "It estimates the generalization error without a separate validation set or cross-validation."])]]},
 { t: "Question 4 · Hidden Markov model", parts: [
  ["Define an HMM and its two sets of probabilities.", 4, OL(["A statistical model of the relationship between a sequence of observations and a sequence of hidden states.", "Transition probabilities: moving from one hidden state to another.", "Emission probabilities: observing an output given a hidden state."])],
  ["Weather HMM: start (Sunny 0.6, Rainy 0.4); transitions Sunny→Sunny 0.7, Sunny→Rainy 0.3, Rainy→Rainy 0.7; emissions Dry|Sunny 0.9, Wet|Sunny 0.1, Dry|Rainy 0.2, Wet|Rainy 0.8. Compute (i) P(first observation Dry); (ii) P(states Sunny, Rainy and observations Dry, Wet).", 6, OL(["(i) Sum over the two possible first states: 0.6 × 0.9 + 0.4 × 0.2.", "= 0.54 + 0.08 = <b>0.62</b>.", "(ii) Multiply along the path: start Sunny 0.6 × Dry|Sunny 0.9 × Sunny→Rainy 0.3 × Wet|Rainy 0.8.", "= <b>0.1296</b>."])]]}
]},
{ name: "Written paper 3", qs: [
 { t: "Question 1 · Classification", parts: [
  ["Explain how logistic regression classifies, and compute the prediction for z = 2.", 5, OL(["It computes z = p0 + p1·X and passes it through the sigmoid, which squeezes it into 0 to 1.", "The output is the probability of class 1; above 0.5 predicts class 1.", "Sigmoid(2) = 1 ÷ (1 + e^(−2)) = 1 ÷ 1.135 = <b>0.881</b> → class 1."])],
  ["Explain the idea of a Support Vector Machine.", 3, OL(["It finds a separating hyperplane between the classes.", "It is a large margin classifier: it chooses the hyperplane with the largest distance to the nearest sample points.", "Kernel SVM handles non-linear problems."])],
  ["TP = 40, FP = 10, FN = 20, TN = 30. Compute the F score.", 2, OL(["Precision = 40 ÷ 50 = 0.8; recall = 40 ÷ 60 = 0.667.", "F = 2 × 0.8 × 0.667 ÷ (0.8 + 0.667) = <b>0.727</b>."])]]},
 { t: "Question 2 · PCA", parts: [
  ["What is dimensionality reduction and why is it important?", 4, OL(["Reducing the number of input features while keeping as much information as possible.", "It fights the curse of dimensionality.", "Less computation and fewer parameters; simpler, more robust models.", "Enables visualisation in 2 or 3 dimensions."])],
  ["Explain what PCA does and its three objectives.", 4, OL(["It centres the data at the origin and rotates the axes: z = Wᵀ(x − m), W = eigenvectors of the covariance matrix.", "Reduce dimensionality; maximize variance; produce uncorrelated (orthogonal) components."])],
  ["explained_variance_ratio_ is [0.83, 0.17]. Interpret.", 2, OL(["The first principal component captures 83% of the variance.", "Keeping only it loses 17% of the information."])]]},
 { t: "Question 3 · Deep learning", parts: [
  ["Define deep learning and say how it differs from classical ML regarding features.", 3, OL(["A subfield of ML based on neural networks with many layers.", "Classical ML needs feature engineering by domain experts.", "Deep learning extracts features automatically from raw data."])],
  ["Compare sigmoid and ReLU.", 4, OL(["Sigmoid: output 0 to 1; derivative near 0 far from the centre → vanishing gradient.", "ReLU: max(0, x); faster convergence, simple calculation, alleviates vanishing gradient.", "ReLU drawbacks: no upper bound, not differentiable at 0."])],
  ["Loss = (w − 3)². Starting from w = 0 with η = 0.1, do two gradient-descent steps.", 3, OL(["Gradient = 2(w − 3).", "Step 1: gradient = −6; w = 0 − 0.1 × (−6) = 0.6.", "Step 2: gradient = −4.8; w = 0.6 + 0.48 = <b>1.08</b>."])]]},
 { t: "Question 4 · CNN", parts: [
  ["Describe the three types of layer in a CNN.", 6, OL(["Convolutional layer: the core block; a dot product between a learnable kernel and the receptive field produces a feature map.", "Pooling layer: subsamples the feature map; invariance to small distortions.", "Fully connected layer: combines the features for the final classification."])],
  ["A 32 × 32 image passes through a 5 × 5 convolution (stride 1, no padding) and then 2 × 2 pooling. Give the sizes.", 4, OL(["Output size = (n − f + 2p) ÷ s + 1.", "Convolution: (32 − 5 + 0) ÷ 1 + 1 = <b>28 × 28</b>.", "Pooling halves each side: <b>14 × 14</b>."])]]}
]},
{ name: "Written paper 4", qs: [
 { t: "Question 1 · Backpropagation", parts: [
  ["State the steps of the backpropagation algorithm.", 4, OL(["Initialise the weights at random and choose a learning rate.", "Forward pass: compute the outputs layer by layer.", "Backward pass: compute the error at the output and propagate it back to the hidden units.", "Update all weights by gradient descent; repeat."])],
  ["Lecture network: y3 = 0.982, y4 = 0.5, y5 = 0.51, target 1, w35 = 2, w45 = 4. Compute δ5, δ4 and δ3.", 6, OL(["δ5 = y5(1 − y5)(target − y5) = 0.51 × 0.49 × 0.49 = <b>0.1225</b>.", "δ4 = y4(1 − y4) × w45 × δ5 = 0.5 × 0.5 × 4 × 0.1225 = <b>0.1225</b>.", "δ3 = y3(1 − y3) × w35 × δ5 = 0.982 × 0.018 × 2 × 0.1225 = <b>0.0043</b>."])]]},
 { t: "Question 2 · Cross-entropy", parts: [
  ["Why is cross-entropy preferred to the quadratic cost for classification?", 4, OL(["With the quadratic cost a saturated sigmoid neuron has a gradient near zero, so learning is slow.", "Cross-entropy measures the distance between predicted probabilities and the truth and avoids this slowdown."])],
  ["Compute the binary cross-entropy (natural log) for (i) y = 1, ŷ = 0.8; (ii) y = 0, ŷ = 0.8.", 6, OL(["L = −(y ln ŷ + (1 − y) ln(1 − ŷ)).", "(i) L = −ln(0.8) = <b>0.223</b>.", "(ii) L = −ln(1 − 0.8) = −ln(0.2) = <b>1.609</b>.", "The wrong confident prediction gets the larger loss."])]]},
 { t: "Question 3 · LLMs", parts: [
  ["Define a large language model and name three components of the transformer architecture.", 5, OL(["An AI algorithm using neural networks with lots of parameters to process human language, trained by self-supervised learning.", "Input embeddings; positional encoding; self-attention; feed-forward network; multi-head attention; layer normalization; output softmax layer (any three)."])],
  ["Give two advantages and three challenges of LLMs.", 5, OL(["Advantages: zero-shot learning; can be fine-tuned; handle vast data; automate language tasks.", "Challenges: cost of computing power; months of training; obtaining data legally; carbon footprint."])]]},
 { t: "Question 4 · Ensemble and trees", parts: [
  ["Explain how a Random Forest works.", 5, OL(["It is bagging for decision trees.", "Each tree is trained on a bootstrap sample of the data.", "At each split only a random subset of features is considered.", "Prediction: majority vote (classification) or average (regression)."])],
  ["Explain the bias-variance trade-off and how ensembles help.", 5, OL(["Bias: model too simple → underfitting.", "Variance: model too sensitive to the training data → overfitting.", "Bagging reduces variance; boosting reduces bias and variance."])]]}
]},
{ name: "Written paper 5 (integrated: bank customer churn)", qs: [
 { t: "Question 1 · Framing and data", parts: [
  ["<b>Scenario for the whole paper:</b> a bank has 10,000 customer records (age, balance, products, country, exited yes/no) and wants to predict who will leave.<br><br>State the learning paradigm and task type, and give T, P, E.", 5, OL(["Supervised learning, because the label 'exited' is known.", "Classification: two discrete classes.", "T: predict whether a customer will churn.", "P: accuracy, precision and recall on unseen customers.", "E: the 10,000 historical labelled records."])],
  ["Describe the pre-processing needed.", 5, OL(["Encode categorical columns (country, gender) with label / one-hot encoding.", "Split into training and test sets.", "Scale the numeric features (StandardScaler or MinMaxScaler), fitted on the training set only.", "Select relevant features (drop the customer ID)."])]]},
 { t: "Question 2 · Model choice", parts: [
  ["Compare logistic regression and random forest for this problem.", 6, OL(["Logistic regression: probabilistic, shows significance of features, simple; limited by its assumptions.", "Random forest: powerful and accurate on non-linear problems; not interpretable; need to choose the number of trees.", "Start with logistic regression as a baseline, then try the forest."])],
  ["Design an ANN for it in Keras terms.", 4, OL(["Sequential model.", "Hidden Dense layers with ReLU, e.g. 16 then 8 units.", "Output Dense(1, sigmoid).", "Compile with binary_crossentropy and the adam optimizer; train with batch_size 32 for several epochs."])]]},
 { t: "Question 3 · Evaluation", parts: [
  ["On 1,000 test customers: 200 actually left. The model flags 250, of which 150 really left. Compute accuracy, precision and recall.", 6, OL(["TP = 150; FP = 250 − 150 = 100; FN = 200 − 150 = 50; TN = 800 − 100 = 700.", "Accuracy = (150 + 700) ÷ 1000 = <b>85%</b>.", "Precision = 150 ÷ 250 = <b>60%</b>.", "Recall = 150 ÷ 200 = <b>75%</b>."])],
  ["Which metric matters most to the bank and why?", 4, OL(["Recall: missing a customer who leaves (false negative) loses income.", "A false positive only costs a retention offer.", "So prefer high recall, accepting lower precision."])]]},
 { t: "Question 4 · Beyond prediction", parts: [
  ["The bank also wants customer groups for marketing, with no labels. Propose a method.", 5, OL(["Unsupervised learning: clustering with k-means.", "Scale the features, choose k, run assign / update until convergence.", "Interpret each cluster (e.g. young low-balance, older high-balance).", "Optionally reduce to 2-D with PCA to visualise."])],
  ["Give two risks of deploying the churn model and a safeguard for each.", 5, OL(["Concept drift: customer behaviour changes; retrain regularly.", "Overfitting: monitor validation loss, use regularisation or early stopping.", "Interpretability: staff must explain decisions; use an interpretable model or feature importances."])]]}
]},
{ name: "Written paper 6 (integrated: hospital imaging)", qs: [
 { t: "Question 1 · CNN design", parts: [
  ["<b>Scenario for the whole paper:</b> a hospital wants to classify chest X-rays as normal or pneumonia.<br><br>Explain why a CNN suits this task.", 4, OL(["CNNs excel at image processing.", "They learn the hierarchy of features directly from the data: edges → shapes → patterns.", "They avoid complex pre-processing and take the original image as input."])],
  ["A 64 × 64 X-ray goes through: 3 × 3 convolution (stride 1, no padding), 2 × 2 pooling, 3 × 3 convolution, 2 × 2 pooling. Give the size after each stage.", 6, OL(["Convolution: 64 − 3 + 1 = 62 → 62 × 62.", "Pooling: 31 × 31.", "Convolution: 31 − 3 + 1 = 29 → 29 × 29.", "Pooling: 29 ÷ 2 = 14 (rounded down) → 14 × 14."])]]},
 { t: "Question 2 · Training", parts: [
  ["Which output activation and loss should be used, and why?", 4, OL(["Two classes → one output neuron with a sigmoid giving P(pneumonia).", "Binary cross-entropy loss: it measures the distance from the truth and avoids the saturation slowdown of the quadratic cost."])],
  ["Training accuracy is 99% and validation accuracy 78%. Diagnose and give three remedies.", 6, OL(["Overfitting: small training error, large generalization error.", "Dropout.", "Early stopping when validation loss stops improving.", "Data augmentation or more data; L2 regularisation; a pre-trained model."])]]},
 { t: "Question 3 · Evaluation", parts: [
  ["Test set: 100 pneumonia, 100 normal. The model finds 90 of the pneumonia cases and wrongly flags 20 normal ones. Compute sensitivity, specificity, precision and accuracy.", 8, OL(["TP = 90, FN = 10, FP = 20, TN = 80.", "Sensitivity (recall) = 90 ÷ 100 = <b>90%</b>.", "Specificity = 80 ÷ 100 = <b>80%</b>.", "Precision = 90 ÷ 110 = <b>81.8%</b>.", "Accuracy = 170 ÷ 200 = <b>85%</b>."])],
  ["Which error is more dangerous here?", 2, OL(["A false negative: a sick patient is sent home.", "So sensitivity must be kept high."])]]},
 { t: "Question 4 · Wider system", parts: [
  ["The hospital wants an LLM to draft the radiology report from the result. Give two benefits and two risks.", 5, OL(["Benefits: fast, consistent text (NLG / automated reporting); frees radiologists' time.", "Risks: factual errors in the generated text; bias; privacy of patient data.", "Keep a human in the loop to check every report."])],
  ["Explain how an ensemble could improve the classifier.", 5, OL(["Train several models and combine their predictions by voting or averaging.", "Bagging: train on bootstrap samples to reduce variance.", "Stacking: a meta-model learns how to combine different networks.", "Result: more accurate and more robust predictions."])]]}
]}
];
