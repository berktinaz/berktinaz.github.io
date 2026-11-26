/*
 * Local editable quote collection.
 * Edit, remove, or set displayOnSite to false to keep an item out of the random quote card.
 * Source and fact-check notes are kept with each quote for future review.
 */
window.quoteCollection = [
  {
    author: "Leonard Baum",
    text: `Bad ideas is good, good ideas is terrific, no ideas is terrible.`,
    status: "Supported",
    note: "Reported as Baum's motto for IDA's Communications Research Division in The Man Who Solved the Market, p. 38.",
    source: "https://www.penguinrandomhouse.com/books/557104/the-man-who-solved-the-market-by-gregory-zuckerman/",
    displayOnSite: true
  },
  {
    author: "John von Neumann (reported to Felix Smith)",
    text: `Young man, in mathematics you don't understand things. You just get used to them.`,
    status: "Reported attribution",
    note: "A commonly reported anecdote tied to Felix T. Smith. The original conversation was not located; secondary sources cite the exchange.",
    source: "https://rune.une.edu.au/server/api/core/bitstreams/86e416fd-dfb4-41de-8713-ab3bac448635/content",
    displayOnSite: true
  },
  {
    author: "David Blackwell",
    text: `I've worked in so many areas - I'm sort of a dilettante. Basically, I'm not interested in doing research and I never have been... I'm interested in understanding, which is quite a different thing. And often to understand something you have to work it out yourself because no one else has done it.`,
    status: "Verified interview quotation",
    note: "From Blackwell's interview in Mathematical People: Profiles and Interviews (1985).",
    source: "https://www.ams.org/journals/notices/201107/201107-full-issue.pdf",
    displayOnSite: true
  },
  {
    author: "George Box",
    text: `All models are wrong, but some are useful.`,
    status: "Verified",
    note: "The complete wording appears in Box's 1979 chapter 'Robustness in the Strategy of Scientific Model Building' and Box and Draper's 1987 book.",
    source: "https://blogs.sas.com/content/iml/2025/04/02/all-models-are-wrong.html",
    displayOnSite: true
  },
  {
    author: "Pablo (Pau) Casals",
    text: `Don’t be vain because you happen to have talent. You are not responsible for that; it was not of your doing. What you do with your talent is what matters.`,
    status: "Supported",
    note: "Published in a biographical essay drawing on Casals's own words; the supplied excerpt is part of a longer passage.",
    source: "https://www.cellobello.org/wp-content/uploads/2019/07/CelloLegacy_Casals.pdf",
    displayOnSite: true
  },
  {
    author: "Lloyd N. Trefethen",
    text: `Real analysts cannot do without Fourier, complex analysts cannot do without Laurent, and numerical analysts cannot do without Chebyshev.`,
    status: "Verified",
    note: "Appears in Trefethen's Approximation Theory and Approximation Practice.",
    source: "https://people.maths.ox.ac.uk/trefethen/ATAP/first6.pdf",
    displayOnSite: true
  },
  {
    author: "C. R. Rao",
    text: `All knowledge is, in final analysis, history. All sciences are, in the abstract, mathematics. All judgements are, in their rationale, statistics.`,
    status: "Verified",
    note: "Attributed to Rao and reproduced in an American Mathematical Society tribute; spelling 'judgements' follows the supplied text.",
    source: "https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/a/166345/files/2023/04/2022June-July-AMS-NoticesCRRaoTribute.pdf",
    displayOnSite: true
  },
  {
    author: "Chip Denman (quoted by Penn Jillette)",
    text: `Luck is probability taken personally. It is the excitement of bad math.`,
    status: "Attribution corrected",
    note: "The saying is attributed to Denman by UC Berkeley statistician David Aldous. The longer wording is recorded in University of Illinois lecture notes as Penn Jillette quoting Denman.",
    source: "https://www.stat.berkeley.edu/~aldous/Real-World/luck.html",
    displayOnSite: true
  },
  {
    author: "George Bernard Shaw (popular paraphrase)",
    text: `Some men see things as they are and ask “Why?”. Others dream things that never were and ask “Why not...”.`,
    status: "Variant wording",
    note: "Based on dialogue by the Serpent in Shaw's Back to Methuselah. This wording is a popular paraphrase, spread by Robert F. Kennedy, rather than the play's exact text.",
    source: "https://www.irishtimes.com/opinion/satanic-verses-an-irishman-s-diary-about-george-bernard-shaw-the-kennedys-and-the-garden-of-eden-1.3528236",
    displayOnSite: true
  },
  {
    author: "Bradley Efron (as attributed by Jerome H. Friedman)",
    text: `Those who ignore Statistics are condemned to reinvent it.`,
    status: "Reported attribution",
    note: "The line is attributed to Efron by colleague Jerome H. Friedman; a primary source from Efron was not located.",
    source: "https://e1-cause.science.psu.edu/cause/resources/library/r1746",
    displayOnSite: true
  },
  {
    author: "Albert Einstein",
    text: `Wisdom is not a product of schooling, but a lifelong attempt to acquire it.`,
    status: "Verified letter quotation",
    note: "From a letter dated March 24, 1954, reproduced in Albert Einstein: The Human Side (1979), p. 44.",
    source: "https://libquotes.com/albert-einstein/quote/lbo8i4b",
    displayOnSite: true
  },
  {
    author: "Charles Bukowski",
    text: `We’re all going to die, all of us. What a circus! That alone should make us love each other, but it doesn’t. We are terrorized and flattened by life’s trivialities; we are eaten up by nothing.`,
    status: "Supported; wording variant",
    note: "From The Captain Is Out to Lunch and the Sailors Have Taken Over the Ship. Editions and quotations commonly omit 'life's' before 'trivialities.'",
    source: "https://www.everand.com/book/163658195/The-Captain-is-Out-to-Lunch",
    displayOnSite: true
  },
  {
    author: "Douglas Hofstadter (Gödel, Escher, Bach)",
    text: `The moral of the story is one we have heard before: that meaning is an automatic by-product of our recognition of any isomorphism.`,
    status: "Verified book quotation",
    note: "From Gödel, Escher, Bach: An Eternal Golden Braid.",
    source: "https://www.loc.gov/item/99192374/",
    displayOnSite: true
  },

  {
    author: "Søren Kierkegaard",
    text: `Life can only be understood backwards, but has to be lived forwards.`,
    status: "Verified idea; shortened translation",
    note: "A shortened English rendering of Journalen JJ:167 (1843); the original journal sentence is longer.",
    source: "https://homepage.math.uiowa.edu/~jorgen/kierkegaardquotesource.html",
    displayOnSite: true
  },
  {
    author: "Alan Turing",
    text: `We can only see a short distance ahead, but we can see plenty there that needs to be done.`,
    status: "Verified paper quotation",
    note: "Closing sentence of 'Computing Machinery and Intelligence,' Mind, Volume 59, Issue 236 (1950).",
    source: "https://academic.oup.com/mind/article/LIX/236/433/986238",
    displayOnSite: true
  },
  {
    author: "Richard Hamming",
    text: `The purpose of computing is insight, not numbers.`,
    status: "Verified",
    note: "Hamming used this as a motto in his work on numerical methods; the wording is reproduced in a NASA-hosted paper by Hamming.",
    source: "https://ntrs.nasa.gov/api/citations/19980007720/downloads/19980007720.pdf?attachment=true",
    displayOnSite: true
  },
  {
    author: "Henri Poincaré",
    text: `It is by logic that we prove, but by intuition that we discover.`,
    status: "Verified translation",
    note: "From Science and Method (1908), Book II, Chapter 2. English wording varies slightly between translations.",
    source: "https://www.gutenberg.org/files/39713/39713-h/39713-h.htm",
    displayOnSite: true
  },
  {
    author: "Friedrich Nietzsche",
    text: `Without music, life would be an error.`,
    status: "Verified translation",
    note: "From 'Maxims and Arrows,' §33 of Twilight of the Idols (1889). The German reads 'Ohne Musik wäre das Leben ein Irrthum'; translations vary, and the surrounding aphorism mentions the sound of a bagpipe.",
    source: "https://theanarchistlibrary.org/library/friedrich-nietzsche-twilight-of-the-idols.pdf",
    displayOnSite: true
  },
  {
    author: "Oscar Wilde",
    text: `The truth is rarely pure and never simple.`,
    status: "Verified play quotation",
    note: "Spoken by Algernon in Act I of The Importance of Being Earnest.",
    source: "https://www.gutenberg.org/files/844/844-h/844-h.htm",
    displayOnSite: true
  }
];
