import Button from './Button';
import { fn } from '@storybook/test';

export default {
  title: 'Core/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },

  args: { onClick: fn() },
};

/**
 * The primary button for the app
 */

export const Primary = {
  args: {
    variant: 'primary',
    children: 'Button',
  },
};



export const Secondary = {
  args: {
    variant: 'secondary',
    children: 'Button',
  },
};

export const Tertiary = {
  args: {
    variant: 'tertiary',
    children: 'Button',
  },
};

export const Intuition = {
  args: {
    variant: 'intuition',
    children: 'Button',
  },
};

export const Growth = {
  args: {
    variant: 'growth',
    children: 'Button',
  },
};

export const Small = {
    args: {
        size: 'sm',
        children: 'Button'
    }
}

export const Medium = {
    args: {
        children: 'Button'
    }
}

export const Large = {
    args: {
        size: 'lg',
        children: 'Button'
    }
}

export const Disabled = {
    args: {
        children: 'disabled',
        disabled: true
    }
}

export const Loading = {
    args: {
        children: 'Button',
        loading: true
    }
}

export const Shine = {
    args: {
        shine: true,
        children: 'Button'
    }
}