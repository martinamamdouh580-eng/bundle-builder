import { Icon } from './Icons';
import { QuantityStepper } from './QuantityStepper';
import { formatMoney } from '../utils/pricing';

const CATEGORY_ORDER = ['Cameras', 'Sensors', 'Accessories', 'Plan'];

export function ReviewPanel({ lineItems, totals, onSetQuantity, onSave, savedAt }) {
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    items: lineItems.filter((item) => item.category === category),
  })).filter((group) => group.items.length);

  const isEmpty = lineItems.length === 0;
  const financingMonthly = totals.subtotal / 12;

  return (
    <aside className="review">
      <h2 className="review__title">Your security system</h2>
      <p className="review__subtitle">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      {isEmpty && <p className="review__empty">Add items from the builder to see them here.</p>}

      {grouped.map((group) => (
        <div className="review__group" key={group.category}>
          {group.category !== 'Plan' && <h3 className="review__group-title">{group.category}</h3>}
          {group.items.map((item) => (
            <div className="review-line" key={`${item.productId}-${item.variantId}`}>
              <span className="review-line__thumb">
                {item.image ? (
                  <img src={item.image} alt={item.name} loading="lazy" />
                ) : (
                  <Icon name={item.icon} size={18} />
                )}
              </span>
              <div className="review-line__info">
                <span className="review-line__name">
                  {item.namePrefix ? (
                    <>
                      {item.namePrefix} <span className="review-line__accent">{item.nameAccent}</span>
                    </>
                  ) : (
                    item.name
                  )}
                  {item.variantLabel && (
                    <span className="review-line__variant"> &middot; {item.variantLabel}</span>
                  )}
                </span>
              </div>
              {item.category !== 'Plan' ? (
                <QuantityStepper
                  size="sm"
                  quantity={item.qty}
                  min={item.minQty || 0}
                  onChange={(qty) => onSetQuantity(item.productId, item.variantId, qty)}
                />
              ) : (
                <span />
              )}
              <span className="review-line__price">
                {item.compareAtPrice != null && (
                  <span className="price price--compare price--sm">
                    {formatMoney(item.compareAtPrice * item.qty)}{item.unit}
                  </span>
                )}
                <span className="price price--active price--sm">
                  {formatMoney(item.price * item.qty)}{item.unit}
                </span>
              </span>
            </div>
          ))}
        </div>
      ))}

      <div className="review__extras">
        <div className="review__row">
          <span className="review__row-label">
            <img src="/products/carbon_delivery.png" alt="Fast Shipping" size={16} /> Fast Shipping
          </span>
          <span className="review__free">Free</span>
        </div>
      </div>

      <div className="review__bottom">
        <div className="review__seal">
          <div>
            <img src="/products/Satisfaction Badge-05 1 (3).png" alt="Carbon Neutral" width="70" height="70"/>
          </div>
          <p className="review__seal-copy">
            30-day hassle-free returns<br />
            If you're not totally in love with the product, we will refund you 100%.
          </p>
        </div>

        <div className="review__total-block">
          <span className="review__financing">as low as {formatMoney(financingMonthly)}/mo</span>
          <div className="review__row review__row--total">
            <span className="review__total-price">
              {totals.savings > 0 && (
                <span className="price price--compare">{formatMoney(totals.compareSubtotal)}</span>
              )}
              <span className="price price--active">{formatMoney(totals.subtotal)}</span>
            </span>
          </div>
        </div>
      </div>

      {totals.savings > 0 && (
        <div className="review__savings">
          Congratulations! You're saving {formatMoney(totals.savings)} on your security bundle!
        </div>
      )}

      <button type="button" className="review__checkout" disabled={isEmpty}>
        Checkout
      </button>

      <button type="button" className="review__save" onClick={onSave}>
        Save my system for later
      </button>
      {savedAt && (
        <p className="review__saved-at">Saved {new Date(savedAt).toLocaleString()}</p>
      )}
    </aside>
  );
}