export function generateInsight(current, previous) {
  let insight;

  if (current.pattern_hint === 'Needs review' && current.avg_cycle_time_days > 6) {
    insight = {
      summary:
        "Work is staying active for too long before it's done. This usually means tickets are too large, there are hidden blockers, or context-switching is breaking the flow.",
      next_steps: [
        'Try breaking the next large ticket into two smaller ones before starting.',
        "Flag blockers the same day they appear \u2014 don't wait for the standup."
      ]
    };
  }
  else if (current.pattern_hint === 'Quality watch' && current.avg_review_wait_hours > 20) {
    insight = {
      summary:
        'A bug reached production this month, and your PRs are sitting unreviewed for over 20 hours on average. Rushed reviews after long waits often miss edge cases.',
      next_steps: [
        'Add a short description of what changed and why to every PR \u2014 it speeds up review and forces you to spot issues yourself.',
        'Ask your team to set a review SLA, even informally: 4\u20138 hours is a good target.'
      ]
    };
  }
  else if (current.pattern_hint === 'Quality watch' && current.avg_review_wait_hours <= 20) {
    insight = {
      summary:
        'A bug escaped to production this month even though reviews are happening at a reasonable pace. The issue may be in test coverage or in how edge cases are handled before the PR is raised.',
      next_steps: [
        'Before raising your next PR, write down three ways the change could break. Test each one manually.',
        'Consider adding at least one unit test per new behaviour introduced.'
      ]
    };
  }
  else if (current.pattern_hint === 'Healthy flow' && current.avg_review_wait_hours > 20) {
    insight = {
      summary:
        'Your delivery is clean this month \u2014 no escaped bugs and work is reaching production. One thing to watch: review wait time is on the higher side, which can quietly extend your lead time over time.',
      next_steps: [
        'Your flow is good. Keep PRs focused and small to make reviews faster.',
        'If review wait keeps climbing, bring it up in your next 1:1.'
      ]
    };
  }
  else if (current.pattern_hint === 'Healthy flow') {
    insight =
    {
      summary:
        'Solid month. Work is moving through the pipeline cleanly, reviews are timely, and nothing escaped to production. This is the baseline to protect.',
      next_steps: [
        "Keep it up. Consider if there's any automation you can add to make the pipeline even smoother.",
        'This is a good time to help a teammate who might be stuck.'
      ]
    };
  }
  else {
    insight =
    {
      summary:
        "Your metrics are available but the pattern is mixed this month. Look at the individual numbers to spot what's driving the result.",
      next_steps: [
        'Focus on the metric that has moved the most compared to last month.',
        'Talk to your manager if something external is affecting your flow.'
      ]
    };
  }

  if (previous && current.avg_lead_time_days - previous.avg_lead_time_days > 1) {
    insight.summary +=
      ' Your lead time has also increased compared to last month \u2014 worth investigating whether review wait or deployment delays are the cause.';
  }

  return insight;
}
