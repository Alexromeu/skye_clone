import { Button, Section } from '../components/ui.jsx';

export default function Cart() {
  return (
    <Section theme="white">
      <div className="container narrow cart-empty" style={{ minHeight: '40vh' }}>
        <h1>Shopping Cart</h1>
        <p>You have nothing in your shopping cart.</p>
        <div className="btn-row center">
          <Button to="/">Continue Shopping</Button>
        </div>
      </div>
    </Section>
  );
}
