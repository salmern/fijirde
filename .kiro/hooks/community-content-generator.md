# Community Content Generator Hook

This hook shows how Kiro can generate viral, shareable content from heist results to boost Reddit engagement.

## Trigger

- When a heist reaches the "results" phase
- When players click "Share Your Heist" button

## AI Enhancement Features

### 1. Meme Generation

Generate Reddit-style memes and captions based on heist outcomes:

- Success memes: "Task failed successfully" variants
- Failure memes: "This is fine" scenarios
- Crew memes: "The boys" group photos
- Plot twist memes: "Nobody expected that" formats

### 2. Story Summarization

Create shareable heist chronicles:

- TL;DR versions for r/tifu posts
- Epic saga formats for r/DMAcademy
- Greentext style for r/4chan crossovers
- News report parodies for r/nottheonion

### 3. Achievement Badges

Generate custom achievement descriptions:

- "Master Planner" for successful masterminds
- "Chaos Agent" for distraction specialists
- "Ghost Protocol" for perfect stealth runs
- "Murphy's Law" for everything-goes-wrong heists

## Example Kiro Prompts

### Meme Caption Generator

```
Create a viral meme caption for this heist:
- Crew: {crewList}
- Target: {targetName}
- Outcome: {outcome}
- Funniest moment: {bestEvent}

Style options:
1. Drake pointing meme format
2. "This is fine" dog format
3. "The boys" group celebration
4. "Task failed successfully" format
5. Custom Reddit-specific reference

Make it shareable and relatable to r/gaming, r/funny, or r/memes audiences.
```

### Story Generator

```
Write a Reddit post summarizing this heist for r/tifu:

Title: "TIFU by {outcome} during a Reddit heist game"

Include:
- Setup: Why we attempted {targetName}
- The crew: {crewRoles}
- What went wrong/right: {keyEvents}
- Aftermath: {finalResult}
- Reddit-style self-deprecating humor
- Appropriate use of Reddit terminology

Keep it under 500 words, engaging, and meme-worthy.
```

## Integration Points

- Results screen "Share" buttons trigger content generation
- Generated content includes game stats and crew credits
- Content is formatted for easy copy-paste to Reddit
- Includes hashtags and subreddit suggestions for maximum reach
