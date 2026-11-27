import OnboardingForm from '@/components/forms/onboarding/OnboardingForm';

export default function OnboardingPage() {
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS <span /> ONBOARDING</p>
          <h1>Welcome a new teammate</h1>
          <p className="page-description">
            Add the details below to get your new team member set up and ready for their first day.
          </p>
        </div>
        <div className="time-note">
          <span className="time-icon" aria-hidden="true">◷</span>
          <span><strong>About 3 minutes</strong><small>to complete</small></span>
        </div>
      </div>

      <section className="form-card" aria-labelledby="onboarding-card-title">
        <div className="form-card-heading">
          <div>
            <p className="card-eyebrow">NEW TEAM MEMBER</p>
            <h2 id="onboarding-card-title">Employee details</h2>
          </div>
          <p className="required-note"><span>*</span> Required information</p>
        </div>
        <OnboardingForm />
      </section>
    </div>
  );
}