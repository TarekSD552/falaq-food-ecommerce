import { useEffect, useState } from 'react';

const STORAGE_KEY = 'falaq_food_cart_v1';

export default function useCart() {
    const [items, setItems] = useState(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });

    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // ignore storage errors
        }
    }, [items]);

    const addToCart = (product, sourceRect = null) => {
        if (sourceRect) {
            window.dispatchEvent(
                new CustomEvent('falaq:fly-to-cart', {
                    detail: {
                        image: product.image,
                        fromRect: sourceRect,
                        name: product.name,
                    },
                })
            );
        }

        setItems((prev) => {
            const existing = prev.find((i) => i.id === product.id);
            if (existing) {
                return prev.map((i) =>
                    i.id === product.id ? { ...i, qty: i.qty + 1 } : i
                );
            }
            return [
                ...prev,
                {
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    image: product.image,
                    qty: 1,
                },
            ];
        });
    };

    const updateQty = (id, delta) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, qty: item.qty + delta } : item
                )
                .filter((item) => item.qty > 0)
        );
    };

    const removeItem = (id) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    };

    const clearCart = () => setItems([]);

    const cartCount = items.reduce((sum, item) => sum + item.qty, 0);
    const cartTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    return {
        items,
        cartCount,
        cartTotal,
        drawerOpen,
        setDrawerOpen,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
    };
}
