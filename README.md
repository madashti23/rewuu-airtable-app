# Rewuu Feedback Forms — Airtable extension

Rewuu builds AI customer feedback software. **Rewuu Feedback Forms** is an Airtable extension that keeps your customer feedback workflow close to your data: open your Rewuu feedback form, copy the form link, and log a feedback request in the table you choose.

## Features

- Save your Rewuu feedback form link once.
- Copy the link to share with customers.
- Log a feedback request row in the table and text field you pick.
- Open Rewuu to create a form or view your account.
- Free to install and use.

The extension makes no network requests. It reads only the table and field metadata needed for the pickers and writes one record to the table you choose when you click **Log feedback request**.

## Setup

1. Install **Rewuu Feedback Forms** in a base: click **Tools → Extensions → Add an extension**, search for Rewuu Feedback Forms, and click **Add extension**.
2. Open the extension and click the settings gear (or the **Settings** button).
3. Paste your Rewuu feedback form link (it starts with `https://`) into **Feedback form link** and click **Save link**.
4. Choose a table for feedback requests and a text-type field for the form link.
5. Click **Copy link** to copy the link, or **Open form** to open it in a new tab.
6. Click **Log feedback request** to add a record with the form link to the chosen table.

No credentials, API keys or external accounts are required.

## Privacy and terms

- Privacy policy: https://rewuu.com/privacy
- Terms of service: https://rewuu.com/terms
- Website: https://rewuu.com
- Support: madashti23@gmail.com

Rewuu Feedback Forms is not affiliated with or endorsed by Airtable.

## Development

Requires Node.js 22 or higher.

```sh
npm install
npm test                 # unit tests for the link and record helpers
npm run scan:wording     # public-copy wording check
```

The extension is built with the official Airtable Blocks SDK and CLI:

```sh
block init <baseId>/<blockId> .        # once, in a base where the extension exists
block set-api-key <PAT with block:manage scope>
block run                              # local development in Airtable
block release                          # release a build to the base
block submit                           # submit for review to the Airtable Marketplace
```

## License

MIT — see [LICENSE](LICENSE).
