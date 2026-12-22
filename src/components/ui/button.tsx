import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-pill text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nearblack focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-nearblack text-offwhite',
        outline: 'border border-nearblack bg-offwhite text-nearblack',
        green: 'bg-[#1b7a46] text-offwhite hover:bg-[#156237]',
        ghost: 'text-nearblack hover:bg-offwhite/50',
      },
      size: {
        default: 'h-11 px-6',
        sm: 'h-9 px-3',
        lg: 'h-12 px-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  href?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, href, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }))
    const Comp = asChild || href ? 'a' : 'button'
    if (Comp === 'a') {
      return (
        <a
          ref={ref as unknown as React.Ref<HTMLAnchorElement>}
          className={classes}
          href={href!}
          {...(props as Record<string, unknown>)}
        />
      )
    }
    return <button ref={ref} className={classes} {...props} />
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
