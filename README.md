# Checkout Apps

A collection of [Shopify checkout UI extensions](https://shopify.dev/docs/api/checkout-ui-extensions) built with [Preact](https://preactjs.com/) and served through a single embedded Shopify app. Each extension lives in its own directory under [`extensions/`](./extensions) and is deployed together as part of the same app.

This repo is set up to grow: **Dispatch Date** is the first extension, and more checkout/admin extensions will be added alongside it over time.

## Extensions

| Extension | Type | Targets | Description |
| --- | --- | --- | --- |
| [`checkout-dispatch-date`](./extensions/checkout-dispatch-date) | Checkout UI extension | `purchase.checkout.block.render`, `purchase.thank-you.block.render` | Shows the customer an estimated dispatch date banner during checkout and on the Thank You page. |
| [`app-home`](./extensions/app-home) | Admin UI extension | `admin.app.home.render` | The embedded admin home surface for the app. |

> More extensions will be listed here as they are added.

### Dispatch Date

The Dispatch Date extension renders a success banner that tells the customer when to expect their order to be dispatched.

**How it works:**

- It reads an order/checkout **attribute** named `ETA`. This value is expected to be set upstream (for example by a cart attribute, a Shopify Function, or another app).
- If no `ETA` attribute is present, the extension renders nothing — it stays out of the way.
- When `ETA` is present, it renders an `s-banner` with the dispatch message on both the **checkout** and the **Thank You / order status** pages.

**Merchant configuration:**

The banner copy is configurable per-merchant through the extension settings. A single setting is exposed:

| Setting key | Type | Description |
| --- | --- | --- |
| `banner_text` | `single_line_text_field` | The banner message. Use `{eta}` as a placeholder — it is replaced with the value of the `ETA` attribute. |

If the merchant leaves the setting blank, it falls back to the default:

> Based on your order we estimate your dispatch date will be `{eta}`

**Source:**

- [`src/Checkout.jsx`](./extensions/checkout-dispatch-date/src/Checkout.jsx) — renders in the checkout flow.
- [`src/ThankYou.jsx`](./extensions/checkout-dispatch-date/src/ThankYou.jsx) — renders on the Thank You / order status page.

## Project structure

```
.
├── extensions/
│   ├── checkout-dispatch-date/   # Dispatch date banner (checkout + thank you)
│   │   ├── src/
│   │   │   ├── Checkout.jsx
│   │   │   └── ThankYou.jsx
│   │   ├── locales/              # Translations (en, fr)
│   │   └── shopify.extension.toml
│   └── app-home/                 # Embedded admin home surface
├── shopify.app.toml              # App configuration
└── package.json                  # Workspace root
```

Extensions are managed as [workspaces](https://docs.npmjs.com/cli/using-npm/workspaces) (`extensions/*`), so each one keeps its own `package.json` and dependencies.

## Prerequisites

- [Node.js](https://nodejs.org/) and a package manager (this repo uses [pnpm](https://pnpm.io/)).
- The [Shopify CLI](https://shopify.dev/docs/apps/tools/cli/getting-started).
- A [development store](https://shopify.dev/docs/apps/tools/development-stores) with checkout extensibility available.

## Local development

Start the app and all of its extensions in dev mode:

```shell
pnpm run dev
# or: shopify app dev
```

Press `P` to open the app URL. The CLI logs into your account, connects to the app, provides environment variables, syncs remote config, and creates a tunnel so you can preview extensions live in a checkout.

## Adding a new extension

Generate a new extension into the `extensions/` directory using the Shopify CLI:

```shell
pnpm run generate
# or: shopify app generate extension
```

Follow the prompts to pick an extension type and target. Once created, add it to the [Extensions](#extensions) table above and document any merchant settings or required attributes.

## Build

```shell
pnpm run build
# or: shopify app build
```

## Deploy

Deploy all extensions in the app together:

```shell
pnpm run deploy
# or: shopify app deploy
```

## Resources

- [Checkout UI extensions overview](https://shopify.dev/docs/api/checkout-ui-extensions)
- [Extension targets](https://shopify.dev/docs/api/checkout-ui-extensions/targets)
- [UI components](https://shopify.dev/docs/api/checkout-ui-extensions/components)
- [Localizing UI extensions](https://shopify.dev/docs/apps/checkout/best-practices/localizing-ui-extensions)
- [Shopify CLI](https://shopify.dev/docs/apps/tools/cli)
- [Preact docs](https://preactjs.com/guide/v10/getting-started)
