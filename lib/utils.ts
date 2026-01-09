// lib/utils.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

// Gradient mapping utility
export function getGradientClass(gradient: string): string {
    const gradientMap: Record<string, string> = {
        "from-emerald-500 to-teal-500": "bg-gradient-to-r from-emerald-500 to-teal-500",
        "from-teal-500 to-green-500": "bg-gradient-to-r from-teal-500 to-green-500",
        "from-green-500 to-emerald-500": "bg-gradient-to-r from-green-500 to-emerald-500",
        "from-emerald-600 to-teal-600": "bg-gradient-to-r from-emerald-600 to-teal-600",
        "from-teal-600 to-emerald-600": "bg-gradient-to-r from-teal-600 to-emerald-600",
        "from-emerald-400 to-green-400": "bg-gradient-to-r from-emerald-400 to-green-400",
        "from-emerald-600 to-teal-500": "bg-gradient-to-r from-emerald-600 to-teal-500",
        "from-teal-500 to-green-400": "bg-gradient-to-r from-teal-500 to-green-400",
        "from-green-500 to-emerald-400": "bg-gradient-to-r from-green-500 to-emerald-400",
        "from-emerald-700 to-teal-600": "bg-gradient-to-r from-emerald-700 to-teal-600",
        "from-teal-600 to-green-500": "bg-gradient-to-r from-teal-600 to-green-500",
        "from-green-600 to-emerald-500": "bg-gradient-to-r from-green-600 to-emerald-500",
        // Add more gradients as needed
    }

    return gradientMap[gradient] || "bg-gradient-to-r from-emerald-500 to-teal-500"
}

// Get text gradient class
export function getTextGradientClass(gradient: string): string {
    const gradientMap: Record<string, string> = {
        "from-emerald-500 to-teal-500": "bg-gradient-to-r from-emerald-500 to-teal-500",
        "from-teal-500 to-green-500": "bg-gradient-to-r from-teal-500 to-green-500",
        "from-green-500 to-emerald-500": "bg-gradient-to-r from-green-500 to-emerald-500",
        "from-emerald-600 to-teal-600": "bg-gradient-to-r from-emerald-600 to-teal-600",
        // Add more gradients as needed
    }

    const bgClass = gradientMap[gradient] || "bg-gradient-to-r from-emerald-500 to-teal-500"
    return `${bgClass} bg-clip-text text-transparent`
}

// Get border gradient class
export function getBorderGradientClass(gradient: string): string {
    const gradientMap: Record<string, string> = {
        "from-emerald-500 to-teal-500": "border-gradient-to-r from-emerald-500 to-teal-500",
        "from-teal-500 to-green-500": "border-gradient-to-r from-teal-500 to-green-500",
        "from-green-500 to-emerald-500": "border-gradient-to-r from-green-500 to-emerald-500",
        // Add more gradients as needed
    }

    return gradientMap[gradient] || "border-gradient-to-r from-emerald-500 to-teal-500"
}

// Format currency
export function formatCurrency(amount: number | string): string {
    if (typeof amount === 'string') {
        return amount
    }
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount)
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength) + '...'
}

// Generate random ID
export function generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36)
}