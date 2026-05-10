function HowItWorks() {
  const steps = [
    {
      title: "Message Input",
      description: "The user enters a text message through the prediction interface."
    },
    {
      title: "Text Preprocessing",
      description: "The message is cleaned by removing unwanted characters and formatting issues."
    },
    {
      title: "Feature Extraction",
      description: "TF-IDF vectorization converts the message into numerical features."
    },
    {
      title: "ML Classification",
      description: "The trained model classifies the message as spam or not spam."
    }
  ]

  return (
    <section className="section how-section">
      <div className="section-heading">
        <span>Workflow</span>

        <h2>How the System Works</h2>

        <p>
          The system follows a structured NLP and machine learning pipeline to
          process, analyze, and classify text messages.
        </p>
      </div>

      <div className="workflow-grid">
        {steps.map((step, index) => (
          <div className="workflow-card" key={step.title}>
            <div className="workflow-number">
              {index + 1}
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks