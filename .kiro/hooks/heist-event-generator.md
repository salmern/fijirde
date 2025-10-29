# Heist Event Generator Hook

This hook demonstrates how Kiro can enhance the Reddit Heist game by generating dynamic, contextual events during gameplay.

## Trigger

- When a heist enters the "execution" phase
- Every 5-15 seconds during active heist gameplay

## AI Enhancement

- Analyzes current crew composition and roles
- Considers previous events to maintain narrative consistency
- Generates contextually appropriate complications, successes, failures, and plot twists
- Adapts event probability based on heist progression

## Example Prompts for Kiro Integration

### Event Generation Prompt

```
Generate a heist event for the current scenario:
- Target: {target.name} ({target.description})
- Crew: {crew.map(p => `${p.username} (${p.role})`).join(', ')}
- Previous events: {previousEvents.slice(-3).map(e => e.message).join('; ')}
- Event count: {eventCount}/10

Create a {eventType} event that:
1. References specific crew members by name and role
2. Feels authentic to Reddit culture and humor
3. Maintains narrative consistency with previous events
4. Includes appropriate emoji and tone

Event types:
- success: Crew member executes their role perfectly
- failure: Something goes wrong, but not game-ending
- complication: Unexpected obstacle that requires adaptation
- twist: Major plot revelation that changes everything
```

### Meme Generation Prompt

```
Create a shareable meme caption for this heist result:
- Outcome: {outcome}
- Target: {target.name}
- Crew size: {crewSize}
- Success rate: {successRate}%
- Most memorable event: {topEvent}

Generate a Reddit-style meme caption that:
1. Uses popular meme formats or references
2. Captures the absurdity of the heist
3. Is shareable and relatable to Reddit users
4. Includes relevant emoji and internet slang
```

## Implementation Notes

- Events are generated server-side to maintain game state consistency
- AI responses are cached to prevent duplicate events
- Event generation stops when heist reaches conclusion phase
- All events are marked as "AI Generated" for transparency
