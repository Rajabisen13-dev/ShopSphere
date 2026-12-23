function OrderTimeline({ status = "Order Placed" }) {
  const steps = [
    "Order Placed",
    "Order Confirmed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const currentStep = steps.indexOf(status);

  return (
    <div className="order-timeline">
      {steps.map((step, index) => (
        <div
          className={`timeline-step ${
            index <= currentStep ? "completed" : ""
          }`}
          key={step}
        >
          <div className="timeline-circle">
            {index <= currentStep ? "✓" : index + 1}
          </div>

          <p>{step}</p>

          {index !== steps.length - 1 && (
            <div className="timeline-line"></div>
          )}
        </div>
      ))}
    </div>
  );
}

export default OrderTimeline;