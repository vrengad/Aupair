export const LoginPage = () => (
  <section className="panel narrow">
    <h2>Login</h2>
    <p>Use email + password authentication (Supabase Auth).</p>
    <form className="stack">
      <label>
        Email
        <input type="email" placeholder="aupair@example.com" />
      </label>
      <label>
        Password
        <input type="password" placeholder="••••••••" />
      </label>
      <button type="button">Sign in</button>
    </form>
  </section>
);
