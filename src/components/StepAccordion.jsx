import { Icon, Chevron } from './Icons';
import { ProductCard } from './ProductCard';

export function StepAccordion({
  step,
  stepNumber,
  totalSteps,
  isOpen,
  onToggle,
  selectedCount,
  selections,
  activeVariants,
  onSelectVariant,
  onSetQuantity,
  onNext,
  nextStepTitle,
}) {
  return (
    <section className={`step ${isOpen ? 'step--open' : ''}`}>
      <button
        type="button"
        className="step__header"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="step__icon"><Icon name={step.icon} /></span>
        <span className="step__heading">
          <span className="step__eyebrow">STEP {stepNumber} OF {totalSteps}</span>
          <span className="step__title">{step.title}</span>
        </span>
        <span className="step__state">
          {isOpen && selectedCount > 0 && (
            <span className="step__count">{selectedCount} selected</span>
          )}
          <Chevron open={isOpen} />
        </span>
      </button>

      {isOpen && (
        <div className="step__body">
          <div className="product-grid">
            {step.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variantMap={selections[product.id] || {}}
                activeVariantId={activeVariants[product.id]}
                onSelectVariant={onSelectVariant}
                onSetQuantity={onSetQuantity}
              />
            ))}
          </div>
          {onNext && (
            <button type="button" className="step__next" onClick={onNext}>
              Next: {nextStepTitle} &rarr;
            </button>
          )}
        </div>
      )}
    </section>
  );
}
