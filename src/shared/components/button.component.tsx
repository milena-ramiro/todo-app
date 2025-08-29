import { styled } from "../../app/styles";

export const Button = styled('button', {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '$2',
  px: '$4',
  py: '$2',
  borderRadius: '$2',
  border: '1px solid $border',
  backgroundColor: '$primary',
  color: 'white',
  transition: 'background-color $normal',
  '&:hover': { backgroundColor: '$primaryHover' },
  '&:disabled': { opacity: 0.5, pointerEvents: 'none' },

  variants: {
    size: {
      sm: { fontSize: '$2', py: '$1', px: '$3' },
      md: { fontSize: '$3' },
      lg: { fontSize: '$4', py: '$3', px: '$5' },
    },
    variant: {
      solid: {},
      ghost: {
        backgroundColor: 'transparent',
        color: '$text',
      },
      outline: {
        backgroundColor: 'transparent',
        color: '$text',
        border: '1px solid $primary',
      },
    },
    full: {
      true: { width: '100%' },
    },
  },

  defaultVariants: {
    size: 'md',
    variant: 'solid',
  },
});