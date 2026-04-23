# Deployment Notes

## Current Plan

The initial delivery target is a Node.js CLI application that mirrors the COBOL demo behavior. No production infrastructure changes are required for the first cut.

## Expected Delivery Flow

1. Implement one approved slice.
2. Run validation for the affected behavior.
3. Open a PR with slice scope, preserved behaviors, and known gaps.
4. Merge after review.
5. Repeat until the cutover and verification slice is complete.

## Rollback Guidance

- Revert the slice PR if a parity regression is discovered.
- Re-run the documented current-state scenarios after rollback or fix-forward work.
