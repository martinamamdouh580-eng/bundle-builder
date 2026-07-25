import { useState } from 'react';
import { StepAccordion } from './components/StepAccordion';
import { ReviewPanel } from './components/ReviewPanel';
import { useBundleState } from './hooks/useBundleState';

export default function App() {
  const {
    catalog,
    selections,
    activeVariants,
    openStep,
    setOpenStep,
    setQuantity,
    setActiveVariant,
    lineItems,
    totals,
    selectedCountByStep,
    saveForLater,
    savedAt,
  } = useBundleState();

  const [savedFlash, setSavedFlash] = useState(false);

  const handleSave = () => {
    saveForLater();
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  return (
    <div className="page">
      <header className="page__header">
        <h1 className="page__title">Let&rsquo;s get started!</h1>
      </header>

      <main className="layout">
        <div className="builder">
          <div className="builder__rail" aria-hidden="true">
            {catalog.steps.map((step) => (
              <span
                key={step.id}
                className={`builder__rail-seg ${
                  selectedCountByStep[step.id] > 0 || openStep === step.id
                    ? 'builder__rail-seg--active'
                    : ''
                }`}
              />
            ))}
          </div>
          <div className="builder__steps">
            {catalog.steps.map((step, i) => {
              const nextStep = catalog.steps[i + 1];
              return (
                <StepAccordion
                  key={step.id}
                  step={step}
                  stepNumber={i + 1}
                  totalSteps={catalog.steps.length}
                  isOpen={openStep === step.id}
                  onToggle={() => setOpenStep(step.id)}
                  selectedCount={selectedCountByStep[step.id]}
                  selections={selections}
                  activeVariants={activeVariants}
                  onSelectVariant={setActiveVariant}
                  onSetQuantity={setQuantity}
                  onNext={nextStep ? () => setOpenStep(nextStep.id) : null}
                  nextStepTitle={nextStep ? nextStep.title : null}
                />
              );
            })}
          </div>
        </div>

        <ReviewPanel
          lineItems={lineItems}
          totals={totals}
          onSetQuantity={setQuantity}
          onSave={handleSave}
          savedAt={savedAt}
        />
      </main>

      {savedFlash && <div className="toast">System saved &mdash; it'll be here next time.</div>}
    </div>
  );
}
