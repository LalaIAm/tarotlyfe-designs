import React from 'react';
import PropTypes from 'prop-types';
import './Button.scss';

/**
 * Button component for user interaction
 * 
 * Follows TarotLyfe design system with multiple variants and sizes.
 */
const Button = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  className = '',
  icon = null,
  iconPosition = 'left',
  shine = false,
  ...props
}) => {
  // Generate class names based on props
  const baseClass = 'button';
  const sizeClass = `${baseClass}--${size}`;
  const variantClass = `${baseClass}--${variant}`;
  const disabledClass = disabled ? `${baseClass}--disabled` : '';
  const shineClass = shine ? `${baseClass}--shine` : '';
  
  // Combine class names
  const buttonClasses = [
    baseClass,
    sizeClass,
    variantClass,
    disabledClass,
    shineClass,
    className
  ].join(' ');

  // Handle icon rendering
  const renderIcon = () => {
    if (!icon) return null;
    
    const iconOnlyClass = !children ? `${baseClass}__icon--only` : '';
    const iconPositionClass = iconPosition === 'right' ? `${baseClass}__icon--right` : '';
    const iconClasses = [`${baseClass}__icon`, iconPositionClass, iconOnlyClass].filter(Boolean).join(' ');
    
    return <span className={iconClasses}>{icon}</span>;
  };

  return (
    <button
      type="button"
      className={buttonClasses}
      disabled={disabled}
      {...props}
    >
      {iconPosition === 'left' && renderIcon()}
      {children}
      {iconPosition === 'right' && renderIcon()}
    </button>
  );
};

Button.propTypes = {
  /** Button variant style */
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'intuition', 'growth']),
  
  /** Button size */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  
  /** Whether the button is disabled */
  disabled: PropTypes.bool,
  
  /** Button contents */
  children: PropTypes.node.isRequired,
  
  /** Additional class names */
  className: PropTypes.string,
  
  /** Icon element to display */
  icon: PropTypes.node,
  
  /** Position of the icon relative to text */
  iconPosition: PropTypes.oneOf(['left', 'right']),
  
  /** Whether to apply shine effect on hover */
  shine: PropTypes.bool,
  
  /** Click handler */
  onClick: PropTypes.func,
};

export default Button;
