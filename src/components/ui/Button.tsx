import { type ButtonHTMLAttributes, forwardRef } from 'react'

import { Slot } from '@radix-ui/react-slot'

import { cn } from '@/lib/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	asChild?: boolean
	variant?: 'default' | 'outline' | 'ghost'
	size?: 'sm' | 'md' | 'lg'
	isLoading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant = 'default', size = 'md', asChild = false, isLoading = false, disabled, children, ...props }, ref) => {
		const Comp = asChild ? Slot : 'button'

		const baseStyles =
			'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

		const variants = {
			default: 'bg-neutral-900 text-white hover:bg-neutral-800',
			outline: 'border border-neutral-300 bg-transparent hover:bg-neutral-100',
			ghost: 'hover:bg-neutral-100',
		}

		const sizes = {
			sm: 'h-8 px-3 text-sm',
			md: 'h-10 px-4 text-sm',
			lg: 'h-12 px-6 text-base',
		}

		return (
			<Comp className={cn(baseStyles, variants[variant], sizes[size], className)} ref={ref} disabled={disabled || isLoading} {...props}>
				{isLoading ? <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : null}
				{children}
			</Comp>
		)
	}
)

Button.displayName = 'Button'

export { Button, type ButtonProps }
