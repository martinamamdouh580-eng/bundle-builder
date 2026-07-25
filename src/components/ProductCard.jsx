import { Icon } from './Icons';
import { VariantSelector } from './VariantSelector';
import { QuantityStepper } from './QuantityStepper';
import { formatMoney } from '../utils/pricing';

export function ProductCard({
  product,
  variantMap,
  activeVariantId,
  onSelectVariant,
  onSetQuantity,
}) {
  const currentVariantId = product.variants ? activeVariantId : 'default';
  const currentQty = variantMap[currentVariantId] || 0;
  const isSelected = Object.values(variantMap).some((qty) => qty > 0);

  return (
    <article className={`product-card ${isSelected ? 'product-card--selected' : ''}`}>
      {product.badge && <span className="product-card__badge">{product.badge}</span>}

      <div className="product-card__media">
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <Icon name={product.icon} size={36} />
        )}
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">
          {product.namePrefix ? (
            <>
              {product.namePrefix} <span className="product-card__title-accent">{product.nameAccent}</span>
            </>
          ) : (
            product.name
          )}
        </h3>
        <p className="product-card__desc">{product.description}</p>
        <a className="product-card__link" href={product.learnMoreUrl}>Learn More</a>

        {product.variants && (
          <VariantSelector
            variants={product.variants}
            activeVariant={currentVariantId}
            onSelect={(variantId) => onSelectVariant(product.id, variantId)}
          />
        )}

        <div className="product-card__footer">
          <div className="product-card__price">
            {product.compareAtPrice && (
              <span className="price price--compare">{formatMoney(product.compareAtPrice)}</span>
            )}
            <span className="price price--active">
              {formatMoney(product.price)}
              {product.unit && <span className="price__unit">{product.unit}</span>}
            </span>
          </div>
          <QuantityStepper
            quantity={currentQty}
            min={product.minQty || 0}
            onChange={(qty) => onSetQuantity(product.id, currentVariantId, qty)}
          />
        </div>
      </div>
    </article>
  );
}
