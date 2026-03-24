export default function Home() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f7fb",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <section
        style={{
          backgroundColor: "#1d4ed8",
          color: "white",
          padding: "40px",
          borderRadius: "16px",
          marginBottom: "25px",
        }}
      >
        <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
          Social Progress in India
        </h1>
        <p style={{ fontSize: "18px" }}>
          A college project website explaining social development, government
          schemes, and public awareness.
        </p>
      </section>

      <section
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "14px",
          marginBottom: "20px",
        }}
      >
        <h2>About Social Progress</h2>
        <p>
          Social progress refers to the improvement in the quality of life of
          people through education, healthcare, equality, sanitation, and
          opportunities for growth.
        </p>
      </section>

      <section
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "14px",
          marginBottom: "20px",
        }}
      >
        <h2>Government Schemes</h2>
        <ul>
          <li>
            <strong>Pradhan Mantri Awas Yojana:</strong> Provides affordable
            housing for citizens.
          </li>
          <li>
            <strong>Beti Bachao Beti Padhao:</strong> Promotes education and
            protection of the girl child.
          </li>
          <li>
            <strong>Digital India:</strong> Encourages digital access and online
            services.
          </li>
          <li>
            <strong>Swachh Bharat Abhiyan:</strong> Focuses on cleanliness and
            sanitation.
          </li>
        </ul>
      </section>

      <section
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "14px",
          marginBottom: "20px",
        }}
      >
        <h2>Survey Results</h2>
        <p>Awareness about government schemes among people:</p>
        <ul>
          <li>Yes: 70%</li>
          <li>No: 30%</li>
        </ul>
      </section>

      <section
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "14px",
        }}
      >
        <h2>Contact</h2>
        <p>Name: Akanksha Wakchaure</p>
        <p>Class: SY BSc CS</p>
      </section>
    </main>
  );
}