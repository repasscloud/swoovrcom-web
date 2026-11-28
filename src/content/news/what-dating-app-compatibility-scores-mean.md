---
title: "What does a dating app compatibility score actually mean?"
description: "What relationship science says about matching by personality, and why Swoovr is exploring a way to compare what people say they want."
date: 2026-11-28
draft: true
category: "Product philosophy"
author: Swoovr team
---

Imagine two profiles with a 95% match. One person wants children. The other is certain they don’t. They could agree on almost every lifestyle question a dating app could ask and still have a fundamental difference about the future. Before the percentage can help either person, they need to know what went into it, what was left out and what the number describes.

Dating apps solve a real problem by making it easier to encounter people you might never otherwise meet. A questionnaire can also make a difficult topic easier to raise. A claim that an algorithm can identify who you’ll be attracted to, or who you’ll build a satisfying relationship with, makes a different promise. Each outcome needs its own evidence. That distinction between access and successful matchmaking was already central to Finkel and colleagues’ 2012 review, and it still matters when a score arrives with the polish of a probability. [Finkel et al., 2012](https://pubmed.ncbi.nlm.nih.gov/26173279/).

## A score is only as informative as what it measures

A calculation can be mathematically correct while its interpretation remains scientifically unsupported. If a system returns the same number every time it sees the same input, that tells you something about the software. To learn whether it measures a person’s sociability, you need evidence about people, questionnaires and the meaning of the scores. To learn whether it helps two people decide to meet, you need a different kind of test again.

| Concept | What it asks |
| --- | --- |
| Mathematical correctness | Does the calculation follow its stated rules? |
| Statistical correlation | How strongly do the measured variables move together? |
| Statistical significance | How unusual would a result at least this extreme be under a specified null model and its assumptions? |
| Measurement reliability | Do repeated measurements or comparable sets of questions give sufficiently stable results when the characteristic is stable? |
| Construct validity | Does the evidence support interpreting the score as the particular characteristic it claims to measure? |
| Predictive validity | Does the score forecast a defined outcome in data that were unavailable when the method was developed? |
| External validity | How well do findings travel to other people, settings, languages or time periods? |
| Scientific replication | Do new data collected in an independent study support the finding? |
| Practical usefulness | Does the result improve a real decision enough to justify its costs, risks and complexity? |

A large dataset can make a small association easier to detect. A model can process a long questionnaire quickly. A precise display can communicate exactly what a calculation returned. Each is useful in the right context. None answers the question of whether the questionnaire captures what users think it captures. Even a reliable instrument can consistently measure the wrong thing. A weekly tally of social events may reliably count outings while missing whether people enjoy them, how much choice they had or how they behave among close friends. Validation is about the intended interpretation and use of a score. [Standards for Educational and Psychological Testing](https://www.testingstandards.net/open-access-files.html).

## What an AI-generated personality model can learn

Duolicious offers an unusually detailed case study. In January 2024 it described a system built from 2,005 yes-or-no questions and 47 dimensions spanning personality, habits and political outlook, among other things. For its worked example, it asked ChatGPT to answer each question as an introvert and as an extrovert, five times in each role, on a 0–10 scale. One demonstration used 50 responses per role to show the distributions more clearly. This was an offline step that turned model output into lookup values. The app could then score a new answer without asking ChatGPT to evaluate a member or a prospective pair in real time. [Duolicious, January 2024](https://duolicious.app/blog/psychoanalysing-chatgpt-using-statistics-to-make-a-decent-dating-app/).

In the published example, the developers used the model’s means and standard deviations to fit bell curves. They treated scores below and above five as approximating no and yes, and assumed an equal split between introverts and extroverts to turn areas under those curves into estimates for each answer and trait pole. Each member’s answer contributed to two tallies per dimension. A trait score was the tally for presence divided by the combined tally. Repeating this across dimensions gave each member a vector, a list of numbers that could be compared even when two people answered different questions. The design compresses a large questionnaire into a fixed-size representation and makes comparisons computationally cheap. Publishing the method makes those engineering choices open to scrutiny. [Duolicious, January 2024](https://duolicious.app/blog/psychoanalysing-chatgpt-using-statistics-to-make-a-decent-dating-app/).

For a worked example, let **E** denote the model’s extrovert role, **I** its introvert role, and **F** the fitted cumulative distribution for each role. The quantity **q** is the area between five and ten under that role’s fitted curve. With equal prior odds, the historical calculation divides the extrovert area by the sum of the two areas.

<div class="science-equation"><math display="block" aria-label="Estimated yes probability for a role equals the fitted cumulative probability at ten minus the cumulative probability at five"><semantics><mrow><msub><mi>q</mi><mi>E</mi></msub><mo>=</mo><msub><mi>F</mi><mi>E</mi></msub><mo>(</mo><mn>10</mn><mo>)</mo><mo>−</mo><msub><mi>F</mi><mi>E</mi></msub><mo>(</mo><mn>5</mn><mo>)</mo><mo>,</mo><mspace width="1em"/><mover><mi>P</mi><mo>^</mo></mover><mo>(</mo><mi>E</mi><mo>∣</mo><mtext>yes</mtext><mo>)</mo><mo>=</mo><mfrac><mrow><msub><mi>q</mi><mi>E</mi></msub></mrow><mrow><msub><mi>q</mi><mi>E</mi></msub><mo>+</mo><msub><mi>q</mi><mi>I</mi></msub></mrow></mfrac></mrow><annotation encoding="application/x-tex">q_E=F_E(10)-F_E(5),\qquad \widehat P(E\mid\mathrm{yes})=\frac{q_E}{q_E+q_I}</annotation></semantics></math></div>

If the fitted areas were 0.62 and 0.38, the model’s estimate would be 0.62. Those numbers are hypothetical areas chosen to demonstrate the calculation. Change the prior assumptions or the curves, and the estimate can change with them.

The crucial assumption is that variability between ChatGPT responses stands in for variability between people. Repeating a prompt measures the spread of responses produced by that model under those conditions. Even a much larger set of runs would refine estimates about that output distribution. A model asked to play an extrovert might associate the word with parties, taking the lead or public attention. Real people who score high on a validated extraversion measure can differ on all three. One may enjoy hosting friends and dislike crowds. Another may avoid public attention because of experience, local norms or practical constraints. A convincing character sketch gives us a hypothesis about how a question works. Human responses provide a way to test it.

Synthetic participants can help pilot a survey, surface unclear wording and generate hypotheses cheaply. Argyle and colleagues found that GPT-3 conditioned on demographic backstories reproduced some patterns in US political survey data. Bisbee and colleagues found that ChatGPT could approximate some average opinions while producing too little variation and different relationships between characteristics and answers. Their outputs also changed with prompt wording and timing. These studies tested political surveys, so their findings don’t quantify the accuracy of the Duolicious quiz. They show why a plausible average or fluent response gives limited evidence about the distribution a model is supposed to represent. [Argyle et al., 2023](https://doi.org/10.1017/pan.2023.2). [Bisbee et al., 2024](https://doi.org/10.1017/pan.2024.5).

Several assumptions in the 2024 description matter downstream. Two prototype roles and equal prior odds can simplify a calculation, while broad traits such as extraversion are commonly measured on a continuum. The published final scores were graded even though the simulations used opposing roles. A fitted normal curve can smooth a noisy sample, yet five bounded ratings per role offer little evidence about the shape or tails of real human responses. Equal odds affect the estimated probabilities. Summing item-level estimates into a trait score is an aggregation rule and would need separate calibration before the resulting number could be read as the probability of a human characteristic. If several questions ask variants of the same thing, their contributions may repeatedly count one source of information. Correlated dimensions can also give a theme more influence in a vector comparison. The blog does not establish that the dimensions exhaust the relevant traits or that independently chosen subsets of quiz items give equally interpretable scores. [Duolicious, January 2024](https://duolicious.app/blog/psychoanalysing-chatgpt-using-statistics-to-make-a-decent-dating-app/). [Soto and John, 2017](https://doi.org/10.1037/pspp0000096).

<figure class="science-figure">
<div class="science-lanes">
<div><strong>Synthetic evidence</strong><span>Persona prompt → repeated model outputs → estimated model response distribution</span></div>
<div><strong>Human evidence</strong><span>Recruit participants → collect responses → estimate the human response distribution</span></div>
</div>
<figcaption>Benchmarking asks whether the synthetic distribution and the relationships between answers hold up against independently collected human data.</figcaption>
</figure>

A human validation study could compare quiz results with established instruments, check whether comparable question sets agree and test whether items behave similarly across languages and groups. Self-report can itself be affected by wording, context and how people wish to present themselves. A strong study would also compare relevant behaviour or reports from people who know the participant, where appropriate and consensual. Testing several model versions and prompts against held-out human data would show which inferences survive those choices. A fit in one population or language would be evidence for that setting, with broader use requiring further testing.

## What cosine similarity measures

Draw an arrow from the origin to each member’s vector. Cosine similarity measures the angle between the arrows. Two arrows pointing in the same direction score 1, perpendicular arrows score 0, and arrows pointing in opposite directions score −1. For non-zero vectors **A** and **B**, multiply corresponding coordinates and add the products to get the dot product. Divide by the product of the vectors’ lengths.

<div class="science-equation"><math display="block" aria-label="Cosine similarity equals the dot product divided by the product of vector lengths"><semantics><mrow><mi>S</mi><mo>(</mo><mi>A</mi><mo>,</mo><mi>B</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>A</mi><mo>⋅</mo><mi>B</mi></mrow><mrow><mo>‖</mo><mi>A</mi><mo>‖</mo><mo>‖</mo><mi>B</mi><mo>‖</mo></mrow></mfrac><mo>=</mo><mfrac><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msub><mi>a</mi><mi>i</mi></msub><msub><mi>b</mi><mi>i</mi></msub></mrow><mrow><msqrt><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msup><msub><mi>a</mi><mi>i</mi></msub><mn>2</mn></msup></msqrt><msqrt><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msup><msub><mi>b</mi><mi>i</mi></msub><mn>2</mn></msup></msqrt></mrow></mfrac></mrow><annotation encoding="application/x-tex">S(A,B)=\frac{A\cdot B}{\lVert A\rVert\lVert B\rVert}=\frac{\sum_{i=1}^{d}a_i b_i}{\sqrt{\sum_{i=1}^{d}a_i^2}\sqrt{\sum_{i=1}^{d}b_i^2}}</annotation></semantics></math></div>

The January 2024 article described centring the trait percentages on zero before computing cosine similarity, then rescaling the result for display.

<div class="science-equation"><math display="block" aria-label="Historical match percentage equals fifty times one plus cosine similarity"><semantics><mrow><mi>M</mi><mo>(</mo><mi>A</mi><mo>,</mo><mi>B</mi><mo>)</mo><mo>=</mo><mn>50</mn><mo>[</mo><mn>1</mn><mo>+</mo><mi>S</mi><mo>(</mo><mi>A</mi><mo>,</mo><mi>B</mi><mo>)</mo><mo>]</mo></mrow><annotation encoding="application/x-tex">M(A,B)=50[1+S(A,B)]</annotation></semantics></math></div>

Take two hypothetical input vectors, **A = (0.8, 0.8)** and **B = (0.2, 0.2)**. These are already coordinates for the calculation. A is four times as long as B. Their dot product is 0.32 and the product of their lengths is also 0.32. Their cosine similarity is therefore 1.0, giving 100% under the historical conversion. The calculation describes identical direction. Whether length carries useful information depends on how the vector was made. If length encodes the intensity of a tendency or the amount of evidence available, ignoring it has consequences. With pure cosine, a zero-length vector has no defined direction. Even when the score is defined, angular alignment alone leaves attraction, chemistry, emotional connection, acceptable differences, expectations, boundaries and eventual relationship satisfaction unmeasured. [Duolicious, January 2024](https://duolicious.app/blog/psychoanalysing-chatgpt-using-statistics-to-make-a-decent-dating-app/).

<figure class="science-figure">
<div class="science-plot" role="img" aria-label="Two vectors share a 45 degree direction. A ends at 0.8, 0.8 and B ends at 0.2, 0.2. A is four times as long.">
<span class="science-axis science-axis-x" aria-hidden="true">Trait 1</span>
<span class="science-axis science-axis-y" aria-hidden="true">Trait 2</span>
<span class="science-vector science-vector-a" aria-hidden="true"></span>
<span class="science-vector science-vector-b" aria-hidden="true"></span>
<span class="science-point science-point-a" aria-hidden="true">A (0.8, 0.8)</span>
<span class="science-point science-point-b" aria-hidden="true">B (0.2, 0.2)</span>
<span class="science-origin" aria-hidden="true">0</span>
</div>
<figcaption>Both arrows start at zero and point in the same direction. Cosine uses the angle between the arrows, which is 0°, so their similarity is 1.</figcaption>
</figure>

The public repository snapshot we inspected uses a related but different calculation. It builds a 47-coordinate vector with 46 trait coordinates and a constant coordinate, normalises it, then scales its length by a weight based on answer count. A search query applies a dot product to those weighted vectors, rescales it and caps the display at 99. Mathematically, the dot product of the weighted vectors is the cosine between the normalised vectors multiplied by both answer-count weights. That makes the 100% example an illustration of pure cosine and the historical conversion. The repository shows what this pinned code does. It does not establish what code, configuration or question bank Duolicious runs in production. [Pinned vector construction](https://github.com/duolicious/duolicious/blob/588eb4417d4318518a96431beeb907604c49392e/backend/serviceshared/matching/personality.py#L122-L147). [Pinned search expression](https://github.com/duolicious/duolicious/blob/588eb4417d4318518a96431beeb907604c49392e/backend/service/api/search/sql/search.py#L194-L201).

## An answer can tell you something about another answer

In August 2024, Duolicious reported 24,534,316 answers from 98,406 members who had answered part of its quiz. The post reports Pearson correlations across pairs of questions. The examples below paraphrase the source questions. In particular, the prayer item was paired with a question about identifying as *spiritual or religious*. The food item asked whether putting ketchup on eggs was acceptable. [Duolicious, August 2024](https://duolicious.app/blog/why-does-duolicious-ask-me-irrelevant-questions/).

| Questionnaire items (paraphrased) | Reported Pearson r | r² |
| --- | ---: | ---: |
| Praying and identifying as spiritual or religious | 0.647 | 41.9% |
| Accepting ketchup on eggs and dipping fries in a milkshake | 0.235 | 5.5% |
| Accepting ketchup on eggs and eating pizza with a fork and knife | 0.178 | 3.2% |
| Accepting ketchup on eggs and examining mucus on a tissue after blowing one’s nose | 0.167 | 2.8% |

Pearson’s r measures the strength and direction of a linear association. With both answers coded as no = 0 and yes = 1, a positive value means that yes to one tends to go with yes to the other, relative to their base rates. A negative value means that yes to one tends to go with no to the other. A value near zero indicates little linear association in the data. In a simple least-squares regression with an intercept, r² is the fraction of the observed variation in one coded answer accounted for by a linear fit using the other answer in the same sample. Thus 5.5% is about the variation in a coded response. It carries no units of personality, causal influence or romantic success.

<div class="science-equation"><math display="block" aria-label="Pearson correlation equals the sum of paired centred products divided by the geometric mean of both sums of squares"><semantics><mrow><mi>r</mi><mo>=</mo><mfrac><mrow><mo>∑</mo><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>¯</mo></mover><mo>)</mo><mo>(</mo><msub><mi>y</mi><mi>i</mi></msub><mo>−</mo><mover><mi>y</mi><mo>¯</mo></mover><mo>)</mo></mrow><mrow><msqrt><mo>∑</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>¯</mo></mover><mo>)</mo></mrow><mn>2</mn></msup><mo>∑</mo><msup><mrow><mo>(</mo><msub><mi>y</mi><mi>i</mi></msub><mo>−</mo><mover><mi>y</mi><mo>¯</mo></mover><mo>)</mo></mrow><mn>2</mn></msup></msqrt></mrow></mfrac></mrow><annotation encoding="application/x-tex">r=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum_i(x_i-\bar x)^2\,\sum_i(y_i-\bar y)^2}}</annotation></semantics></math></div>

Here, **xᵢ** and **yᵢ** are one respondent’s two coded answers, and the bars above **x** and **y** denote the sample means. Every term pairs answers from the same respondent.

An unexpected item can contain real information. The question is what that information adds. Age, culture, community norms or even willingness to play along with silly questions could contribute to an association. Members opted into this app and answered parts of the quiz, and those who answered both questions may differ from those who skipped one or both. The total number of answers across the quiz gives no pair-specific sample size. Testing many pairs yields striking associations by chance, and selecting the strongest observed pairs can exaggerate their size. The post explicitly says it selected example questions and highlights extreme correlations around each. That is a limitation of the display as evidence for a general claim. The post does not provide pair-level sample sizes, uncertainty intervals, a multiple-comparison adjustment, an account of skipped answers, or an independent validation sample for the examples. Those omissions leave open how stable or representative the results are. [Duolicious, August 2024](https://duolicious.app/blog/why-does-duolicious-ask-me-irrelevant-questions/).

With enough independent observations, a small effect can be estimated precisely and clear a significance threshold while adding little to an actual decision. Before using a surprising item, we’d ask whether its association repeats, whether the item itself is reliably understood and whether it improves an outcome on independent data over a simple baseline. Most importantly, these coefficients are about answers given by the same person. To assess compatibility, the observation would have to involve two people and a defined outcome or a clearly specified comparison of their preferences.

## Finding the same person twice

Duolicious reported a useful exploratory check in the January post. Using a copy of its production database, one person created two accounts and answered 100 questions on each, with no overlap between the sets. With 350 other users in that database, the system reportedly matched the two accounts. That suggests the two sets of answers retained a recognisable signal about one individual in that setup. It does not estimate how often that happens, how stable the scores would be on retest, or whether a high-scoring stranger would make a good partner. The post gives no comparison with simpler methods and reports no dates, attraction, satisfaction or relationship longevity outcomes from this experiment. [Duolicious, January 2024](https://duolicious.app/blog/psychoanalysing-chatgpt-using-statistics-to-make-a-decent-dating-app/).

A more rigorous programme would start by specifying the claim. For personality measurement, recruit people from the intended populations, use validated measures and compare scores across equivalent question sets and repeat assessments. For attraction or longevity, collect consented outcomes from actual pairs, follow them over time and test on people and pairs unseen during development. Compare against simple baselines such as reciprocal stated preferences or ordinary discovery with no score. Report effects, uncertainty, subgroups, attrition and results that fell short, then invite independent replication. Measuring whether people understand a result or find it useful is also a legitimate goal, with outcomes of its own. The same standards apply to any claims Swoovr makes.

## What relationship researchers have been able to predict

**Before people meet.** Finkel and colleagues’ 2012 review distinguished the value of expanded access to potential partners from the evidence required to show that a matching algorithm delivers better romantic outcomes. It found the public evidence then available insufficient to support strong claims about algorithmic matching. That is a judgement about the evidence available at the time. In 2017, Joel, Eastwick and Finkel analysed two speed-dating studies using random forests and more than 100 pre-date measures of traits and preferences. Their models predicted 4–18% of the variance in how much an individual generally desired others and 7–27% in how much a person was generally desired. They were unable to predict the unique attraction between two specific people from those measures. Someone can be widely appealing and someone else open to many dates, yet those general tendencies leave a distinct question about what happens when those two meet. [Finkel et al., 2012](https://pubmed.ncbi.nlm.nih.gov/26173279/). [Joel, Eastwick and Finkel, 2017](https://doi.org/10.1177/0956797617714580).

**Once a relationship exists.** Joel and colleagues’ 2020 project brought together 11,196 couples across 43 longitudinal datasets from 29 laboratories and 2,413 mostly self-report measures collected at baseline. The leading relationship-specific predictors included perceived partner commitment, appreciation, sexual satisfaction, perceived partner satisfaction and conflict. These are experiences and perceptions about a particular relationship. A pre-meeting questionnaire could ask how someone says they handle conflict. It has no observations of how these two people respond to their first disagreement or whether either feels heard afterwards. Even with data from existing couples, the models struggled to predict whose relationship quality would improve or decline. Baseline associations and forecasting change are different tests. Communication studies likewise find that communication and satisfaction are related at the same time, with more mixed evidence about which changes lead the other. [Joel et al., 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7431040/). [Lavner, Karney and Bradbury, 2016](https://doi.org/10.1111/jomf.12301).

**Where similarity matters.** Horwitz and colleagues’ 2023 synthesis and UK Biobank analysis found that resemblance between partners was common across measured traits, with stronger assortment for characteristics such as education, political attitudes and religiosity than for many personality traits. Assortative mating describes who ends up paired. Shared institutions, social opportunities and active preferences can all contribute. In a separate study of 1,294 female–male couples, Weidmann and colleagues found expected links between some individual and partner traits and satisfaction, with little consistent added contribution from similarity itself. Montoya and colleagues’ meta-analysis found that actual similarity was associated with attraction in some contexts, especially earlier in contact, while perceived similarity also mattered in existing relationships. Believing you approach life in a similar way is a different observation from obtaining similar questionnaire scores, and positive feelings may influence how similar someone sees their partner. [Horwitz et al., 2023](https://doi.org/10.1038/s41562-023-01672-z). [Weidmann et al., 2023](https://www.sciencedirect.com/science/article/pii/S0092656623000405). [Montoya et al., 2008](https://doi.org/10.1177/0265407508096700).

**Where preferences matter.** A worldwide registered report by Eastwick and colleagues, published in its journal issue in 2025, examined ideal partner preferences in 43 countries. It found modest evidence that a person’s distinctive ideal preference pattern was related to how positively they evaluated a romantic partner. The authors distinguished this from the larger association associated with matching widely shared ideals. Many people appreciate a kind partner, so a score that mostly rewards kindness can appear more personally tailored than it is. The study supports taking stated preferences seriously while tempering claims about how much they explain. It did not test Swoovr’s method, explicit dealbreakers or whether two strangers with aligned answers will form a relationship. Likewise, a difference can work well when both people welcome it, without implying a general advantage for opposite personalities. [Eastwick et al., 2025](https://doi.org/10.1037/pspp0000524).

Recent evidence also suggests the topic matters. In data from 41,606 partnered adults across 74 countries, Kowal found that perceived similarity on political orientation was associated with relationship quality, while rating one’s partner above oneself on qualities such as kindness was associated with better outcomes. These were participants’ ratings in existing relationships. In a study of Finnish couples expecting a child, Leikas and colleagues found that similarity in how much partners valued self-direction was associated with satisfaction for both partners. Broad trait similarity showed no such association in that sample. Findings on particular values are worth taking seriously, while their relevance depends on what was measured and who took part. [Kowal, 2026](https://doi.org/10.1016/j.jrp.2026.104729). [Leikas et al., 2018](https://doi.org/10.1016/j.paid.2017.11.024).

## Comparing what people say they want

Personality similarity asks how alike two people are on the characteristics measured. Preference alignment asks whether each person’s answers fit what the other says they want, accept or consider essential. Imagine an introverted member who strongly prefers a more extroverted partner, and an extroverted member who strongly prefers a more introverted partner. Their traits differ, and each fulfils the other’s stated preference. An illustrative alignment of 100% on that single question describes two accepted answers on one topic. Their overall alignment and what happens when they meet remain open.

| What two people report | What a comparison could surface |
| --- | --- |
| One travels frequently and the other is comfortable with independent travel. | Different habits can fit a mutually acceptable arrangement. |
| They have different careers and both want evenings protected from work. | A shared expectation matters more here than the job titles. |
| Their lifestyles look similar and they disagree about having children. | A major conflict can sit underneath broad similarity. |
| One socialises often and the other prefers quiet weekends, with both valuing independence. | Both may be comfortable spending some weekends apart. |
| They like the same activities and expect very different levels of contact between meet-ups. | Similar interests can coexist with friction over communication. |
| They spend differently and both welcome separate discretionary budgets. | The agreed arrangement can matter more than identical habits. |

Swoovr is developing a voluntary, weighted questionnaire around this distinction. Members would be able to record their own answer, indicate what answers they would accept from another person, specify importance and express relevant expectations, boundaries and explicit dealbreakers. They could answer gradually. A bank might eventually contain hundreds or more questions across relationships and intimacy, family and future, lifestyle, communication, values, finances and career, travel, social preferences and interests. A large bank should give people a choice of relevant questions. It should never become a completion target.

A comparison would check two directions. A’s answer can meet B’s preference while B’s answer falls outside what A accepts. A mutual result has to represent both directions, and per-question weights and category coverage would help explain what an overall result includes. Where information is missing, the relevant comparison remains unknown. Where an explicit dealbreaker is known, a favourable average should never mask it. Whether a sensitive conflict can safely be disclosed at all is a separate decision. The scoring and presentation details are proposals under development. The foundational comparison is based on information members choose to provide and uses no AI-generated personality profile.

For illustration, a weighted directional score can be written as follows. The index set **Q** contains the questions assessable in that direction. The weight **w** is set by A, and the indicator is 1 when B’s answer is in A’s set of accepted answers and 0 otherwise. The denominator must be positive. B’s score uses B’s weights and accepted answers.

<div class="science-equation"><math display="block" aria-label="A to B alignment equals the total weight of accepted answers divided by the total weight of assessed questions"><semantics><mrow><msub><mi>D</mi><mrow><mi>A</mi><mo>→</mo><mi>B</mi></mrow></msub><mo>=</mo><mfrac><mrow><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><mi>Q</mi></mrow></munder><msub><mi>w</mi><mi>i</mi></msub><mo>⋅</mo><msub><mi>I</mi><mi>i</mi></msub></mrow><mrow><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><mi>Q</mi></mrow></munder><msub><mi>w</mi><mi>i</mi></msub></mrow></mfrac></mrow><annotation encoding="application/x-tex">D_{A\to B}=\frac{\sum_{i\in Q}w_i I_i}{\sum_{i\in Q}w_i}</annotation></semantics></math></div>

If B satisfies two of A’s three preferences with weights 4, 2 and 1, the result depends on which two. Satisfying the first two gives **(4 + 2) / 7 ≈ 86%**, while satisfying the last two gives **(2 + 1) / 7 ≈ 43%**. This example leaves mutual aggregation, safety gates and dealbreaker handling outside the arithmetic. It illustrates weighting without specifying Swoovr’s final scoring rules.

<figure class="science-figure">
<div class="science-lanes">
<div><strong>A’s preferences → B’s answers</strong><span>Use the importance A assigned to each question.</span></div>
<div><strong>B’s preferences → A’s answers</strong><span>Use the importance B assigned to each question.</span></div>
</div>
<figcaption>Both directions inform a possible mutual summary, alongside coverage. Dealbreakers and limits on what can be shared also affect what a member sees.</figcaption>
</figure>

### Coverage belongs beside the result

| Illustrative comparison | Alignment | Shared questions |
| --- | ---: | ---: |
| Pair A | 95% | 5 |
| Pair B | 82% | 250 |

<figure class="science-figure">
<div class="science-coverage" role="img" aria-label="Illustrative coverage on a common linear scale from zero to 250 shared questions. Pair A has 95 percent alignment on five questions and Pair B has 82 percent alignment on 250 questions.">
<div><strong>Pair A · 95% alignment</strong><span>5 shared questions</span><div class="science-track"><span style="--coverage:2%"></span></div></div>
<div><strong>Pair B · 82% alignment</strong><span>250 shared questions</span><div class="science-track"><span style="--coverage:100%"></span></div></div>
</div>
<figcaption>Bar length shows shared question count on a common scale. The alignment percentages are separate descriptive numbers.</figcaption>
</figure>

Pair B has more observations. Those questions might span more areas of life, or many might cover similar topics. Pair A’s high number might move substantially after a single highly weighted answer. The relevance of the topics, how questions are weighted, whether both directions are assessable and what each person skipped all affect the interpretation. Broad coverage can make a comparison more informative without guaranteeing confidence in the score. It gives no statistically calibrated interval. An honest display should use precision proportionate to the evidence and sometimes say there is insufficient shared information.

Direct comparison has its own measurement problems. Preferences can be tentative, change over time or mean different things across contexts. Someone choosing ‘regular communication’ might mean a message most days, while someone else means a scheduled call once a week. Self-selected questions can overrepresent easy topics, and repeating a theme can quietly amplify its weight. We would need to check whether people interpret items and result labels as intended, whether displays remain useful when coverage is uneven, and whether members benefit in practice. A descriptive percentage can be accurately computed and still be a poor way to communicate the result.

### Behavioural dimensions and archetypes are exploratory

A question taxonomy tells us the topic, such as travel. A behavioural dimension describes what an item might help illuminate, such as independence, sociability, spontaneity, curiosity, planning, adaptability, emotional expression, conflict resolution, affection preferences or adventure seeking. A preference is what the member explicitly wants, accepts or values. An archetype is a broad description of a pattern. Someone might recognise aspects of the Explorer, the Independent and the Nurturer in themselves, with different patterns relevant in different settings. These examples have no status as validated Swoovr classifications.

Established frameworks have distinct purposes. The Big Five describes broad personality dimensions, and the BFI-2 measures five domains and narrower facets. HEXACO models six domains, including honesty–humility. Schwartz’s framework organises motivational values. Interpersonal circumplex models describe social behaviour using dimensions such as agency and communion. Adult attachment research examines patterns such as anxiety about rejection and avoidance of closeness. Each represents a body of research with specific measures and limits. Borrowing its vocabulary would confer no measurement evidence on an informal archetype. Any Swoovr exploration of these ideas would remain independent of the foundational preference comparison. [Soto and John, 2017](https://doi.org/10.1037/pspp0000096). [Ashton and Lee, 2007](https://doi.org/10.1177/1088868306294907). [Schwartz et al., 2012](https://doi.org/10.1037/a0029393). [Empirical comparison of interpersonal frameworks](https://www.sciencedirect.com/science/article/pii/S0191886915003773). [Fraley, Waller and Brennan, 2000](https://doi.org/10.1037/0022-3514.78.2.350).

## Privacy and member choice set the limits

Swoovr is an Australian social discovery platform built around Dating, Friends, Activities and Business. The purpose someone chooses matters. Questions about intimacy belong in a different context from finding a hiking companion or a business contact. Evidence about romance also offers limited grounds for making claims about friendship or business relationships.

Our approach puts members in control of their discovery preferences. A member choosing whom they wish to discover is exercising a preference. A block, privacy setting or safety restriction governs access for a stated purpose. Artificially boosting or suppressing visibility based on a score would give the platform control over a different decision. Under our proposed design, alignment information would sit alongside discovery as optional context. It would carry no authority over visibility, eligibility or ranking and would have no role in optimising engagement at the expense of member choice. [Swoovr’s discovery approach](/how-it-works/).

Voluntary participation requires meaningful choices. People should understand why a question is asked, how its answer may affect a result and how to change or remove it. A quiz can reveal sensitive information about beliefs, sexuality, health or personal circumstances. Data minimisation means deciding whether a question serves a sufficiently clear purpose before collecting it. Participation should carry no gamified rewards or pressure to disclose increasingly personal information. The default design should keep private questionnaire responses off public profiles and out of unrelated discovery contexts.

Even a summary can disclose an answer. A one-question category about a sensitive topic could let someone infer a response, and repeated comparisons after answer changes can reveal more than any one result. Unauthorised access and accidental sharing across contexts are risks even if no raw answer appears on screen. Where a useful explanation would expose someone else’s private information, privacy and safety take priority. Some results may need to be withheld. Using seemingly innocuous items to infer sensitive characteristics also creates profiling and discrimination risks, particularly when the items have different meanings across communities. The standard is what people actually learn from the system and what happens with their information, including when they choose to withdraw it.

## What a compatibility result can honestly say

Even a defensible statement depends on the questions asked, the comparison being accurately calculated and the result being safe to share.

| Descriptive claim the available answers could support | Claim requiring different evidence |
| --- | --- |
| Your expressed preferences align on the topics compared. | You are psychologically compatible. |
| You share some lifestyle preferences. | You are destined to be together. |
| Your stated expectations about children conflict. | Your relationship will fail. |
| The weighted alignment across assessed preferences is 85%. | You have an 85% chance of relationship success. |
| Your responses suggest you prefer planning ahead in these situations. | We accurately understand your personality. |
| There are too few shared answers to assess alignment. | Our AI knows whether you belong together. |

People can use a good comparison to notice a common priority, recognise a difference they happily accept or decide what they want to talk about before meeting. Attraction, trust and intimacy become knowable through interacting with another person, and the way a relationship develops depends partly on choices and circumstances that neither person can put into a questionnaire in advance. The job of the technology is to describe the information people have chosen to share clearly enough that they can decide what to do with it.

## References

- Duolicious (23 January 2024). [Psychoanalysing ChatGPT using statistics to make a decent dating app](https://duolicious.app/blog/psychoanalysing-chatgpt-using-statistics-to-make-a-decent-dating-app/).
- Duolicious (24 August 2024). [Why does Duolicious ask me irrelevant questions?](https://duolicious.app/blog/why-does-duolicious-ask-me-irrelevant-questions/).
- Duolicious. [Public source snapshot, commit 588eb44](https://github.com/duolicious/duolicious/tree/588eb4417d4318518a96431beeb907604c49392e).
- AERA, APA and NCME (2014). [Standards for Educational and Psychological Testing](https://www.testingstandards.net/open-access-files.html).
- Argyle, L. P., Busby, E. C., Fulda, N., Gubler, J. R., Rytting, C., and Wingate, D. (2023). Out of one, many: Using language models to simulate human samples. [Political Analysis](https://doi.org/10.1017/pan.2023.2).
- Bisbee, J., Clinton, J. D., Dorff, C., Kenkel, B., and Larson, J. M. (2024). Synthetic replacements for human survey data? The perils of large language models. [Political Analysis](https://doi.org/10.1017/pan.2024.5).
- Finkel, E. J., Eastwick, P. W., Karney, B. R., Reis, H. T., and Sprecher, S. (2012). Online dating: A critical analysis from the perspective of psychological science. [Psychological Science in the Public Interest](https://doi.org/10.1177/1529100612436522).
- Joel, S., Eastwick, P. W., and Finkel, E. J. (2017). Is romantic desire predictable? Machine learning applied to initial romantic attraction. [Psychological Science](https://doi.org/10.1177/0956797617714580).
- Joel, S., et al. (2020). Machine learning uncovers the most robust self-report predictors of relationship quality across 43 longitudinal couples studies. [PNAS](https://doi.org/10.1073/pnas.1917036117).
- Lavner, J. A., Karney, B. R., and Bradbury, T. N. (2016). Does couples’ communication predict marital satisfaction, or does marital satisfaction predict communication? [Journal of Marriage and Family](https://doi.org/10.1111/jomf.12301).
- Horwitz, T. B., et al. (2023). Evidence of correlations between human partners based on systematic reviews and meta-analyses of 22 traits and UK Biobank analysis of 133 traits. [Nature Human Behaviour](https://doi.org/10.1038/s41562-023-01672-z).
- Weidmann, R., et al. (2023). Trait and facet personality similarity and relationship and life satisfaction in romantic couples. [Journal of Research in Personality](https://www.sciencedirect.com/science/article/pii/S0092656623000405).
- Montoya, R. M., Horton, R. S., and Kirchner, J. (2008). Is actual similarity necessary for attraction? A meta-analysis of actual and perceived similarity. [Journal of Social and Personal Relationships](https://doi.org/10.1177/0265407508096700).
- Eastwick, P. W., et al. (2025, online 2024). A worldwide test of the predictive validity of ideal partner preference-matching. [Journal of Personality and Social Psychology](https://doi.org/10.1037/pspp0000524).
- Kowal, M. (2026). Partner idealization and perceived partner similarity predict relationship quality across 74 countries. [Journal of Research in Personality](https://doi.org/10.1016/j.jrp.2026.104729).
- Leikas, S., Ilmarinen, V., Verkasalo, M., Vartiainen, H.-L., and Lönnqvist, J.-E. (2018). Relationship satisfaction and similarity of personality traits, personal values, and attitudes. [Personality and Individual Differences](https://doi.org/10.1016/j.paid.2017.11.024).
- Soto, C. J., and John, O. P. (2017). The next Big Five Inventory (BFI-2): Developing and assessing a hierarchical model with 15 facets to enhance bandwidth, fidelity, and predictive power. [Journal of Personality and Social Psychology](https://doi.org/10.1037/pspp0000096).
- Ashton, M. C., and Lee, K. (2007). Empirical, theoretical, and practical advantages of the HEXACO model of personality structure. [Personality and Social Psychology Review](https://doi.org/10.1177/1088868306294907).
- Schwartz, S. H., et al. (2012). Refining the theory of basic individual values. [Journal of Personality and Social Psychology](https://doi.org/10.1037/a0029393).
- Barford, K. A., Zhao, K., and Smillie, L. D. (2015). Mapping the interpersonal domain: Translating between the Big Five, HEXACO, and Interpersonal Circumplex. [Personality and Individual Differences](https://www.sciencedirect.com/science/article/pii/S0191886915003773).
- Fraley, R. C., Waller, N. G., and Brennan, K. A. (2000). An item response theory analysis of self-report measures of adult attachment. [Journal of Personality and Social Psychology](https://doi.org/10.1037/0022-3514.78.2.350).
