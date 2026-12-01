# My Ads Pro

A starter dashboard for Meta Ads reporting and campaign review.

## First-version features
- Responsive dashboard UI
- Server-side API proxy; credentials stay off the browser
- Last-7-days account insights endpoint
- Campaign list endpoint
- Read-only by default; no ad publishing or budget changes

## Run locally
1. Install Node.js 20+
2. Run `npm install`
3. Copy `.env.example` to `.env`
4. Fill in Meta credentials and ad account ID in `.env`
5. Run `npm start`
6. Open `http://localhost:3000`

## Meta configuration
Set `META_ACCESS_TOKEN`, `META_AD_ACCOUNT_ID` (for example `act_123...`), and `META_API_VERSION` to a currently supported Graph API version. The token needs appropriate approved Marketing API permissions for the ad account.

Never commit `.env`, App Secret, or access tokens. For deployment, add secrets as hosting environment variables.

## Important
This starter does not promise improved ad results. It helps inspect spend, impressions, clicks, CTR, and campaigns. Automated recommendations and write actions should be tested and explicitly approved before use.
