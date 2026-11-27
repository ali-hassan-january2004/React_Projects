interface StepIndicatorProps {
  steps: string[];
  current: number;
}

export default function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <ol className="steps" aria-label="Onboarding progress">
      {steps.map((title, i) => (
        <li
          key={title}
          className={i === current ? 'active' : i < current ? 'done' : ''}
          aria-current={i === current ? 'step' : undefined}
        >
          <span className="step-count">{i < current ? '✓' : i + 1}</span>
          <span className="step-copy">
            <span className="step-label">STEP {i + 1}</span>
            <span className="step-title">{title}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}