const schemes = [
  {
    category: "Education",
    items: [
      {
        name: "Samagra Shiksha",
        desc: "Supports school education and improvement in learning outcomes.",
        link: "https://samagra.education.gov.in/",
      },
      {
        name: "PM eVIDYA",
        desc: "Promotes digital education through online and TV-based learning.",
        link: "https://diksha.gov.in/",
      },
      {
        name: "Mid-Day Meal Scheme",
        desc: "Provides nutritious meals to school children and encourages attendance.",
        link: "https://pmposhan.education.gov.in/",
      },
    ],
  },
  {
    category: "Health",
    items: [
      {
        name: "Ayushman Bharat",
        desc: "Provides health insurance support to eligible families.",
        link: "https://abdm.gov.in/",
      },
      {
        name: "Mission Indradhanush",
        desc: "Improves immunization coverage for children and pregnant women.",
        link: "https://nhm.gov.in/",
      },
      {
        name: "Janani Suraksha Yojana",
        desc: "Promotes safe motherhood and institutional deliveries.",
        link: "https://nhm.gov.in/",
      },
    ],
  },
  {
    category: "Women & Child Welfare",
    items: [
      {
        name: "Beti Bachao Beti Padhao",
        desc: "Promotes protection, survival, and education of the girl child.",
        link: "https://wcd.nic.in/bbbp-schemes",
      },
      {
        name: "Sukanya Samriddhi Yojana",
        desc: "Encourages savings for the future of girl children.",
        link: "https://www.nsiindia.gov.in/",
      },
      {
        name: "ICDS",
        desc: "Provides nutrition, preschool education, and healthcare support to children and mothers.",
        link: "https://wcd.nic.in/",
      },
    ],
  },
  {
    category: "Housing",
    items: [
      {
        name: "Pradhan Mantri Awas Yojana",
        desc: "Supports affordable housing for eligible citizens.",
        link: "https://pmaymis.gov.in/",
      },
      {
        name: "PMAY Gramin",
        desc: "Provides housing support in rural areas.",
        link: "https://pmayg.nic.in/",
      },
    ],
  },
  {
    category: "Digital & Employment",
    items: [
      {
        name: "Digital India",
        desc: "Promotes digital access, online services, and e-governance.",
        link: "https://www.digitalindia.gov.in/",
      },
      {
        name: "Skill India",
        desc: "Develops vocational skills and employability among youth.",
        link: "https://www.skillindia.gov.in/",
      },
      {
        name: "MGNREGA",
        desc: "Provides employment opportunities in rural areas.",
        link: "https://nrega.nic.in/",
      },
    ],
  },
  {
    category: "Cleanliness & Social Welfare",
    items: [
      {
        name: "Swachh Bharat Mission",
        desc: "Promotes cleanliness, sanitation, and hygiene.",
        link: "https://swachhbharatmission.ddws.gov.in/",
      },
      {
        name: "PM Ujjwala Yojana",
        desc: "Provides LPG connections to eligible households.",
        link: "https://www.pmuy.gov.in/",
      },
      {
        name: "National Social Assistance Programme",
        desc: "Offers financial support to vulnerable groups.",
        link: "https://nsap.nic.in/",
      },
    ],
  },
];

export default function Home() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(180deg, #eef4ff, #fff7ed, #fdf2f8)",
        minHeight: "100vh",
        padding: "24px",
      }}
    >
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "white",
          padding: "16px 24px",
          borderRadius: "18px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
          marginBottom: "24px",
          position: "sticky",
          top: "10px",
          zIndex: 10,
        }}
      >
        <h2 style={{ margin: 0, color: "#1d4ed8" }}>Social Progress</h2>
        <div style={{ display: "flex", gap: "18px", fontWeight: "bold" }}>
          <a href="#about" style={{ textDecoration: "none", color: "#111827" }}>About</a>
          <a href="#schemes" style={{ textDecoration: "none", color: "#111827" }}>Schemes</a>
          <a href="#survey" style={{ textDecoration: "none", color: "#111827" }}>Survey</a>
          <a href="#contact" style={{ textDecoration: "none", color: "#111827" }}>Contact</a>
        </div>
      </nav>

      <section
        style={{
          background: "linear-gradient(135deg, #2563eb, #7c3aed, #ec4899)",
          color: "white",
          padding: "48px",
          borderRadius: "24px",
          marginBottom: "28px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "44px", marginBottom: "12px" }}>
          Social Progress in India
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "800px", margin: "0 auto", lineHeight: "1.7" }}>
          A college project website explaining social development, government
          schemes, public awareness, and the role of welfare programs in improving lives.
        </p>
      </section>

      <section
        id="about"
        style={{
          backgroundColor: "white",
          padding: "28px",
          borderRadius: "18px",
          marginBottom: "24px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#1d4ed8" }}>About Social Progress</h2>
        <p style={{ lineHeight: "1.8", fontSize: "16px" }}>
          Social progress refers to the improvement in the quality of life of people
          through education, healthcare, equality, sanitation, digital access, housing,
          and opportunities for growth. Government schemes help support different groups
          in society and play an important role in national development.
        </p>
      </section>

      <section id="schemes" style={{ marginBottom: "24px" }}>
        <h2 style={{ color: "#7c3aed", marginBottom: "18px" }}>Government Schemes</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {schemes.map((group, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "white",
                padding: "22px",
                borderRadius: "18px",
                boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                borderTop: "6px solid #ec4899",
              }}
            >
              <h3 style={{ color: "#2563eb", marginBottom: "16px" }}>
                {group.category}
              </h3>

              {group.items.map((scheme, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: "14px",
                    padding: "14px",
                    marginBottom: "14px",
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <p style={{ margin: 0, fontWeight: "bold", fontSize: "17px" }}>
                    {scheme.name}
                  </p>
                  <p style={{ margin: "8px 0 12px 0", lineHeight: "1.6", color: "#374151" }}>
                    {scheme.desc}
                  </p>

                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                      color: "white",
                      textDecoration: "none",
                      padding: "10px 16px",
                      borderRadius: "10px",
                      fontWeight: "bold",
                    }}
                  >
                    Visit Scheme
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section
        id="survey"
        style={{
          backgroundColor: "white",
          padding: "28px",
          borderRadius: "18px",
          marginBottom: "24px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#db2777" }}>Survey Results</h2>
        <p style={{ lineHeight: "1.7" }}>
          Awareness about government schemes among people:
        </p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "12px" }}>
          <div
            style={{
              backgroundColor: "#dbeafe",
              padding: "18px",
              borderRadius: "14px",
              minWidth: "140px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Yes: 70%
          </div>
          <div
            style={{
              backgroundColor: "#fce7f3",
              padding: "18px",
              borderRadius: "14px",
              minWidth: "140px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            No: 30%
          </div>
        </div>
      </section>

      <section
        id="contact"
        style={{
          backgroundColor: "white",
          padding: "28px",
          borderRadius: "18px",
          boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ color: "#059669" }}>Contact</h2>
        <p><strong>Name:</strong> Akanksha Wakchaure</p>
        <p><strong>Class:</strong> SY BSc CS</p>
        <p><strong>Project:</strong> Social Progress in India</p>
      </section>
    </main>
  );
}