export default function HomePage() {
  return (
    <s-page heading="Checkout Order Dispatch">
      <s-section heading="Extensions">
        <s-stack gap="base">
          <s-heading>📦 checkout-dispatch-date</s-heading>
          <s-paragraph>
            Displays the estimated dispatch date on the checkout page and thank
            you page. Reads the ETA from cart attributes and shows it in a
            banner so customers know when to expect their order.
          </s-paragraph>
          <s-stack gap="small">
            <s-stack direction="inline" gap="small" alignItems="center">
              <s-badge>Checkout</s-badge>
              <s-text>purchase.checkout.block.render</s-text>
            </s-stack>
            <s-stack direction="inline" gap="small" alignItems="center">
              <s-badge>Thank you</s-badge>
              <s-text>purchase.thank-you.block.render</s-text>
            </s-stack>
          </s-stack>
        </s-stack>
      </s-section>
    </s-page>
  );
}
