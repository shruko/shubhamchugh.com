import type { LessonConfig } from './lessons';
import type { FlowStage, IntentCase, LessonExercise } from './scene-content';

const intentCases: IntentCase[] = [
  {
    name: 'WinkSend',
    domain: 'winksend.com',
    url: 'https://www.winksend.com',
    type: 'COMPARE OPTIONS',
    icon: 'message',
    query: 'Best Instagram comment automation tools',
    intent: 'Compare tools before deciding what to try.',
    page: 'A comparison guide with criteria such as setup, features and pricing.',
    benefit: 'Find an option that fits the creator’s workflow and budget.',
    goal: 'Help visitors shortlist suitable tools.',
    measure: 'Relevant search queries and clicks from the guide to a product or demo.',
    caveat: 'Proposed comparison for WinkSend. Any claims about tools would need verification.',
    teach: { type: 'SAAS', query: 'Best Instagram comment automation tools', need: 'Compare tools', page: 'Comparison guide', status: 'Proposed guide' },
  },
  {
    name: 'TechnoFizi',
    domain: 'technofizi.net',
    url: 'https://technofizi.net',
    type: 'SOLVE A PROBLEM',
    icon: 'book',
    query: 'Why is my laptop slow?',
    intent: 'Identify the likely cause of a slow laptop and try a safe fix.',
    page: 'A troubleshooting guide organized by symptoms.',
    benefit: 'Decide what to check based on when the slowdown happens.',
    goal: 'Help readers reach a useful diagnosis or next step.',
    measure: 'Relevant search queries and reader feedback about which checks helped.',
    caveat: 'Conceptual article for TechnoFizi.',
    teach: { type: 'BLOG', query: 'Why is my laptop slow?', need: 'Find a fix', page: 'How-to guide', status: 'Conceptual article' },
  },
];

const researchStages: FlowStage[] = [
  { title: 'Collect queries', subtitle: 'List a few ways people ask', detail: 'Start with the reader’s words.', body: 'Write down phrases customers or readers actually use when available. For this example, try “why is my laptop slow?” and “how to fix a slow laptop.”', takeaway: '“Why is my laptop slow?” · “How to fix a slow laptop”', icon: 'search' },
  { title: 'Infer the goal', subtitle: 'Look for clues in the wording', detail: 'Describe what the searcher wants to do.', body: 'Both phrases suggest someone wants to diagnose a slowdown and fix it. “Best laptops under ₹50,000” suggests someone comparing purchases.', takeaway: 'The reader wants to diagnose a slowdown.', icon: 'target' },
  { title: 'Check results', subtitle: 'Look at page types', detail: 'Inspect what the results help people do.', body: 'Search the phrases and compare the kinds of pages you see. If both mostly surface troubleshooting guides, that supports your interpretation. A mix of page types may point to more than one possible intent.', takeaway: 'Would a troubleshooting guide fit?', icon: 'results' },
  { title: 'Map to a page', subtitle: 'Group queries by the same goal', detail: 'Give each distinct goal a suitable page.', body: 'A single guide can explain common causes and fixes for a slow laptop. A buying comparison serves a different goal and belongs on a separate page if it fits your audience.', takeaway: 'One guide can serve both repair queries.', icon: 'file' },
];

const keywordBrief: LessonExercise = {
  storageKey: 'seo-studio-keyword-brief-v1',
  title: 'Your keyword brief',
  fields: [
    { key: 'page', shortLabel: 'Page type', label: 'What type of page would you make?', hint: 'Choose a format that helps the searcher reach their goal, such as a guide or comparison.', placeholder: 'e.g. A troubleshooting guide' },
    { key: 'visitor', shortLabel: 'Reader', label: 'Who are you writing for?', hint: 'Describe their situation in a few words.', placeholder: 'e.g. A laptop owner dealing with recent slowdowns' },
    { key: 'query', shortLabel: 'Related queries', label: 'What two related queries might they use?', hint: 'Group queries you could answer well on the same page.', placeholder: 'e.g. “Why is my laptop slow?” and “How to fix a slow laptop”' },
    { key: 'need', shortLabel: 'Search intent', label: 'What do both queries help the reader do?', hint: 'Describe the outcome the reader wants.', placeholder: 'e.g. Diagnose the slowdown and try a safe fix' },
    { key: 'improvement', shortLabel: 'First section', label: 'What would you put in the first section?', hint: 'Name one useful answer, check or example the reader can act on.', placeholder: 'e.g. Show how to check which apps slow down startup' },
  ],
  example: {
    page: ['Slow laptop', 'troubleshooting'],
    visitor: 'Laptop owner',
    situation: 'Recent slowdowns',
    queries: ['Why is my laptop slow?', 'How to fix a slow laptop'],
    needs: ['Find the cause', 'Try a safe fix'],
    improvement: ['First section', 'Check startup apps'],
  },
};

