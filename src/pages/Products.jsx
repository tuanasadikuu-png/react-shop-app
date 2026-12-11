
function Products() {
    const products = [
        {
            id: 1,
            title: 'iPhone',
            description: 'iPhone 18 Pro Max',
            price: 999.99,
            image: 'https://example.com/iphone.jpg'
        },
        {
            id: 2,
            title: 'Samsung Galaxy',
            description: 'Latest model of Samsung Galaxy',
            price: 899.99,
            image: 'https://example.com/samsung-galaxy.jpg'
        },
        {
            id: 3,
            title: 'Google Pixel',
            description: 'Latest model of Google Pixel',
            price: 799.99,
            image: 'https://example.com/google-pixel.jpg'
        }
    ];
    return (
        <main className="mx-auto max-w-6xl px-4 pt-8 w-full flex-1">
            <h1>Products</h1>
            {products.map((product) => (
                <div key={product.id} >
                    <h1>{product.title}</h1>
                    <p>{product.description}</p>
                </div>
            ))}
        </main>
    );
}

export default Products;