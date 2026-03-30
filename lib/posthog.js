import posthog from 'posthog-js'

const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (typeof window !== 'undefined') {
  if (!posthogKey) {
    console.warn('PostHog key is not set; skipping PostHog initialization.');
  } else {
    posthog.init(posthogKey, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      capture_pageview: true,
      capture_pageleave: true,
      capture_exceptions: true,
      defaults: {
        initializedAt: new Date().toISOString(),
      },
    });
  }
}

export default posthog