export const keywordResearch: LessonConfig = {
  slug: 'keyword-research',
  number: '02',
  title: 'Keyword Research for Beginners: Match Search Intent to the Right Page',
  shortTitle: 'Keyword research for beginners',
  objective: 'Read search intent, group related queries and draft a brief for one useful page.',
  completion: {
    title: 'You mapped queries to a page.',
    teachSummary: 'You followed two example queries from search intent to a page brief.',
    practiceSummary: 'Review or copy your keyword brief before you leave.',
    reviewLabel: 'Review keyword brief',
  },
  scenes: [
    {
      id: 'read-intent', kind: 'intent', menuTitle: 'Read search intent', eyebrow: 'Start with the searcher’s goal',
      title: 'What does the searcher\nwant to do?', teachTitle: 'Read the intent behind the words.', teachHighlight: 'intent',
      description: 'Compare two example searches. Look for the words that tell you whether the searcher wants to compare options or solve a problem.',
      steps: ['WinkSend · Compare', 'TechnoFizi · Fix'], intentCases,
      note: '“Best” is a clue that someone may want to compare. “Why” suggests they want an explanation and may value troubleshooting steps. These are illustrative queries and proposed pages. Speaking cue: “Best tools likhne wala options compare kar raha hai. Slow laptop wala apni problem solve karna chahta hai. Dono ke liye alag page format kaam aayega.”',
      takeaway: 'The searcher’s goal helps you choose a page type.',
      reading: [
        'Search intent is the task behind a query. “Best Instagram comment automation tools” suggests someone wants to compare options. A useful comparison would explain who each tool suits and how it differs on setup, features and cost.',
        '“Why is my laptop slow?” suggests the reader wants to diagnose a problem. A troubleshooting guide can help them narrow it down by when the slowdown happens, then walk them through a suitable check.',
        'Words like “best” and “why” offer clues. Try stating the reader’s task in plain language before choosing a page format.',
      ],
    },
    {
      id: 'group-queries', kind: 'flow', menuTitle: 'Group queries by goal', eyebrow: 'A four-step research workflow',
      title: 'Which queries can\none page answer?', teachTitle: 'Group queries by the same goal.', teachHighlight: 'same goal',
      description: 'Take two ways of asking about a slow laptop and decide whether they belong on the same page.',
      steps: researchStages.map(stage => stage.title), flowStages: researchStages,
      note: 'Start with phrases a reader might use. Compare the result types for each phrase if you run this as a live demo. Treat the results as a clue because they can vary. Google’s SEO Starter Guide explains that a page can relate to queries without using every exact variation. Speaking cue: “Agar dono searches mein reader ko ek hi kaam karna hai, ek useful guide dono questions cover kar sakti hai.”',
      takeaway: 'Group queries a single page can answer well.',
      reading: [
        'Start by collecting a few phrases a reader might use, then write down what each searcher wants to accomplish. Look at the kinds of pages that appear for each query. If both queries commonly surface troubleshooting guides, that supports the case for covering them together.',
        '“Why is my laptop slow?” and “how to fix a slow laptop” can fit together on one page that takes someone from causes to fixes. “Best laptops under ₹50,000” fits a buying guide because the reader is trying to choose a new laptop.',
        'Use the search results as evidence alongside what you know about your readers. Google can match different search phrases to relevant content, so write naturally and cover the related questions a reader actually needs answered.',
      ],
    },
    {
      id: 'keyword-brief', kind: 'exercise', menuTitle: 'Write a keyword brief', eyebrow: 'Plan one page',
      title: 'Draft your first\nkeyword brief.', teachTitle: 'Turn research into a page brief.', teachHighlight: 'page brief',
      description: 'Pick a page type, name the reader, group two related queries and write what the page should cover first.',
      steps: ['Page type', 'Reader', 'Queries', 'Intent', 'First section'], exercise: keywordBrief,
      note: 'The worked example plans a proposed TechnoFizi guide. Start with a check the reader can try, such as looking at which apps start automatically. Speaking cue: “Brief mein reader, queries aur unka goal likho. Phir decide karo ki page ka pehla section reader ko kya karne mein help karega.”',
      takeaway: 'Leave with one page idea and a first section to write.',
      reading: [
        'Write a short brief with five parts: the page type, the reader, two related search phrases, the job those searches have in common, and what you’ll cover first.',
        'For the TechnoFizi example, plan a troubleshooting guide for a laptop owner who has noticed recent slowdowns. Group “why is my laptop slow?” with “how to fix a slow laptop.” The reader wants to find a likely cause and try a fix. You could open with a check for apps that launch at startup.',
        'Now pick an example from your own site and write your brief in Practice Mode. Use the first section to get the reader started on a useful action.',
      ],
    },
  ],
};
