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

  const customText = shopify.settings.value.banner_text
  const bannerText = customText
    ? String(customText).replace('{eta}', eta.value)
    : shopify.i18n.translate('dispatchEstimate', { eta: eta.value })

  return (
    <s-banner tone='success'>
      <s-text type='strong'>{bannerText}</s-text>
    </s-banner>
  )
}
