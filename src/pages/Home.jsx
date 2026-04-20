export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">Surplus Food Management</p>
      <h1>Reduce waste. Rescue good food. Grow your impact.</h1>
      <p className="hero-copy">
        Residue connects food vendors with nearby customers so unsold meals are claimed before
        expiry. Vendors list surplus stock, customers discover nearby options, and every claim
        contributes to a more sustainable local ecosystem.
      </p>
      <div className="hero-grid">
        <article className="stat-card">
          <h3>Vendor Ready</h3>
          <p>Post live listings with quantity and expiry windows in seconds.</p>
        </article>
        <article className="stat-card">
          <h3>Customer Claims</h3>
          <p>Customers can reserve available portions before they expire.</p>
        </article>
        <article className="stat-card">
          <h3>Role-Based Access</h3>
          <p>Separate vendor and customer flows keep actions secure and clear.</p>
        </article>
      </div>
    </section>
  );
}