// app/products/page.tsx - Products listing page
import ProductsShowcase from '@/components/ProductsShowcase';

export default function ProductsPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white pt-20">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto mb-12">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-center">
                        <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400 bg-clip-text text-transparent">
                            Our Products
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto">
                        Premium construction materials and solutions for every building need.
                        Quality, sustainability, and innovation in every product.
                    </p>
                </div>

                <ProductsShowcase />
            </div>
        </main>
    );
}