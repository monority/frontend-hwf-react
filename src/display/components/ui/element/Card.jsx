import React, { useState } from 'react';

const Card = React.memo(
  ({
    title,
    subtitle,
    children,
    footer,
    image,
    imageAlt = '',
    imagePosition = 'top',
    className = '',
    variant = 'default',
    elevation = 1,
    onClick,
    hoverable = true,
    featured = false,
    badge,
    header,
    icon,
    iconColor = 'var(--accent)',
    shimmer = false,
    glowOnHover = false,
    ...rest
  }) => {
    const [isHovered, setIsHovered] = useState(false);

    const cardClasses = [
      'card',
      `card-${variant}`,
      `elevation-${elevation}`,
      imagePosition && `image-${imagePosition}`,
      (hoverable || onClick) && 'card-hoverable',
      onClick && 'card-clickable',
      featured && 'card-featured',
      shimmer && 'card-shimmer',
      glowOnHover && 'card-glow',
      isHovered && 'card-hovered',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    return (
      <article
        className={cardClasses}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role={onClick ? 'button' : 'article'}
        tabIndex={onClick ? 0 : undefined}
        {...rest}
      >
        {shimmer && <div className="card__shimmer" />}

        {badge && (
          <span className="card__badge">
            {badge}
          </span>
        )}

        {image && (
          <div className="card_image">
            <img src={image} alt={imageAlt} />
            <div className="card_image-overlay" />
          </div>
        )}

        <div className="card_content">
          {header && <header className="card__header">{header}</header>}

          {(icon || title) && (
            <div className="card__title-row">
              {icon && (
                <div
                  className="card__icon"
                  style={{ '--icon-color': iconColor }}
                >
                  {icon}
                </div>
              )}
              {title && <h3 className="card_title">{title}</h3>}
            </div>
          )}

          {subtitle && <div className="card_subtitle">{subtitle}</div>}
          {children && <div className="card_body">{children}</div>}
        </div>

        {footer && <footer className="card__footer">{footer}</footer>}
      </article>
    );
  }
);

Card.displayName = 'Card';

export default Card;
