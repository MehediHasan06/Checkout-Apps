import '@shopify/ui-extensions/preact'
import { render } from 'preact'

export default async () => {
  render(<Extension />, document.body)
}

function Extension() {
  const attributes = shopify.attributes.value
  const eta = attributes.find((attr) => attr.key === 'ETA')

  if (!eta?.value) {
    return null
  }

  const defaultText =
    'Based on your order we estimate your dispatch date will be {eta}'
  const bannerText = String(
    shopify.settings.value.banner_text || defaultText,
  ).replace('{eta}', eta.value)

  console.log('attributes -----', attributes, bannerText)

  return (
    <s-banner tone='success'>
      <s-text type='strong'>{bannerText}</s-text>
    </s-banner>
  )
}
