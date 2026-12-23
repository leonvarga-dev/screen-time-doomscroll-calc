# Screen Time Doomscroll Calculator (MIT Library, CLI & iOS `FamilyControls` Checklist)

A zero-dependency JavaScript library, CLI, and open benchmark dataset that turns daily passive scrolling minutes into concrete **30-day, 1-year, and 10-year waking-time equivalents** — built alongside [Locksquad](https://locksquad.app), an iOS `FamilyControls` social accountability Screen Time blocker.

## Interactive Web Calculator & 30-Day Reset Builder
- **Web Calculator (Free, No Login):** [https://locksquad.app](https://locksquad.app)
- **Locksquad on iOS App Store:** [https://apps.apple.com/app/id6833144113](https://apps.apple.com/app/id6833144113)

## Quick Start (Zero Dependencies, Node >= 18)

```bash
node bin/cli.mjs --daily 135 --target 15
```

JSON mode:

```bash
node bin/cli.mjs --daily 135 --target 15 --json
```

## Why Solo Screen Time Limits Fail (iOS `FamilyControls` Notes)
Built-in iOS Screen Time lets you tap **"Ignore Limit → 15 Minutes"** in ~0.8 seconds with zero external friction. Effective digital-boundary apps typically pair `FamilyControls` + `ManagedSettings` + `DeviceActivityMonitor` with real external friction:
1. **Social unblock keys:** a trusted friend or squad holds the unblock confirmation instead of relying on solo midnight willpower.
2. **Physical effort gates:** quick on-device body-pose push-up challenges or step milestones before unlocking distracting feeds.
3. **Bedtime locks:** scheduled `DeviceActivitySchedule` shields that trigger before late-night prefrontal fatigue sets in.

## Open Benchmark Data
- `data/reclaimed_time_benchmarks.csv` — precomputed table across 30–300 daily scrolling minutes (`15m/day` healthy cap).

## License
MIT © 2026 Leon Varga
