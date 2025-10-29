import { context, reddit } from '@devvit/web/server';

export const createPost = async () => {
  const { subredditName } = context;
  if (!subredditName) {
    throw new Error('subredditName is required');
  }

  return await reddit.submitCustomPost({
    splash: {
      // Splash Screen Configuration
      appDisplayName: 'The Great Reddit Heist',
      backgroundUri: 'default-splash.png',
      buttonLabel: '🏴‍☠️ Join the Crew',
      description:
        'Plan the ultimate heist with your Reddit crew! Vote on targets, claim roles, and watch AI-generated chaos unfold.',
      heading: '🎯 The Great Reddit Heist',
      appIconUri: 'heist-icon.svg',
    },
    postData: {
      gamePhase: 'planning',
      crewCount: 0,
    },
    subredditName: subredditName,
    title: "🏴‍☠️ The Great Reddit Heist - Plan Your Crew's Next Big Score!",
  });
};
